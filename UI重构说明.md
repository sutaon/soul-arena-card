# 斗魂牌局 · Hextech 2.0 UI 重构说明

> 日期：2026-12-19 晚间
> 依据：英雄联盟客户端 16.23 的 46 张实机截图参考。
> 原则：**只重构视觉与交互反馈层，游戏逻辑、DOM、事件、数据、存档格式一律不改。**
> 注：文中的 `tools/`、`预览/`、`app/` 为开发期内部路径，未随开源仓库发布；联机版相关内容不再适用。

---

## 1. 一眼看懂

- **新增 4 个追加式 CSS 层**（加载在既有 `ui-rework.css` 之后，旧的 15 个样式文件一律未改）：

| 层 | 文件 | 行数 | 大小 | 负责范围 |
|---|---|---:|---:|---|
| 核心设计系统 | [`css/hx-core.css`](css/hx-core.css) | 399 | 12.7 KB | 设计令牌、全局按钮/输入/焦点、tooltip、toast、滚动条、reduced-motion |
| 客户端外壳 | [`css/hx-shell.css`](css/hx-shell.css) | 2,964 | 119.4 KB | 登录、大厅、模式卡、房间、匹配/对局已找到、选人、载入、商城、资料/头像、结算 |
| 战备与商店 | [`css/hx-prep.css`](css/hx-prep.css) | 3,482 | 91.8 KB | 战备外壳、海克斯三档、主宾投票、棱彩、锻造、对手预览、补给商店、斗魂典藏 |
| 战斗 HUD | [`css/hx-battle.css`](css/hx-battle.css) | 2,213 | 87.0 KB | 英雄卡、装备/海克斯/状态侧栏、手牌、左下属性面板、右下操作台、中央战场、顶栏 |

- **入口接入**：[`index.html`](index.html) 在 `ui-rework.css` 之后追加 4 个 `<link>`。
- **前端 0 逻辑改动**：`js/**`、既有 15 个 CSS、`server.py`、`index.html` 原有内容均保持原样。QA 用 sha1 清单逐项验证：40 个非 hx 基础文件验证前后**全部一致**。
- **验证全绿**：6 个必跑 check 全过（额外 6 个也全过）；`e2e_bug1219` 在 1600×900、1366×768 **均 6/6 PASS**；`browser_audit` 双分辨率 **29/29 PASS**；所有屏**无横向/纵向文档溢出**。
- **成品预览**：界面截图目录为开发期产物，未随开源仓库发布。

---

## 2. 设计语言（对齐实机 LoL 客户端 16.23）

从参考图取色，而不是沿用旧版“青色霓虹玻璃”：

| 用途 | 令牌 | 色值 |
|---|---|---|
| 外层画布 / 侧栏 | `--hx-abyss` / `--hx-navy-0` | `#010a13` / `#05111c` |
| 顶栏 | `--hx-navy-1` | `#08121f` |
| 主画布 / 面板 / 浮起层 | `--hx-navy-2/3/4` | `#0a1420` / `#0d1a28` / `#122334` |
| 锻造古金 | `--hx-gold-edge` → `--hx-gold` → `--hx-gold-pale` | `#785a28` → `#c8aa6e` → `#f0e6d2` |
| 符文青（只做精密高光） | `--hx-teal` / `--hx-teal-hi` | `#0ac8b9` / `#6ff7ee` |
| 我方血条 / 敌方 / 护盾 | `--hx-hp` / `--hx-crimson` / 银白叠层 | `#1fc77e` / `#c84b58` |
| 连续法力条 | `--hx-mana` → `--hx-mana-hi` | 沿用原 `#1058b8 → #72d7ff` 蓝条 |
| 棱彩 | `--hx-prismatic` | `#d59bff` 虹彩 conic 边 |

统一交互：

- 所有按钮补齐 hover / active / focus-visible / disabled 四态；金色主 CTA 带斜向扫光；`transform/box-shadow` 过渡用 `cubic-bezier(.16,1,.3,1)`；全局 `prefers-reduced-motion` 兜底。
- 统一细金滚动条、输入聚焦青金描边、`hover-tip` 黑蓝 + 古金细框（参考 145052/145100）、toast、modal 遮罩。
- 严格限制大面积 `backdrop-filter`（只在最上层需要透出立绘的浮层保留），主体动画只动 `transform/opacity`，避免卡顿。
- 不改 DOM，因此所有交互、焦点顺序、aria 与 e2e 断言自然保持。

---

## 3. 逐屏改了什么

