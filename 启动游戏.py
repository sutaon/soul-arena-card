#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""斗魂牌局 · 备用启动器（当 启动游戏.bat 被安全软件拦截时使用）

双击本文件，或运行 `python 启动游戏.py`。
它直接调用同目录的 server.py（--port 8765 --bind 127.0.0.1 --open），
不使用隐藏 PowerShell、不下载任何内容、不修改系统设置。
"""
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)


def main() -> int:
    try:
        import server
    except Exception as exc:  # pragma: no cover - 双击运行时给出可读提示
        print("无法加载 server.py：", exc)
        try:
            input("按回车键退出…")
        except Exception:
            pass
        return 1
    code = 0
    try:
        code = server.main(["--port", "8765", "--bind", "127.0.0.1", "--open"])
    except KeyboardInterrupt:
        code = 0
    except Exception as exc:
        print("启动失败：", exc)
        code = 1
    if code:
        try:
            input("按回车键退出…")
        except Exception:
            pass
    return code


if __name__ == "__main__":
    raise SystemExit(main())
