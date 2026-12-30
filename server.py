#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""斗魂牌局 · 本机静态文件与在线服务。

HTTP 服务仅依赖 Python 标准库。联机战斗优先使用支持 --permission 的 Node.js 加载同版本游戏规则：
  * 以本文件所在目录为静态根目录（与启动时的工作目录无关），提供 GET / HEAD；
  * 提供在线玩家（presence）与召唤师名称注册表（names）API；
  * 名称注册表持久化到 runtime/server-state.json（临时文件 + os.replace 原子写入）；
  * 在线状态只在内存中保存，超过 8 秒没有心跳的客户端会被自动清理。

用法：
    python server.py
    python server.py --port 8876 --bind 127.0.0.1

名称注册表使用独立的锁，避免写入磁盘时阻塞战斗消息。API 异常统一转换为 JSON 错误响应，
不会让服务进程退出。
"""

from __future__ import annotations

import argparse
import json
import math
import mimetypes
import os
import socket
import stat
import sys
import tempfile
import gzip
import queue
import subprocess
import threading
import time
import traceback
import unicodedata
import urllib.parse
import webbrowser
from email.utils import formatdate
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
RUNTIME_DIR = BASE_DIR / "runtime"
STATE_FILE = RUNTIME_DIR / "server-state.json"

PRESENCE_TTL_SECONDS = 8.0
PRESENCE_STATUSES = ("lobby", "party", "queue", "ingame")
NAME_MIN_LENGTH = 2
NAME_MAX_LENGTH = 16
NAME_TAKEN_REASON = "该召唤师名称已被占用，请换一个名字。"
MAX_BODY_BYTES = 1024 * 1024
CHUNK_SIZE = 64 * 1024
LINK_MESSAGE_TTL_SECONDS = 300.0
LINK_MAILBOX_LIMIT = 200
LINK_DEDUPE_TTL_SECONDS = 180.0
LINK_DEDUPE_LIMIT = 4000


def now_ms() -> int:
    """当前 Unix 时间（毫秒），用于接口返回的 now。"""
    return int(time.time() * 1000)


# ---------------------------------------------------------------------------
# 名称校验与规范化
# ---------------------------------------------------------------------------

# 中文（Script=Han）：CJK 基本区、扩展 A–I、兼容表意文字，以及 々 / 〇。
_HAN_RANGES = (
    (0x3005, 0x3005),
    (0x3007, 0x3007),
    (0x3400, 0x4DBF),
    (0x4E00, 0x9FFF),
    (0xF900, 0xFAFF),
    (0x20000, 0x2EE5F),
    (0x2F800, 0x2FA1F),
    (0x30000, 0x3347F),
)


def is_han_character(char: str) -> bool:
    """判断单个字符是否属于中文（CJK 表意文字）。"""
    code = ord(char)
    for low, high in _HAN_RANGES:
        if low <= code <= high:
            return True
    try:
        uname = unicodedata.name(char)
    except ValueError:
        return False
    return "CJK UNIFIED IDEOGRAPH" in uname or "CJK COMPATIBILITY IDEOGRAPH" in uname


def normalize_name_key(name: str) -> str:
    """名称比较用的规范化 key（NFKC + 去首尾空白 + 小写）。"""
    return unicodedata.normalize("NFKC", name).strip().lower()


def validate_display_name(name: object) -> tuple[bool, str]:
    """服务端召唤师名称校验。

    长度 2–16（按 Unicode 字符数/码点），仅允许中文、ASCII 字母 A-Z a-z、数字 0-9；
    空格、下划线、连字符及其他符号一律不允许。通过时返回 (True, "")。
    """
    if not isinstance(name, str):
        return False, "召唤师名称格式无效。"
    if len(name) < NAME_MIN_LENGTH or len(name) > NAME_MAX_LENGTH:
        return False, "召唤师名称长度需为 2–16 个字符。"
    for char in name:
        if ("A" <= char <= "Z") or ("a" <= char <= "z") or ("0" <= char <= "9"):
            continue
        if is_han_character(char):
            continue
        if char.isspace():
            return False, "召唤师名称不能包含空格。"
        return False, "召唤师名称仅可使用中文、英文字母和数字，不能包含符号。"
    return True, ""


def validate_presence_payload(data: object) -> tuple[dict | None, str | None]:
    """校验 POST /api/presence 请求体；返回 (清洗后的客户端数据, 错误信息)。"""
    if not isinstance(data, dict):
        return None, "请求体必须是 JSON 对象。"

    raw_client = data.get("clientId")
    if not isinstance(raw_client, str) or not raw_client.strip():
        return None, "缺少 clientId，或 clientId 不是有效字符串。"
    client_id = raw_client.strip()
    if len(client_id) > 64:
        return None, "clientId 长度不能超过 64 个字符。"

    raw_name = data.get("name")
    if not isinstance(raw_name, str):
        return None, "缺少 name，或 name 不是字符串。"
    name = raw_name.strip()
    if not name:
        return None, "name 不能为空。"
    if len(name) > 32:
        return None, "name 长度不能超过 32 个字符。"

    raw_avatar = data.get("avatar", "")
    if not isinstance(raw_avatar, str):
        return None, "avatar 必须是字符串。"
    if len(raw_avatar) > 200:
        return None, "avatar 长度不能超过 200 个字符。"

    frame = data.get("avatarFrame", "")
    if frame not in ("aurora", "ember", "orchid", "solaris", "abyss", "seraph"):
        frame = ""

    raw_level = data.get("level", 1)
    if isinstance(raw_level, bool) or not isinstance(raw_level, (int, float)):
        return None, "level 必须是数字。"
    if not math.isfinite(raw_level):
        return None, "level 必须是有效数字。"
    level: int | float = int(raw_level) if float(raw_level).is_integer() else float(raw_level)

    status = data.get("status")
    if not isinstance(status, str) or status not in PRESENCE_STATUSES:
        return None, "status 必须为 lobby、party、queue 或 ingame 之一。"

    raw_account = data.get("accountId")
    if raw_account is None:
        account_id = None
    elif isinstance(raw_account, str):
        account_id = raw_account.strip() or None
        if account_id is not None and len(account_id) > 128:
            return None, "accountId 长度不能超过 128 个字符。"
    else:
        return None, "accountId 必须是字符串或 null。"

    return {
        "clientId": client_id,
        "name": name,
        "avatar": raw_avatar,
        "avatarFrame": frame,
        "level": level,
        "status": status,
        "accountId": account_id,
    }, None


# ---------------------------------------------------------------------------
# 名称注册表持久化
# ---------------------------------------------------------------------------


def _read_names_from_disk(path: Path) -> dict:
    """读取名称注册表；文件缺失/损坏/结构异常时按空注册表处理（绝不抛异常）。"""
    if not path.exists():
        return {}
    try:
        raw_text = path.read_text(encoding="utf-8")
        data = json.loads(raw_text)
    except (OSError, UnicodeDecodeError, ValueError) as exc:
        print(
            f"[提示] 状态文件无法读取，已按空名称注册表处理：{path}（{exc}）",
            file=sys.stderr,
            flush=True,
        )
        return {}
    if not isinstance(data, dict):
        print(f"[提示] 状态文件格式不正确，已按空名称注册表处理：{path}", file=sys.stderr, flush=True)
        return {}

    raw_names = data.get("names")
    entries: list[tuple[object, object]] = []
    if isinstance(raw_names, dict):
        for key, entry in raw_names.items():
            if isinstance(entry, dict):
                entries.append((entry.get("accountId", entry.get("account_id")), entry.get("name", key)))
            elif isinstance(entry, str):
                # 兼容更早的 {key: accountId} 形式。
                entries.append((entry, key))
    elif isinstance(raw_names, list):
        for entry in raw_names:
            if isinstance(entry, dict):
                entries.append((entry.get("accountId", entry.get("account_id")), entry.get("name")))
    elif raw_names is not None:
        print("[提示] 状态文件中的 names 结构不正确，已忽略旧数据。", file=sys.stderr, flush=True)
        return {}

    names: dict[str, dict] = {}
    for account_id, name in entries:
        if not isinstance(account_id, str) or not isinstance(name, str):
            continue
        account_id = account_id.strip()
        if not account_id or len(account_id) > 128:
            continue
        ok, _ = validate_display_name(name)
        if not ok:
            continue
        key = normalize_name_key(name)
        if key in names:
            continue
        names[key] = {"accountId": account_id, "name": name}
    return names


def _write_names_atomic(path: Path, names: dict) -> None:
    """把名称注册表原子写入磁盘：同目录临时文件 -> fsync -> os.replace。"""
    path.parent.mkdir(parents=True, exist_ok=True)
    payload = {"version": 1, "names": names}
    text = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    fd, temp_name = tempfile.mkstemp(prefix="server-state.", suffix=".tmp", dir=str(path.parent))
    temp_path = Path(temp_name)
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(str(temp_path), str(path))
    except BaseException:
        try:
            temp_path.unlink()
        except OSError:
            pass
        raise


# ---------------------------------------------------------------------------
# 共享状态
# ---------------------------------------------------------------------------


class ApiError(Exception):
    """携带 HTTP 状态码与 JSON 响应体的 API 错误。"""

    def __init__(self, status: int, payload: dict, headers: dict | None = None):
        super().__init__(str(payload.get("error") or payload.get("reason") or status))
        self.status = int(status)
        self.payload = payload
        self.headers = headers or {}


def bad_request(message: str) -> ApiError:
    return ApiError(400, {"ok": False, "error": message})


def method_not_allowed(allow: str) -> ApiError:
    return ApiError(405, {"ok": False, "error": "不支持的请求方法。"}, {"Allow": allow})


class GameState:
    """线程安全的在线客户端表 + 名称注册表。"""

    def __init__(self, state_file: Path = STATE_FILE):
        self.state_file = Path(state_file)
        self._lock = threading.RLock()
        self._link_ready = threading.Condition(self._lock)
        self._names_lock = threading.RLock()
        self._pairs = {}
        self._duels = None
        self._worker = None
        self._clients: dict[str, dict] = {}
        self._names: dict[str, dict] = _read_names_from_disk(self.state_file)
        self._mailboxes: dict[str, list[dict]] = {}
        self._link_members: dict[str, set[str]] = {}
        self._link_seq = 0
        self._link_epoch = f"{int(time.time() * 1000)}-{os.getpid()}"
        self._link_msg_seen: dict[str, float] = {}

    # ---- 持久化 ---------------------------------------------------------

    def ensure_state_file(self) -> None:
        """启动时写出规范化的状态文件（缺失/损坏的旧文件会被重建为合法 JSON）。"""
        with self._names_lock:
            _write_names_atomic(self.state_file, self._names)

    # ---- 在线状态 -------------------------------------------------------

    def _prune_locked(self, now_monotonic: float) -> None:
        stale = [
            client_id
            for client_id, client in self._clients.items()
            if now_monotonic - client["_seen"] > PRESENCE_TTL_SECONDS
        ]
        for client_id in stale:
            del self._clients[client_id]

    def _online_locked(self) -> list[dict]:
        online = [
            {
                "clientId": client["clientId"],
                "name": client["name"],
                "avatar": client["avatar"],
                "avatarFrame": client.get("avatarFrame", ""),
                "level": client["level"],
                "status": client["status"],
                "accountId": client["accountId"],
            }
            for client in self._clients.values()
        ]
        online.sort(key=lambda item: (item["name"].casefold(), item["clientId"]))
        return online

    def heartbeat(self, client: dict) -> dict:
        with self._lock:
            now_monotonic = time.monotonic()
            self._prune_locked(now_monotonic)
            entry = dict(client)
            entry["_seen"] = now_monotonic
            self._clients[client["clientId"]] = entry
            online = self._online_locked()
        return {"ok": True, "now": now_ms(), "online": online}

    def snapshot_online(self) -> dict:
        with self._lock:
            self._prune_locked(time.monotonic())
            online = self._online_locked()
        return {"ok": True, "now": now_ms(), "online": online}

    def online_count(self) -> int:
        with self._lock:
            self._prune_locked(time.monotonic())
            return len(self._clients)

    def health(self) -> dict:
        return {
            "ok": True,
            "service": "doushun-local",
            "online": self.online_count(),
            "now": now_ms(),
        }

    def leave(self, client_id: str) -> None:
        with self._lock:
            self._clients.pop(client_id, None)
            self._link_leave_locked(client_id)
            self._mailboxes.pop(client_id, None)

    # ---- 本地联机信箱（双客户端同步） -----------------------------------
    #
    # 可靠投递：每条消息带全局递增序号 seq；客户端轮询时携带 since（已处理的
    # 最大 seq），服务端只返回 seq > since 的消息并保留它们，直到客户端下次
    # 轮询确认（since 增大）才清理。响应在网络中丢失/超时被中断时，未确认的
    # 消息会在下一次轮询重新下发，不会被“取走即清空”吞掉。
    # 不带 since 的旧客户端仍走原来的“取走即清空”逻辑，保持兼容。

    def _link_prune_locked(self, now_wall: float) -> None:
        """丢弃超过 TTL 的未确认消息，避免断线客户端让信箱无限增长。"""
        cutoff = now_wall * 1000.0 - LINK_MESSAGE_TTL_SECONDS * 1000.0
        for key in list(self._mailboxes.keys()):
            box = self._mailboxes.get(key) or []
            kept = [m for m in box if float(m.get("ts") or 0) >= cutoff]
            if kept:
                if len(kept) != len(box):
                    self._mailboxes[key] = kept
            else:
                self._mailboxes.pop(key, None)

    def _read_duels(self, worker):
        # 规则引擎仅回传已经结算的状态。主客机同时收到同一版本。
        try:
            for line in worker.stdout:
                data = json.loads(line)
                link, host, guest = data["link"], data["host"], data["guest"]
                payload = data["payload"]
                battle = payload["battle"]
                # 队长保留可恢复的牌堆，队员只需要计数。避免修改共享的消息对象。
                compact = dict(battle)
                for key in ("allies", "enemies", "companions", "clones"):
                    compact[key] = [dict(h, drawPile=len(h.get("drawPile") or []),
                                         discardPile=len(h.get("discardPile") or [])) for h in battle[key]]
                with self._lock:
                    if self._pairs.get(link) != (host, guest) or worker is not self._worker:
                        continue
                    for recipient, peer, view in ((host, guest, battle), (guest, host, compact)):
                        self._link_seq += 1
                        self._link_append_locked(recipient, {
                            "seq": self._link_seq, "type": "duel_frame", "linkId": link,
                            "fromClientId": peer, "payload": dict(payload, battle=view), "ts": now_ms(),
                        })
        finally:
            if worker.poll() is None:
                worker.terminate()

    @staticmethod
    def _write_duels(worker, outgoing):
        try:
            while worker.poll() is None:
                try:
                    cmd = outgoing.get(timeout=1)
                except queue.Empty:
                    continue
                worker.stdin.write((json.dumps(cmd, ensure_ascii=False, separators=(",", ":")) + "\n").encode())
                worker.stdin.flush()
        except (OSError, ValueError):
            if worker.poll() is None:
                worker.terminate()

    def _duel_locked(self, link, kind, sender, receiver, payload):
        pair = self._pairs.get(link)
        if not pair or (sender, receiver) not in (pair, pair[::-1]):
            return False
        if kind in ("duel_open", "duel_close") and sender != pair[0]:
            return False
        if kind not in ("duel_open", "duel_close", "duel_action", "duel_auto", "duel_sync", "duel_drop"):
            return False
        if self._duels is None or self._worker.poll() is not None:
            if kind != "duel_open":
                return False
            # 不以网站服务的 root 权限运行规则。进程仅读取本版本规则文件。
            opts = {}
            if os.name == "posix" and os.geteuid() == 0:
                opts.update(user="nobody", group=65534, extra_groups=[])
            try:
                worker = subprocess.Popen(
                    ["node", "--max-old-space-size=192", "--permission", "--allow-fs-read=js",
                     "--allow-fs-read=index.html", "--allow-fs-read=duel-worker.cjs", "duel-worker.cjs"],
                    stdin=subprocess.PIPE, stdout=subprocess.PIPE, cwd=BASE_DIR, **opts)
            except (OSError, KeyError):
                return False
            self._worker = worker
            self._duels = queue.Queue(maxsize=64)
            threading.Thread(target=self._read_duels, args=(worker,), daemon=True).start()
            threading.Thread(target=self._write_duels, args=(worker, self._duels), daemon=True).start()
        try:
            self._duels.put_nowait({"type": kind, "link": link, "from": sender, "to": receiver, "payload": payload})
            return True
        except queue.Full:
            return False

    def _link_append_locked(self, to_id: str, message: dict) -> None:
        box = self._mailboxes.setdefault(to_id, [])
        msg_type = message.get("type")
        # 高频率战斗/结果快照只保留最新一条，避免客机一次轮询收到多份大快照。
        if msg_type in ("duel_frame", "battle_sync", "result_sync", "stage_sync", "room_sync", "prep_state"):
            def same_stream(old):
                if old.get("type") != msg_type or old.get("linkId") != message.get("linkId") or old.get("fromClientId") != message.get("fromClientId"):
                    return False
                if msg_type == "duel_frame":
                    return old["payload"]["stageSeq"] == message["payload"]["stageSeq"]
                return msg_type != "stage_sync" or old["payload"].get("stage") == message["payload"].get("stage")

            # 后发的快照可能先抵达。旧请求和重试都不能替换更新的状态。
            field = "seq" if msg_type == "prep_state" else "revision"
            revision = message["payload"].get(field)
            if isinstance(revision, int) and any(
                same_stream(m) and isinstance(m["payload"].get(field), int)
                and m["payload"][field] >= revision for m in box
            ):
                return
            box = [m for m in box if not same_stream(m)]
        box.append(message)
        if len(box) > LINK_MAILBOX_LIMIT:
            del box[:-LINK_MAILBOX_LIMIT]
        self._mailboxes[to_id] = box
        self._link_ready.notify_all()

    def link_send(self, from_id: str, to_id: str, msg_type: str, payload: dict, link_id: str = "", msg_id: str = "") -> dict:
        with self._lock:
            now_wall = time.time()
            if msg_id:
                dedupe_key = f"{from_id}|{to_id}|{msg_id}"
                seen_at = self._link_msg_seen.get(dedupe_key)
                if seen_at is not None and now_wall - seen_at <= LINK_DEDUPE_TTL_SECONDS:
                    # 客户端超时重试：消息已入信箱，直接确认，不重复投递。
                    return {"ok": True, "duplicate": True}
                if len(self._link_msg_seen) > LINK_DEDUPE_LIMIT:
                    self._link_msg_seen = {
                        key: stamp for key, stamp in self._link_msg_seen.items()
                        if now_wall - stamp <= LINK_DEDUPE_TTL_SECONDS
                    }
                self._link_msg_seen[dedupe_key] = now_wall
            if msg_type.startswith("duel_"):
                if msg_type in ("duel_drop", "duel_frame") or not self._duel_locked(link_id, msg_type, from_id, to_id, payload):
                    if msg_id:
                        self._link_msg_seen.pop(dedupe_key, None)
                    return {"ok": True, "accepted": False}
                return {"ok": True, "accepted": True}
            self._link_prune_locked(now_wall)
            if msg_type == "link_accept" and self._link_members.get(link_id) == {from_id, to_id}:
                self._pairs.setdefault(link_id, (to_id, from_id))
            if msg_type == "link_decline":
                self._link_members.pop(link_id, None)
            elif link_id:
                members = self._link_members.setdefault(link_id, set())
                members.add(from_id)
                members.add(to_id)
            self._link_seq += 1
            self._link_append_locked(to_id, {
                "seq": self._link_seq,
                "fromClientId": from_id,
                "type": msg_type,
                "payload": payload,
                "linkId": link_id,
                "ts": now_ms(),
            })
        return {"ok": True}

    def link_poll(self, client_id: str, since: int | None = None, epoch: str = "", wait: bool = False) -> dict:
        with self._link_ready:
            if wait and since is not None and (not epoch or epoch == self._link_epoch):
                self._link_ready.wait_for(
                    lambda: any(m["seq"] > since for m in self._mailboxes.get(client_id, ())),
                    timeout=2.5,
                )
            now = now_ms()
            if since is None:
                messages = self._mailboxes.pop(client_id, [])
            else:
                if epoch and epoch != self._link_epoch:
                    # 服务端重启后序号从头累计，旧游标作废，重新下发当前信箱。
                    since = 0
                box = self._mailboxes.get(client_id) or []
                kept = [m for m in box if int(m.get("seq") or 0) > since]
                if kept:
                    if len(kept) != len(box):
                        self._mailboxes[client_id] = kept
                    messages = kept
                else:
                    if box:
                        self._mailboxes.pop(client_id, None)
                    messages = []
            return {
                "ok": True,
                "now": now,
                "messages": messages,
                "epoch": self._link_epoch,
                "seq": self._link_seq,
            }

    def _link_leave_locked(self, client_id: str, link_id: str = "") -> None:
        lids = [link_id] if link_id else [
            lid for lid, members in self._link_members.items() if client_id in members
        ]
        for lid in lids:
            members = self._link_members.get(lid)
            if not members or client_id not in members:
                continue
            pair = self._pairs.get(lid)
            if pair:
                self._duel_locked(lid, "duel_drop", *pair, {})
                self._pairs.pop(lid, None)
            members.discard(client_id)
            for peer in list(members):
                self._link_seq += 1
                self._link_append_locked(peer, {
                    "seq": self._link_seq,
                    "fromClientId": client_id,
                    "type": "peer_left",
                    "payload": {"linkId": lid},
                    "linkId": lid,
                    "ts": now_ms(),
                })
            self._link_members.pop(lid, None)

    def link_leave(self, client_id: str, link_id: str = "") -> dict:
        with self._lock:
            self._link_leave_locked(client_id, link_id)
            # 离开联机/页面卸载后，该 clientId 的待收消息不再有意义，避免重新轮询时回放旧消息。
            if link_id:
                kept = [m for m in self._mailboxes.get(client_id, []) if m.get("linkId") != link_id]
                if kept:
                    self._mailboxes[client_id] = kept
                else:
                    self._mailboxes.pop(client_id, None)
            else:
                self._mailboxes.pop(client_id, None)
        return {"ok": True}

    # ---- 名称注册表 -----------------------------------------------------

    def check_name(self, name: str, account_id: str | None = None) -> dict:
        ok, reason = validate_display_name(name)
        if not ok:
            return {"ok": True, "available": False, "reason": reason}
        key = normalize_name_key(name)
        with self._names_lock:
            entry = self._names.get(key)
            if entry is None:
                return {"ok": True, "available": True}
            if account_id is not None and entry.get("accountId") == account_id:
                return {"ok": True, "available": True}
            return {"ok": True, "available": False, "reason": NAME_TAKEN_REASON}

    def claim_name(self, account_id: str, name: str) -> dict:
        ok, reason = validate_display_name(name)
        if not ok:
            raise bad_request(reason)
        key = normalize_name_key(name)
        with self._names_lock:
            existing = self._names.get(key)
            if existing is not None and existing.get("accountId") != account_id:
                raise ApiError(409, {"ok": False, "conflict": True, "reason": NAME_TAKEN_REASON})

            # 该 accountId 的旧名在本轮改名中被释放。
            new_names = {
                entry_key: entry
                for entry_key, entry in self._names.items()
                if entry.get("accountId") != account_id
            }
            new_names[key] = {"accountId": account_id, "name": name}
            if new_names != self._names:
                _write_names_atomic(self.state_file, new_names)
                self._names = new_names
        return {"ok": True, "name": name}

    def sync_names(self, accounts: list) -> dict:
        """把本地账号名册里合法且未被他人占用的名字登记进注册表。"""
        with self._names_lock:
            working = dict(self._names)
            claimed = 0
            conflicts: list[dict] = []
            for item in accounts:
                if not isinstance(item, dict):
                    continue
                raw_account = item.get("accountId")
                account_id = raw_account.strip() if isinstance(raw_account, str) else ""
                name = item.get("name")
                if not account_id or len(account_id) > 128 or not isinstance(name, str):
                    continue
                ok, _ = validate_display_name(name)
                if not ok:
                    continue
                key = normalize_name_key(name)
                existing = working.get(key)
                if existing is not None:
                    if existing.get("accountId") != account_id:
                        conflicts.append({"accountId": account_id, "name": name})
                    continue
                working[key] = {"accountId": account_id, "name": name}
                claimed += 1
            if claimed:
                _write_names_atomic(self.state_file, working)
                self._names = working
            return {"ok": True, "claimed": claimed, "conflicts": conflicts}


# ---------------------------------------------------------------------------
# 静态文件辅助
# ---------------------------------------------------------------------------

MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".htm": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".map": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".ogg": "audio/ogg",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".wasm": "application/wasm",
    ".txt": "text/plain; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
}


def content_type_for(path: Path) -> str:
    """按扩展名给出可靠的 Content-Type（不依赖 Windows 注册表里的 MIME 映射）。"""
    suffix = path.suffix.lower()
    if suffix in MIME_TYPES:
        return MIME_TYPES[suffix]
    guessed, _ = mimetypes.guess_type(str(path))
    if guessed:
        if guessed.startswith("text/") and "charset" not in guessed:
            return f"{guessed}; charset=utf-8"
        return guessed
    return "application/octet-stream"


def _is_within_root(candidate: Path, root: Path) -> bool:
    """判断已 resolve 的路径是否仍位于静态根目录内（Windows 下不区分大小写）。"""
    try:
        common = os.path.commonpath([str(root), str(candidate)])
    except (OSError, ValueError):
        return False
    return os.path.normcase(common) == os.path.normcase(str(root))


def _parse_range_header(header: str | None, size: int) -> tuple[int, int] | str | None:
    """解析单段 Range。

    返回 (start, end)（闭区间）、字符串 "unsatisfiable"（应回 416）或 None（忽略范围，回完整内容）。
    多段范围、语法不合法的 Range 按 RFC 允许的方式忽略。
    """
    if not header:
        return None
    value = header.strip()
    if not value.lower().startswith("bytes="):
        return None
    spec = value[6:].strip()
    if not spec or "," in spec or "-" not in spec:
        return None
    start_text, _, end_text = spec.partition("-")
    start_text = start_text.strip()
    end_text = end_text.strip()
    try:
        if start_text == "":
            if end_text == "":
                return None
            suffix = int(end_text)
            if suffix <= 0:
                return "unsatisfiable"
            if size <= 0:
                return "unsatisfiable"
            start = max(0, size - suffix)
            end = size - 1
        else:
            start = int(start_text)
            if start < 0:
                return None
            if end_text == "":
                end = size - 1
            else:
                end = int(end_text)
                if end < start:
                    return "unsatisfiable"
                if end >= size:
                    end = size - 1
            if start >= size:
                return "unsatisfiable"
        return start, end
    except ValueError:
        return None


# ---------------------------------------------------------------------------
# HTTP 处理
# ---------------------------------------------------------------------------


class ArenaRequestHandler(BaseHTTPRequestHandler):
    server_version = "DoushunLocal/1.0"
    sys_version = ""
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True

    # ---- 基础工具 -------------------------------------------------------

    @property
    def store(self) -> GameState:
        return self.server.store  # type: ignore[attr-defined]

    def log_message(self, format, *args):  # noqa: A002 - 保持与基类一致的签名
        # 默认访问日志会被每 2.5 秒一次的心跳刷屏，也容易和中文 cmd 窗口的输出混在一起；
        # 这里不打印常规访问日志（真正的异常会在 _dispatch 里输出 traceback）。
        return

    def handle_one_request(self):
        # 浏览器关闭标签页 / 客户端提前断开 keep-alive 连接时，读取下一行请求会抛
        # ConnectionResetError。这属于正常的客户端行为，不应该在启动日志里打印
        # 一整段 traceback（会让用户误以为服务器坏了）。
        try:
            super().handle_one_request()
        except (ConnectionError, TimeoutError):
            self.close_connection = True

    def _send_json(
        self,
        status: int,
        payload: dict,
        *,
        head_only: bool = False,
        extra_headers: dict | None = None,
    ) -> None:
        body = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        compressed = len(body) > 2048 and "messages" in payload and "gzip" in self.headers.get("Accept-Encoding", "")
        if compressed:
            body = gzip.compress(body, compresslevel=2)
        self._response_started = True
        self.send_response(status)
        if compressed:
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        if extra_headers:
            for name, value in extra_headers.items():
                self.send_header(name, value)
        self.end_headers()
        if head_only or self.command == "HEAD":
            return
        if body:
            self.wfile.write(body)

    def _send_empty(self, status: int, *, allow: str | None = None) -> None:
        self._response_started = True
        self.send_response(status)
        if allow:
            self.send_header("Allow", allow)
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    # ---- 入口 -----------------------------------------------------------

    def _dispatch(self, method: str) -> None:
        self._response_started = False
        try:
            self._route(method)
        except ApiError as exc:
            if self._response_started:
                self.close_connection = True
                return
            try:
                self._send_json(exc.status, exc.payload, extra_headers=exc.headers)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, OSError):
                self.close_connection = True
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            self.close_connection = True
        except Exception:
            traceback.print_exc()
            if self._response_started:
                self.close_connection = True
                return
            try:
                self._send_json(500, {"ok": False, "error": "服务器内部错误，请稍后重试。"})
            except Exception:
                self.close_connection = True

    def do_GET(self):
        self._dispatch("GET")

    def do_HEAD(self):
        self._dispatch("HEAD")

    def do_POST(self):
        self._dispatch("POST")

    def do_OPTIONS(self):
        self._dispatch("OPTIONS")

    def do_PUT(self):
        self._dispatch("PUT")

    def do_DELETE(self):
        self._dispatch("DELETE")

    def do_PATCH(self):
        self._dispatch("PATCH")

    def _route(self, method: str) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path or "/"
        if path == "/api" or path.startswith("/api/"):
            self._handle_api(method, path, parsed.query)
            return
        if method == "OPTIONS":
            self._send_empty(204, allow="GET, HEAD, OPTIONS")
            return
        if method not in ("GET", "HEAD"):
            raise method_not_allowed("GET, HEAD, OPTIONS")
        self._serve_static(method)

    # ---- API ------------------------------------------------------------

    def _read_json_object(self) -> dict:
        raw_length = self.headers.get("Content-Length")
        if raw_length is None:
            raise bad_request("缺少请求体。")
        try:
            length = int(raw_length)
        except (TypeError, ValueError):
            raise bad_request("Content-Length 无效。")
        if length <= 0:
            raise bad_request("请求体不能为空。")
        if length > MAX_BODY_BYTES:
            self.close_connection = True
            raise ApiError(413, {"ok": False, "error": "请求体过大。"})
        body = self.rfile.read(length)
        if len(body) < length:
            raise bad_request("请求体不完整。")
        try:
            text = body.decode("utf-8-sig")
        except UnicodeDecodeError:
            raise bad_request("请求体必须是 UTF-8 编码的 JSON。")
        try:
            data = json.loads(text)
        except ValueError:
            raise bad_request("请求体必须是合法的 JSON。")
        if not isinstance(data, dict):
            raise bad_request("请求体必须是 JSON 对象。")
        return data

    def _handle_api(self, method: str, path: str, query: str) -> None:
        if method == "OPTIONS":
            self._send_empty(204, allow="GET, POST, HEAD, OPTIONS")
            return

        if path == "/api/health":
            if method not in ("GET", "HEAD"):
                raise method_not_allowed("GET, HEAD, OPTIONS")
            self._send_json(200, self.store.health())
            return

        if path == "/api/presence":
            if method == "POST":
                data = self._read_json_object()
                client, error = validate_presence_payload(data)
                if error is not None or client is None:
                    raise bad_request(error or "请求参数无效。")
                self._send_json(200, self.store.heartbeat(client))
                return
            if method in ("GET", "HEAD"):
                self._send_json(200, self.store.snapshot_online())
                return
            raise method_not_allowed("GET, POST, HEAD, OPTIONS")

        if path == "/api/presence/leave":
            if method != "POST":
                raise method_not_allowed("POST, OPTIONS")
            data = self._read_json_object()
            raw_client = data.get("clientId")
            if not isinstance(raw_client, str) or not raw_client.strip():
                raise bad_request("缺少 clientId。")
            client_id = raw_client.strip()
            if len(client_id) > 64:
                raise bad_request("clientId 长度不能超过 64 个字符。")
            self.store.leave(client_id)
            self._send_json(200, {"ok": True})
            return

        if path == "/api/link/send":
            if method != "POST":
                raise method_not_allowed("POST, OPTIONS")
            data = self._read_json_object()
            raw_from = data.get("fromClientId")
            raw_to = data.get("toClientId")
            raw_type = data.get("type")
            if not isinstance(raw_from, str) or not raw_from.strip() or len(raw_from.strip()) > 64:
                raise bad_request("缺少或无效的 fromClientId。")
            if not isinstance(raw_to, str) or not raw_to.strip() or len(raw_to.strip()) > 64:
                raise bad_request("缺少或无效的 toClientId。")
            if not isinstance(raw_type, str) or not raw_type.strip() or len(raw_type.strip()) > 40:
                raise bad_request("缺少或无效的 type。")
            payload = data.get("payload")
            if payload is None:
                payload = {}
            if not isinstance(payload, dict):
                raise bad_request("payload 必须是 JSON 对象。")
            raw_link = data.get("linkId")
            link_id = raw_link.strip() if isinstance(raw_link, str) and raw_link.strip() else ""
            if len(link_id) > 80:
                raise bad_request("linkId 长度不能超过 80 个字符。")
            raw_msg = data.get("msgId")
            msg_id = raw_msg.strip() if isinstance(raw_msg, str) and raw_msg.strip() else ""
            if len(msg_id) > 96:
                raise bad_request("msgId 长度不能超过 96 个字符。")
            self._send_json(200, self.store.link_send(
                raw_from.strip(), raw_to.strip(), raw_type.strip(), payload, link_id, msg_id,
            ))
            return

        if path == "/api/link/poll":
            if method != "POST":
                raise method_not_allowed("POST, OPTIONS")
            data = self._read_json_object()
            raw_client = data.get("clientId")
            if not isinstance(raw_client, str) or not raw_client.strip() or len(raw_client.strip()) > 64:
                raise bad_request("缺少或无效的 clientId。")
            raw_since = data.get("since")
            since: int | None = None
            if isinstance(raw_since, bool):
                raise bad_request("since 必须是非负整数。")
            if isinstance(raw_since, int):
                if raw_since < 0:
                    raise bad_request("since 必须是非负整数。")
                since = raw_since
            elif isinstance(raw_since, float) and raw_since.is_integer() and raw_since >= 0:
                since = int(raw_since)
            elif raw_since is not None:
                raise bad_request("since 必须是非负整数。")
            raw_epoch = data.get("epoch")
            epoch = raw_epoch.strip()[:64] if isinstance(raw_epoch, str) else ""
            self._send_json(200, self.store.link_poll(raw_client.strip(), since, epoch, data.get("wait") is True))
            return

        if path == "/api/link/leave":
            if method != "POST":
                raise method_not_allowed("POST, OPTIONS")
            data = self._read_json_object()
            raw_client = data.get("clientId")
            if not isinstance(raw_client, str) or not raw_client.strip() or len(raw_client.strip()) > 64:
                raise bad_request("缺少或无效的 clientId。")
            raw_link = data.get("linkId")
            link_id = raw_link.strip() if isinstance(raw_link, str) and raw_link.strip() else ""
            self._send_json(200, self.store.link_leave(raw_client.strip(), link_id))
            return

        if path == "/api/names/check":
            if method not in ("GET", "HEAD"):
                raise method_not_allowed("GET, HEAD, OPTIONS")
            params = urllib.parse.parse_qs(query, keep_blank_values=True)
            if "name" not in params:
                raise bad_request("缺少参数 name。")
            name = params["name"][0]
            account_id: str | None = None
            if "accountId" in params:
                account_id = params["accountId"][0].strip() or None
                if account_id is not None and len(account_id) > 128:
                    raise bad_request("accountId 长度不能超过 128 个字符。")
            self._send_json(200, self.store.check_name(name, account_id))
            return

        if path == "/api/names/claim":
            if method != "POST":
                raise method_not_allowed("POST, OPTIONS")
            data = self._read_json_object()
            raw_account = data.get("accountId")
            if not isinstance(raw_account, str) or not raw_account.strip():
                raise bad_request("缺少或无效的 accountId。")
            account_id = raw_account.strip()
            if len(account_id) > 128:
                raise bad_request("accountId 长度不能超过 128 个字符。")
            name = data.get("name")
            if not isinstance(name, str):
                raise bad_request("缺少或无效的 name。")
            self._send_json(200, self.store.claim_name(account_id, name))
            return

        if path == "/api/names/sync":
            if method != "POST":
                raise method_not_allowed("POST, OPTIONS")
            data = self._read_json_object()
            accounts = data.get("accounts")
            if not isinstance(accounts, list):
                raise bad_request("accounts 必须是数组。")
            self._send_json(200, self.store.sync_names(accounts))
            return

        raise ApiError(404, {"ok": False, "error": "未知的接口。"})

    # ---- 静态文件 -------------------------------------------------------

    def _serve_static(self, method: str) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        raw_path = parsed.path or "/"
        try:
            decoded = urllib.parse.unquote(raw_path, errors="strict")
        except UnicodeDecodeError:
            raise bad_request("无效的路径编码。")
        # 禁止路径穿越：反斜杠、盘符/ADS 冒号、NUL、.. 段以及 Windows 会裁掉的尾随点/空格。
        if "\x00" in decoded or "\\" in decoded or ":" in decoded:
            raise ApiError(403, {"ok": False, "error": "禁止访问该路径。"})
        parts = [part for part in decoded.split("/") if part not in ("", ".")]
        if any(part == ".." for part in parts):
            raise ApiError(403, {"ok": False, "error": "禁止访问该路径。"})
        if any(part.endswith((" ", ".")) for part in parts):
            raise ApiError(403, {"ok": False, "error": "禁止访问该路径。"})

        root = BASE_DIR.resolve()
        try:
            resolved = (root.joinpath(*parts) if parts else root).resolve(strict=False)
        except (OSError, RuntimeError):
            raise ApiError(403, {"ok": False, "error": "禁止访问该路径。"})
        if not _is_within_root(resolved, root):
            raise ApiError(403, {"ok": False, "error": "禁止访问该路径。"})

        try:
            if resolved.is_dir():
                resolved = (resolved / "index.html").resolve(strict=False)
                if not _is_within_root(resolved, root):
                    raise ApiError(403, {"ok": False, "error": "禁止访问该路径。"})
        except OSError:
            raise ApiError(404, {"ok": False, "error": "文件不存在。"})

        try:
            handle = open(resolved, "rb")
        except OSError:
            raise ApiError(404, {"ok": False, "error": "文件不存在。"})

        with handle:
            file_stat = os.fstat(handle.fileno())
            if not stat.S_ISREG(file_stat.st_mode):
                raise ApiError(404, {"ok": False, "error": "文件不存在。"})
            size = file_stat.st_size
            range_header = self.headers.get("Range")
            range_spec = _parse_range_header(range_header, size) if range_header else None
            if range_spec == "unsatisfiable":
                self._send_json(
                    416,
                    {"ok": False, "error": "请求的范围无效。"},
                    extra_headers={"Content-Range": f"bytes */{size}", "Accept-Ranges": "bytes"},
                )
                return
            if isinstance(range_spec, tuple):
                start, end = range_spec
                status = 206
                length = end - start + 1
            else:
                start, end = 0, max(0, size - 1)
                status = 200
                length = size

            self._response_started = True
            self.send_response(status)
            self.send_header("Content-Type", content_type_for(resolved))
            self.send_header("Content-Length", str(length))
            cache_header = "public, max-age=604800, stale-while-revalidate=86400" if "thumbs" in resolved.parts else "no-cache"
            self.send_header("Cache-Control", cache_header)
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Last-Modified", formatdate(file_stat.st_mtime, usegmt=True))
            self.send_header("X-Content-Type-Options", "nosniff")
            if status == 206:
                self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
            self.end_headers()
            if method == "HEAD" or length == 0:
                return
            try:
                if start:
                    handle.seek(start)
                remaining = length
                while remaining > 0:
                    chunk = handle.read(min(CHUNK_SIZE, remaining))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    remaining -= len(chunk)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, OSError):
                self.close_connection = True


class ArenaHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 64

    def __init__(self, server_address, handler_class=ArenaRequestHandler, store: GameState | None = None):
        self.store = store if store is not None else GameState()
        super().__init__(server_address, handler_class)

    def handle_error(self, request, client_address):
        # 客户端断开连接（ConnectionResetError / BrokenPipeError 等）静默处理；
        # 其它未预期异常输出一行简明信息，避免整段 traceback 吓到玩家。
        exc = sys.exc_info()[1]
        if isinstance(exc, (ConnectionError, TimeoutError)):
            return
        host = client_address[0] if isinstance(client_address, tuple) and client_address else "?"
        print(f"[错误] 处理来自 {host} 的请求时失败：{exc!r}", file=sys.stderr, flush=True)


# ---------------------------------------------------------------------------
# 启动入口
# ---------------------------------------------------------------------------


def _configure_stdio() -> None:
    """重定向输出统一用 UTF-8，控制台保留系统控制台编码（Windows 控制台本身是 Unicode）。"""
    for stream in (sys.stdout, sys.stderr):
        try:
            if not stream.isatty():
                stream.reconfigure(encoding="utf-8", errors="replace")
            else:
                stream.reconfigure(errors="replace")
        except Exception:
            pass


def _existing_listener(host: str, port: int) -> bool:
    """探测端口上是否已有服务在监听（Windows 的 SO_REUSEADDR 允许重复绑定，提前拦截）。"""
    if port <= 0:
        return False
    probe_host = "127.0.0.1" if host in ("", "0.0.0.0") else host
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
            probe.settimeout(0.35)
            return probe.connect_ex((probe_host, port)) == 0
    except OSError:
        return False


def main(argv: list[str] | None = None) -> int:
    _configure_stdio()
    parser = argparse.ArgumentParser(description="斗魂牌局 · 本机静态文件与在线服务")
    parser.add_argument("--port", type=int, default=8765, help="监听端口（默认 8765）")
    parser.add_argument("--bind", default="127.0.0.1", help="监听地址（默认 127.0.0.1）")
    parser.add_argument("--open", action="store_true", help="启动就绪后自动打开默认浏览器（供 启动游戏.bat 使用）")
    args = parser.parse_args(argv)

    if not 0 <= args.port <= 65535:
        parser.error("--port 必须在 0 到 65535 之间。")
    host = (args.bind or "127.0.0.1").strip() or "127.0.0.1"

    if _existing_listener(host, args.port):
        print(
            f"[提示] 端口 {args.port} 已被占用：如果斗魂牌局服务器已经在运行，"
            f"请直接打开 http://127.0.0.1:{args.port}/ ；否则请关闭占用该端口的程序后重试。",
            file=sys.stderr,
            flush=True,
        )
        return 1

    store = GameState(STATE_FILE)
    try:
        store.ensure_state_file()
    except OSError as exc:
        print(
            f"[提示] 无法写入状态文件 {STATE_FILE}：{exc}（本次运行仍可使用，但名称可能无法持久保存）",
            file=sys.stderr,
            flush=True,
        )

    try:
        httpd = ArenaHTTPServer((host, args.port), ArenaRequestHandler, store)
    except OSError as exc:
        print(f"[错误] 无法在 {host}:{args.port} 启动服务器：{exc}", file=sys.stderr, flush=True)
        print("        请确认端口未被占用，或使用 --port 指定其它端口后重试。", file=sys.stderr, flush=True)
        return 1

    actual_host = str(httpd.server_address[0])
    actual_port = int(httpd.server_address[1])
    display_host = "127.0.0.1" if actual_host in ("0.0.0.0", "::", "") else actual_host
    if ":" in display_host and not display_host.startswith("["):
        display_host = f"[{display_host}]"
    address = f"http://{display_host}:{actual_port}/"

    print("=" * 58, flush=True)
    print("  斗魂牌局 · 本机服务器已启动", flush=True)
    print(f"  游戏地址：{address}", flush=True)
    print(f"  在线接口：{address}api/health", flush=True)
    print("  关闭本窗口或按 Ctrl+C 即可停止服务器。", flush=True)
    print("=" * 58, flush=True)

    if args.open:
        # 由 Python 自己在服务就绪后打开浏览器：避免批处理里隐藏 PowerShell 轮询 / Start-Process
        # 被安全软件误判为可疑行为（Kaspersky PDM 曾误报）。
        def _open_browser_later() -> None:
            time.sleep(0.35)
            try:
                webbrowser.open(address)
            except Exception:
                pass
        threading.Thread(target=_open_browser_later, name="open-browser", daemon=True).start()

    try:
        httpd.serve_forever(poll_interval=0.3)
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()
    print("\n服务器已停止。", flush=True)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        sys.exit(0)