### 3.1 登录（`#screen-login`）
- 改为参考 144341 的「炭黑竖栏 + 满幅原画」结构：左侧 43% 深炭黑文字区、金/青缝线，右侧保留阿狸立绘并做渐隐衔接；登录面板改鎏金顶线与暖橙主 CTA；1366×768 全面收紧，文档高度 900/768，无竖溢。

### 3.2 大厅（`#screen-home`）
- 顶栏深海军蓝 + 三色金线，PLAY 扫光、头像在线绿点、货币 chip 重排；侧轨活跃金/青条。
- **1366 下 6 张模式卡由“3 完整 + 3 腰斩”变为 6/6 完整两行可见**；1600 同样 6/6 完整。`今日仪式/记录` 区仍在首屏折叠下方，可滚动（见残留 R7）。
- 好友栏统一为更深的侧栏色阶，与主画布形成实机客户端的明暗分层。

### 3.3 房间（`#screen-room`）
- 保持 68px 头部与右上返回坐标不变（e2e 红线）；`room-layout` 改为 1fr + 318px，压缩空位文案与间距，1600 的 `room-layout` 溢出 860→832，1366 736→700；空位文案不再裁切；`#btn-room-start` 200×44 / 40 仍在主区右下。

### 3.4 匹配 / 对局已找到（`#screen-queue` / `#queue-found`）
- 匹配页加入旋转 conic 扫环 + 双层金框徽记；1366 整屏恰为 768。
- **对局已找到从 520×475 暗卡片改为 720×506 居中大环**（1366 720×436）：蓝金旋转光环、98/84px conic 倒计时进度盘、6 列 × 3 行接受名单、全屏光晕背景、300px 金色「接受对局」仍可点；「拒绝对局」静态居中在下。
- `#btn-accept` 在两个分辨率均通过 e2e 实际点击进入选人。

### 3.5 选人 / 禁用 / 锁定（`#screen-draft`）
- 保留 `--draft-bg` 动态立绘；实时计时金色徽记、角色 chip、cell hover 放大、禁用红斜线；英雄名改 2 行显示，1366 长名不再被裁。
- 预览区加大到 252/222px，取消 `-webkit-line-clamp` 并修复旧规则误伤数值 `<b>`，**四列 Q/W/E/R 与被动描述完整显示（1600 250/250、1366 220/220）**。
- 已知残留：首屏英雄网格仍约 3.3 / 3.6 行（R1）。

### 3.6 载入（`#screen-loading`）
- 6 条横框 + 18 小 chip 改为 **6 列竖向队伍大卡**（每队 3 名英雄原画、名字、AI 标签），队色顶条，己队金框，居中 sigil + 进度条扫光；1366 长英雄名不再裁。

### 3.7 战备 / 海克斯 / 主宾 / 棱彩 / 锻造（`#screen-prep`）
- 顶栏 56px、底栏 56px、紧凑左栏；修掉 `.prep-squad` 被压成 2px、第三名英雄被裁（1600 764/764、1366 636/636，3/3 英雄完整可见）；`#screen-prep{overflow:clip}` 根治“开关商店后 focus 滚动导致整屏错位”。
- **海克斯三选一**：三张 375×456 / 328×359 的悬浮大卡，3px 渐变金属边 + 8px 内框 + 四角折角 + 顶部阶位徽记 + 92/74px 圆形图标 + 居中标题/描述 + 收窄金 CTA 与重抽：
  - 白银：冷钢银蓝（`.tier-silver`）
  - 黄金：古金暖光（`.tier-gold`）
  - 棱彩：`@property --hx-prism-angle` 驱动的 conic 虹彩边 + 微光扫过（`.tier-prismatic`，无 blur/filter）
  - hover −10px 抬升、`.is-picked` 金环、`.is-faded` 状态。
- 主宾投票（城邦色立绘卡 / 票条 / 选民）、棱彩 3 卡（紫金 conic 边）、锻造/制作/多地图对峙/时间轴/自动倒计时/商店浮钮均有专属样式。
- 微字：prep `<10px` 39→19，shop 40→1，codex 40→13。

### 3.8 补给商店（`#shop-app`）
- 1280×800（1366：1280×691）三栏 LoL 商店壳：金线标题栏、金币 pill、金色底线 tabs、方形物品图标格（1600 9 列 / 1366 10 列）、**4 个长装备名全部换行显示（裁切 4→0）**、右栏选中详情 + 大金价 + 购买 CTA + 已装备 6 格。
- e2e 红线保持：`#btn-shop-close` 距 shell 顶/右 23/23（1600）、21/19（1366），初始无 `.shop-detail-desc`，`#screen-prep` inert=true。

### 3.9 斗魂典藏（`#codex-root`）
- 统一深蓝金边；金底菱形 tab、搜索框徽记、列表/详情 hover、技能卡、等级表；信息类字号提到 10–10.5px（`<10px` 475→67，48.7%→6.9%）。
- 不改 `.codex-head` 几何与 `#codex-close` 盒模型：与 `#btn-room-leave` 在 1600/1366 **right/top 完全一致 ±0px**。

### 3.10 战斗 HUD（`#screen-battle`）— 本次最大改动
**修复的四类 P0**
1. 原网格把 300px 翼宽分给 181px 侧栏，英雄卡只剩 **113px（1600）/140px（1366）**，导致 "HP 1199 / 1199" 折两行、"生命" 竖排、4 字名截断。→ 重定 `--hud-wing: clamp(316px,24.2vw,396px)`、`--hud-meta: clamp(72px,5.2vw,86px)`：**卡 298px（1366 253px），侧栏 83px（1366 72px）**；英雄名、HP 大数字、法力、等级、护盾、每回合回复单行完整。
2. 左下属性表：13–15 格原来 31×32，标签 23px 被裁、1366 底部溢出 155/115。→ 20 轨跨列属性矩阵 + 两行 head；1600 128/128、1366 125/125，标签/数值裁切 **14→0**，格子完整落在 handbar 内（grid 底 901→881 / 785→747）。
3. `.deck-block`（抽牌堆/弃牌堆/集火）原 15×22 不可见 → 183×17 / 193×16，完整可见。
4. 战斗关键字号 5.5–6.5px → 法力 11.84/10.5px，**战斗 `<10px` 文本 45→0（1600）/70→0（1366）**；1366 `handbar` 239/223 → **239/239**。

**其它重构**
- **英雄卡**：深蓝黑渐层 + 2px 队伍色顶条 + 四角 L 铆钉；玩家金 / 队友青 / 敌方红；active-turn 呼吸（只动伪元素，不覆盖受击抖动）、target 绯红准星、inspected、down 倒地图章、reviving 青绿脉冲；翠绿/绯红连续血条 + 10% 刻度 + 银白护盾叠层 + 原掉血残影；英雄称号恢复可见（10–11px）。
- **装备/海克斯/状态侧栏**：保持 `.battle-hero-meta` 与卡片为兄弟且我方在左/敌方在右（e2e 红线），16–22px 图标、10–10.5px chip，敌方意图三行全宽 sticky 在底部，无溢出（1600 182/182，1366 145/145）。
- **手牌**：5 张 187×222（1600）/150×206（1366）；6 类技能色（`--card-accent`）顶条、圆形费用/职业标识、清晰名称 15px、完整描述 11/10px、预估条 10.24px；`.is-playable` 青绿呼吸、hover `translateY(-10px) scale(1.02)` 且容器留 15px 顶部不裁切；留牌/自动留/不可用态均清晰。
- **右下操作台**：药剂/汲取花卉/普通攻击/复活/结束并蓄力（金主 CTA、蓄力青蓝）统一 Hextech；`.is-ready-action` 金/青呼吸；`is-pass-charge` / `is-end-suggested` 保留。
- **中央与顶栏**：54px 六队条单行；中心角标、双层菱形 `ROUND 01` 核心、回合横幅（敌我色下划线）、VS pill、可滚动战报、能量花卉/复制人、浮动伤害字（**未覆盖任何既有 animation-duration，2.05s / 2.35s / 2.2s 原样保留**）。

### 3.11 结算（`#screen-result`）
- 圆形名次徽记（冠军金冠 / 出局暗红 / 普通星），冠军金题，7 列 KDA 式伤害统计行，右侧战局更新 + 队伍生命榜，出战阵容层，320px 主 CTA。
- 1600 保留布局（文档 900）；1366 从 814 竖向溢出压回 **768**；「再来一局 / 返回大厅」仍按原逻辑显示。

### 3.12 资料 / 头像 / 商城
- 资料弹窗 980/952px，43 个头像 **4 行全显、scrollable=false**；圆形头像 + 选中金/青环 + ✓；个人改名报错态 1366 完整；按钮文案与 `profile-actions` 未动（e2e 通过）。
- 商城改名卡页统一 960px 金框服务台、金色顶线、钱包 chip、全宽金 CTA。

---

## 4. 前后关键指标（自动闸门实测）

来源：`tools/_ui_audit/gate/gate.md`（`baseline_m2` 为运行时禁用 4 个 hx link 的同口径基线；`verify` 为改后）。

| 指标 | 1600×900 基线 → 改后 | 1366×768 基线 → 改后 |
|---|---|---|
| 战斗 `.hero-card` 宽 | 113 → **298** | 140 → **253** |
| 战斗 `.battle-hero-meta` 宽 | 181 → **83** | 154 → **72** |
| 英雄名裁切 / HP 折行 / 属性表裁切 | 多项 → **0 / 0 / 0** | 多项 → **0 / 0 / 0** |
| `.battle-hero-stats` sh/ch | 126/103 → **128/128** | 155/115 → **125/125** |
| `.handbar` sh/ch | 224/223 → **255/255** | 239/223 → **239/239** |
| `.deck-block` 尺寸 | 15×22 → **183×17** | 16×21 → **193×16** |
| 战斗 `<10px` 文本占比 | 45/220 (20.5%) → **0/231 (0%)** | 70/240 (29.2%) → **0/229 (0%)** |
| 全站 `<10px` 文本占比 | 21.5% → **11.7%** | 21.7% → **12.9%** |
| 全站可见文本裁切 (>6px) | 21 → **8** | 22 → **8** |
| 大厅首屏完整模式卡 | 3/6 完整, 3 腰斩 → **6/6 完整** | 0/6 完整, 3 腰斩 → **6/6 完整** |
| 房间 `.room-layout` sh/ch | 860/832 → **832/832** | 736/700 → **700/700** |
| 选人预览描述硬裁 | 4 条 → **0** | 4 条 → **0** |
| 选人英雄名裁切 | — → **0** | 1 条 → **0** |
| 商店长装备名裁切 | 4 条 → **0** | 4 条 → **0** |
| 对局已找到主卡 / 倒计时 | 520×475 / 78 → **720×506 / 98** | 520×475 / 78 → **720×436 / 84** |
| 登录 / 排队 / 已找到 / 结算文档高度 | 均 900 → **900** | 833/801/819/814 → **768** |
| 任意屏横向文档溢出 | 0 → **0** | 0 → **0** |
| `#codex-close` 与 `#btn-room-leave` 对齐 | 完全一致（right 1574 / top 16） | 完全一致（right 1343 / top 16） |

自动闸门共 61 项：**PASS 55 / FAIL 2 / WARN 2 / INFO 2**。FAIL 均为 `DRAFT-GRID-ROWS`（选人首屏行数，见 R1）；WARN 均为 `FOUND-TINY`（对局已找到名单小字，见 R2）。

---

## 5. 验证与证据

| 验证 | 结果 | 位置 |
|---|---|---|
| 6 个必跑静态 check | **6/6 exit 0**：`check_rules` ALL RULES OK、`check_bug1219` 15/15、`check_bug1219_3` 6 passed、`check_haste_ui` 24 passed、`check_experience` 17 passed、`check_mana_system` 42 passed | `tools/_ui_audit/phase2_logs/` |
| 额外 6 个 check | 全 exit 0：bug1217 / 1217_2 / 1217_3 / 1218、hero_refit 35 passed、validate_all problems 0 | 同上 |
| `e2e_bug1219` @1600×900 | **PASS 6/6**，0 非预期坏响应 / 0 pageError / 0 consoleError（预期 409×1） | `tools/_ui_audit/e2e1600/` |
| `e2e_bug1219` @1366×768 | attempt1 为 presence TTL 残留导致的无效尝试（已归档）；等 online=0 后 attempt2 **PASS 6/6** | `tools/_ui_audit/e2e1366/`、`e2e1366-attempt1-presence-race/` |
| `browser_audit` 双分辨率 | 均 **PASS 29/29**（14 步、0 HTTP≥400、0 pageerror、0 console error/warn、draft-bg 0 404） | `tools/_ui_audit/verify-browser{1600,1366}/` |
| 改后全屏复采 | 各 22 快照 / 23 图 / 0 error；**所有屏 doc 溢出 = 0** | `tools/_ui_audit/verify/{1600x900,1366x768}/` |
| 同口径基线 | 运行时 `--strip-hx` 禁用 4 个 hx link，22 快照 | `tools/_ui_audit/baseline_m2/` |
| 独立审计报告 | 基线 P0/P1/P2 + 改后验证 | `tools/_ui_audit/baseline-report.md`、`tools/_ui_audit/verification-report.md` |
| 前后并排图 | 46 对 BEFORE｜AFTER | `tools/_ui_audit/compare/` |
| 原始探针 | 实现期间测量与 hover/target 截图 | `tools/_probe_{battle,prep,shell}.mjs`、`tools/_ui_probe_{battle,prep,shell}/` |

> 关于 e2e1366 首轮：`server.py` 的 `PRESENCE_TTL_SECONDS=8`；e2e1600 结束 <8s 后启动 e2e1366，上一轮 3 个访客仍在 `/api/presence` 快照里，第一步 `应实时看到自己的在线记录 4 !== 1` 失败，后两步为其级联（邀请到旧访客；页面停在主页故 `#btn-room-leave` 0×0）。等 `/api/health online=0` 后重跑即 **6/6 PASS**；`run_phase2.mjs` 已加入冷却与自动重试。原始失败证据保留未删。

### 复现命令

```powershell
# 启动（在项目根）
python server.py --port 8899 --bind 127.0.0.1

# 一键验证（check ×12 → e2e 1600 → e2e 1366 → 全屏 probe ×2 → browser_audit ×2 → gate → compare）
node tools/_ui_audit/run_phase2.mjs --skip-baseline
# 单独跑某项
node tools/check_bug1219.js
node tools/e2e_bug1219.mjs --base http://127.0.0.1:8899/ --out tools/_ui_audit/e2e1600 --viewport 1600x900
node tools/_ui_audit/probe_all.mjs --base http://127.0.0.1:8899/ --out tools/_ui_audit/verify
```

---

## 6. 已知残留（不阻断，均记录在验证报告 §7）

| 编号 | 级别 | 描述 |
|---|---|---|
| R1 | P1 残留（gate FAIL×2） | 选人首屏英雄网格仍只露约 3.3（1600）/3.6（1366）整行 + 第 4 行残部（内部滚动，可正常选择；与基线 3.37/3.22 相当）。预览区放大换来了描述不裁切。建议下一轮压缩/折叠未选英雄时的预览占位。 |
| R2 | P2 WARN×2 | 对局已找到名单 9.5px 小字（`FOUND-TINY` 63%/64.3%）；圆环、倒计时和接受按钮本身正常。 |
| R3 | P2 | 1366 结算为装进 768，伤害明细/赛果条降到 9.2–9.8px（微字 14.5→49.4%）；1600 可读。 |
| R4 | P2 | 选人预览正文 9.8px（描述完整、不裁切，但偏小）。 |
| R5 | P2 | queue 68.6% / room 47–50% / login 48.9% / loading 43–45% 仍有较多 8–9px 信息字（大多为原有结构）。 |
| R6 | P2 | 商店详情中 2 条 `small` 被动说明单行裁切（10px，356px 宽；真正文本裁切仅余 2 条）。 |
| R7 | P2 | 大厅“今日斗魂仪式 / 记录”仍在首屏折叠下（仅露 17–26px 顶部，可滚动）；6 张模式卡已全部首屏完整。 |
| R8 | P2（还原度） | 顶栏+左轨仍有双导航；登录未做成启动器式；商城仍是单改名卡；载入为 6 列队伍阵而非 2 侧大立绘 VS；预测轮次仍用中央 ROUND 菱形。均为基线 P2，未在本轮强行改结构。 |

---

## 7. 文件与回滚

追加/修改：

- 新增：`css/hx-core.css`、`css/hx-shell.css`、`css/hx-prep.css`、`css/hx-battle.css`
- 新增（同步）：`app/packages/web/public/css/hx-*.css`（另把历史漂移的 `draft.css` 与根目录对齐）
- 修改：`index.html`、`app/packages/web/index.html`（各追加 4 行 `<link>`）；`README.md` 顶部新增一条索引说明
- 新增：`UI重构说明.md`（本文件）、`预览/Hextech-2.0/**`、`tools/_ui_audit/**`、`tools/_probe_{battle,prep,shell}.mjs`、`tools/_ui_probe_{battle,prep,shell}/`
- **未改**：全部 `js/**`、既有 15 个 CSS、`server.py`、`data-*.js`、存档结构。

回滚：删除 `index.html` 中的 4 行 `hx-*.css` `<link>` 与 4 个 `hx-*.css` 文件即可完全还原旧外观（其余文件为独立新增，不影响运行）。

---

## 8. 预览

界面截图目录（开发期产物）未随开源仓库发布。
