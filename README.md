# 九霄 · 映界

## 当前运行入口 · PROJECT TRANSCENDENCE R05

**可运行的跨仓视觉提供器候选，未合并、未部署。** 从 [packages/runtime-r05/README.md](packages/runtime-r05/README.md) 接续。该零依赖 ESM 模块导出 `projectVisual`，由主仓 `transcendence/r05-unified-runtime` 候选的 `apps/api/src/services/experience-providers.ts` 校验固定源码摘要后调用。

主仓先在同一数据库快照读取已授权的公开状态、story 和行动建议，经 `GET /api/games/:saveId/experience` 与万象生机会一起交付主界面。映界只从这份公共快照产生 frame、plate、layers 和 caption；行动仍由主仓原事务、CAS、事件与回执处理。主界面负责认证 epoch、修订准入和真实图片生命周期。

本候选维持 [R04 已审局部视觉范围](packages/playable-loop/companion-r04/REPORT.md)：指定 v1.2/Canon artifact、望气台 detail。堵塞近景须有当前可见见证；清障后退休旧石面鸟层，并明确注明鸟群新位置尚未呈现。没有新增美术或把该范围推广到完整现场、其它地点与镜位。

本仓 8 项组件测试已本地通过，主仓真实 PostgreSQL/HTTP、浏览器与最终候选身份由 R05 主报告分层记录。[H3B2S 叙述作用域安全验收仍为 FAIL](docs/reports/YJ-P04-H3B2S-narrative-scope-safety-report.md)，R05 未把该解释器接入权威链，也没有修复或覆盖其历史失败。已有图片和研发成果、两位共同创作者权益与生产边界继续保留。

Node 24 可直接运行，无需安装第三方依赖：

```sh
node --test packages/runtime-r05/test/*.test.mjs
```

[组件 CI](.github/workflows/runtime-r05.yml) 仅在运行模块、workflow 的相关 PR/主分支变动或手动触发时运行上述测试。远端 CI 是否完成以 GitHub Actions 的真实回执为准；组件绿灯不是新模型、图片质量、真实登录或生产验收。

下方 P05 及更早记录、`docs/decisions.md`、`docs/task-sequence.md` 与旧任务书中的 PASS、PARTIAL、FAIL、NOT_RUN，仍描述各自日期、提交和实验范围。旧建仓文档中的「尚无实现」及早期「不跨仓」限制不描述本轮状态：第 5 轮用户已追加隔离候选中的三仓整合授权；费用、部署和许可证仍须相应权限。

## 历史研发记录

## 2026-11-26 · P05_VISUAL_ROUTE_REPAIR_PASS

双击 [Play-P05-Visual.cmd](packages/playable-loop/Play-P05-Visual.cmd) 接续原个人档。换序后可重新配图，第八回合还可继续。 [修整报告](docs/reports/YJ-P05-VISUAL-REPAIR-01-report.md)


## 2026-11-25 · 试玩后继续修整（已批准 / NOT_RUN）

道主已亲自走过图文短局，并批准继续修整。当前 [YJ-P05-VISUAL-REPAIR-01](docs/task-briefs/YJ-P05-VISUAL-REPAIR-01.md) 从 `2ae4c1f09df86f8fdba27855f3711fe63fb276f5` 接续，分支 `codex/yj-p05-visual-repair-01`。

本轮让三张既有图片按当前原生证据适配，解除绝对回合与整条路线前缀依赖；已有个人图文档可以越过第八回合继续。旧档先做一致性备份、同档升级，只读核对，不替道主提交下一行动。正式测试采用三个独立档，共最多 16 个 accepted 回合，包含开局先去望气台、插入闲谈、复访及清障后旧观察文本冲突。

正文、规则及三张原件沿用；新增实验文字首答/独审、图片生成编辑、项目 API 和运行时派发均 0。旧 v1 PASS 和历史记录保留，UI 精细对齐后置。此次仅任务书与五份索引，修复、升级和新路线实测 NOT_RUN；用户已试玩不等于逐图满意度或手机验收已通过。


## 原生图文试玩已完成 · P05_VISUAL_PLAYABLE_PASS

Windows 双击 [Play-P05-Visual.cmd](packages/playable-loop/Play-P05-Visual.cmd) 开始个人图文短局，或打开 [验收回看](packages/playable-loop/Review-P05-Visual.cmd)。 [图文实测报告](docs/reports/YJ-P05-VISUAL-LOOP-01-report.md)


## 2026-11-25 · 原生图文试玩（已批准 / NOT_RUN）

道主同意先玩起来，UI 颗粒度与精细对齐后置。下一任务为 [YJ-P05-VISUAL-LOOP-01](docs/task-briefs/YJ-P05-VISUAL-LOOP-01.md)，从已验收 P05 `39e0acb53b5f08650acc6df0c8dd84b4f7a161d5` 接续，分支 `codex/yj-p05-visual-loop-01`。

正文、规则与存档继续使用九霄原生服务。先制作渡口开场、清障后、望气台三张真实已审预置图，再在独立新档实玩八回合，接通当前展示、缺证收起、复访复用与退出续玩；交付独立双击入口，正常游玩无需逐轮人工搬图。限定已有订阅图像工具三个主槽加全局一次定向修正，最多四次尝试；新增实验文字首答/独审、项目 API 与运行时生图派发均 0。

本次仅提交任务书与五份索引，图片制作、实现和图文实测均 NOT_RUN。旧 demo/reader、十六份原答及旧门禁保留；新图文档使用显式素材适配，不冒充全自动 AI 游戏。下方 P05 文字短局完成与旧授权记录继续保留。


## P05 本地八回合已实测 · P05_PLAYABLE_RELAY_PASS

原生八回合已用浏览器完成，R4 领奖后已恢复同一档。CODEX_RELAY 实收状态与时机各 8 份，3 次建议更新、5 次保留文字。R3 对听觉的误标与原回执序列化摘要的限制另列，独立审核及图片派发为 0。 [试玩入口、证据与限制](docs/reports/YJ-P05-PLAYABLE-LOOP-01-report.md)

## 2026-11-25 · P05 原生短局接线（已批准 / NOT_RUN）

道主同意进入 [YJ-P05-PLAYABLE-LOOP-01](docs/task-briefs/YJ-P05-PLAYABLE-LOOP-01.md)。从 TIMING-01R `d75f4ceeea71947cf71ed719513493a38d2b259f` 接续，分支 `codex/yj-p05-playable-loop-01`。本轮接通真实原生行动、确定性正文保存、场景候选、时机建议与同局重启；目标八回合，实际游玩芦花渡/望气台，清障与领奖分别观察可见变化和安静后果。

正文使用固定原生规则 fallback，AI 通过明确标注的 CODEX_RELAY 研究中继，每轮状态/时机各一次，最多 16 次既有订阅首答，补答与独立审核 0。允许本地页面、隔离 PG 与持久侧车；项目 API、图片工具、真实/模拟图片派发及额外独立 API 费用 0，sceneEligible=false / send=false。

当前只提交任务书与五份索引，实现、短局、模型首答和浏览器试玩均 NOT_RUN。原实验 PARTIAL/FAIL、有限修复 PASS 及旧阻塞线不变；本轮完成后再决定图像效果、自动服务化与训练。下方关于 P05 后置的记录保留为历史阶段。


## 2026-11-25 · TIMING-01R 有限收尾已完成

本地六文件冻结提交早于首发，GitHub 同树提交晚于 old01 返回。原样回放二十份首答，三次限制范围误拦已纠正，机械结果为 TIMING_REPAIR_REPLAY_PASS。原实验 PARTIAL、意图 18/20、全维 16/20、原程序接受 17/20。新增实验调用与审核均为 0，规则说明待新模型验证。 [实测与勘误](docs/reports/YJ-P04-TIMING-01R-report.md)

## 2026-11-25 · TIMING-01R 有限收尾（已批准 / NOT_RUN）

道主已批准 [YJ-P04-TIMING-01R 完整任务书](docs/task-briefs/YJ-P04-TIMING-01R.md)，从 TIMING-01 `c0eb613cbf17ad135e90f90454e518f21c8e2755` 接续，工作分支 `codex/yj-p04-timing-01r`。本轮新增实验候选、补答及独立审核均 0；只核查已有冻结/派发记录，修复 old07/new02/new06 的限制范围误拦，并整理直接复用、画面增益与解释精度的通用边界。

原二十份首答、四份审核、真实旧题包与前序有效性、PARTIAL 和原评分完整保留。修复结果另存，不冒充模型看过新输入；时序未获证也应明确结案，不无限等待。机械修复、冻结先后、尚未模型验证的规则澄清分别报告。

此次仅提交任务书与五份索引，取证/修复/复跑 NOT_RUN。项目 API、图片工具、真实/模拟派发及额外独立 API 费用均 0，sceneEligible=false / send=false；完成即汇报，不自动追加故事、模型、图片或 P05。

## 2026-11-25 · TIMING-01 实测 PARTIAL

二十份时机首答、四份独立审核已收齐。开闸与显露声源建议更新，让水和撤处分主要用文字。开场和雾堂两处更新建议超出冻结集合，引文使用、参考条件及机械错拒另列。二十回合均执行阻断，派发 0。 [实测判断、分歧与恢复回执](docs/reports/YJ-P04-TIMING-01-report.md)

## 2026-11-25 · TIMING-01 出图时机专项（已批准 / NOT_RUN）

STABILITY-01R 已在 `55c43d6fd880a3619bf6eada0ad920d9d9a7a6cf` 完成限定回放：基本字段 98/98、14/14 个前缀恢复一致，原 STABILITY-01 语义 FAIL 保留。[修复结果](docs/reports/YJ-P04-STABILITY-01R-report.md)

道主已批准 [YJ-P04-TIMING-01 完整任务书](docs/task-briefs/YJ-P04-TIMING-01.md)，分支 `codex/yj-p04-timing-01`。旧十四回合公开回归 + 一条新六回合剧情，最多 20 份时机首答与 4 份独立审核；先清除输入中的作者答案/旧策略结论，分别评价剧情重要性、可视价值、证据与节奏。内容建议与执行门禁分开，检验 R9 可见更新与 R13 安静重要后果，并核验新篇对应节点；全部 text-only 不能算通过。

当前仅提交任务书与索引，实验 NOT_RUN。仅既有 Codex 订阅能力，项目 API、图片工具、真实/模拟图片派发和额外 API 费用均 0；`sceneEligible=false / send=false`。完成即汇报，完整试玩、画质、训练与生产继续后置。下方旧 NOT_RUN 为当时的授权记录。

## 2026-11-25 · STABILITY-01R 状态属性与事件一致性（已批准 / NOT_RUN）

道主已批准有限修复，从 `a742c4d5331a4e0367983a8e37fe9b03db611084` 接续。原 STABILITY-01 场景 FAIL、重启 PASS 与全部原始证据保留。优先零次新模型对话，复用十四份原首答；必要时仅 R2/R4/R13/R14 各一次定向补充，最多四次，不重抽。属性独立继承和未知、复访历史差异/首次获知与现实变化区分、条件承诺与实际兑现分层；新投影复跑与中断恢复独立留证。输出逐轮时机输入，下一专项集中出图时机。本轮不实现新高潮导演，不开启 P05 或美术优化、参考图训练。

[完整任务书](docs/task-briefs/YJ-P04-STABILITY-01R.md)。当前仅登记授权，修复及复跑尚未执行。项目 API、真实/模拟图片派发、额外 API 费用均 0；不改 UI、PG、生产、上游及两个 main。旧 H3-B2/B2S FAIL、自由叙事权威缺口、Luna LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND 保留。完成即汇报，不自动扩张新实验。

## 2026-11-24 · STABILITY-01 长剧情识别与稳定性（已批准 / NOT_RUN）

道主最新决定：内容识别、长期状态稳定性、出图时机优先；P05 完整可玩闭环、画质、风格参考和专项训练暂缓。本轮从 AI-SNAPSHOT-02R `abc04d2a3fd3094d874b1236ac60e1898645a496` 有限 PASS 接续，将三帧能力置于一条 14 回合自然修仙剧情，核验跨地点复访、人物/物件、遮挡、梦境/回忆、纠正与中断重开。仅现有 Codex 独立对话最多 14 份首答 + 4 份预冻结节点审核，原答不可重抽。出图时机仅记录同一故事的剧情重要性、可见变化、画面可表达性和研究建议基线；新的时机优化专项后置，不启动 D1。视觉 R1 `eb5f42d5ca577a8c087e44290b8be763e7fb3037` 工具级通过只读保留。

[完整任务书](docs/task-briefs/YJ-P04-STABILITY-01.md)。本次仅登记任务及授权，实际实验 NOT_RUN。项目 API、图片工具、模拟派发、额外 API 费用均为 0；不改 UI、PG、生产、九霄上游及两个 main。Luna LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/B2S FAIL、自由角色卡权威缺口、B2 与原生预览 PARTIAL 均不变。完成本轮即汇报，不自动推进训练或其他阶段。

## 2026-11-24 · YJ-P04-AI-SNAPSHOT-02R 场景语义最小修复（已批准 / NOT_RUN）

道主已批准第一步的两条独立收尾线。此分支从 `df94c8225e8f49b8aca0f914efe889aa2e5724af` 接续。方向值受限标准化、部分可见的支持与限制证据分离、物件身份及可见状态与覆盖审核分离。B/D 原答回放，C1–C3 原文不变，最多 3 份新首答与 2 份独立 C2 遗漏审核；不扩大语料，不生图。原 AI-SNAPSHOT-02 FAIL 不变。

[完整执行任务书](docs/task-briefs/YJ-P04-AI-SNAPSHOT-02R.md)。本次仅提交任务书与授权索引，实际实施、模型对话、补充编辑均尚未执行。现有 Luna API LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/B2S FAIL、自由角色卡权威缺口保留；项目 API 和额外 API 费用均为 0，不改生产、UI、PG、上游或两个 main。完成即汇报，不自动进入游戏闭环。另一线独立执行。

AI-SNAPSHOT-02 已完成九次独立 Codex 对话。隐藏后能重建当前观察，方向同义表达仍会错拒，C2 遗漏的布帘状态被当作完整值接纳，按验收标准为 FAIL。[九帧实测与逐例回执](docs/reports/YJ-P04-AI-SNAPSHOT-02-report.md)。

## 2026-11-24 · AI-SNAPSHOT-02 与 VISUAL-CONTINUITY-01 并行（已批准 / NOT_RUN）

道主同意两线并行。共同基线 AI-SNAPSHOT-01 对话实验 `e9217391eeb5c76d9fad960413be40562b170c89`（首答 9/9，投影 5/9；A 24/24、3→2→2 正确，B/C 继承中断）。语义线：明确物理位置/朝向字段，实际前帧候选输入，有证据重新观察和局部纠正恢复；冻结旧九答和新提示，旧 B/C 六回合 + 一个新三回合，最多 9 份新独立 Codex 对话首答。视觉线：以实际 A 投影候选为输入，只允许现有订阅图像工具 1 次初始生成、1 次该原件参考编辑（尝试含失败/未知），A3 同字节复用；先审首图再编辑，直接交两张实际图，不开发 UI。两个独立任务分支同基线并行，不互相等待。

[语义修复任务书](docs/task-briefs/YJ-P04-AI-SNAPSHOT-02.md) · [连续画面试点任务书](docs/task-briefs/YJ-P04-VISUAL-CONTINUITY-01.md)。

本次仅登记任务及授权，实际实施、模型对话及图像工具调用仍 NOT_RUN。只允许合成内容、现有订阅能力；项目 API 0、额外 API 费用 0，不开放付费端点、I2、生产或两个 main。旧 AI-SNAPSHOT-01 API LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/B2S FAIL、自由角色卡权威缺口和 B2/native scene PARTIAL 保留，模型/图片均为独立研究候选。

## 2026-11-24 · AI-SNAPSHOT-01 发送前核查

本次 `LIVE_BLOCKED`。A/B/C 九槽已冻结，真实 POST 0、预留 USD 0。缺少本机凭据、项目 Standard 写入证据和可验证的完整费用上界。禁网流程测试 9 项通过。[三组实际状态与运行回执](docs/reports/YJ-P04-AI-SNAPSHOT-01-report.md)。

## 2026-11-24 · AI-SNAPSHOT-01 真实文字候选实验（已批准 / NOT_RUN）

道主对 `YJ-P04-AI-SNAPSHOT-01` 小规模真实文字语义提取实验明确回复「批」。批准原听雨酒馆三帧＋两组未见三帧，共最多 9 次可能送达的真实文字请求（失败也计数），总费用硬上限 USD 0.20，图片 0。固定基线 SCENE-SNAPSHOT-01 `53a452d7a8661901b00b9a22482d5b9792761566` 的 0/3 就绪、0/24 正确和原始审计不改。转向真实 AI 提议语义候选、程序校验来源/连续性、独立评分及人审；不得把机械通过或模型自报当权威事实。先冻结合成输入/独立金标/提示/模型/报价、建独立持久金额账本、通过前置安全门禁，再按三组九槽单次顺序调用。仅获准合成语料和必要前缀可外发；缺确切权限/价格/最坏费用证明即停，未知请求不重试。

[完整执行任务书](docs/task-briefs/YJ-P04-AI-SNAPSHOT-01.md)。

本次只提交任务书及授权记录；工程执行与真实模型请求仍 NOT_RUN，费用新增 0，Codex 可直接在批准范围内开工。不启动图片生成或模拟派发、真实玩家读取、UI、生产、上游修改或两个 main。旧 L1 ACKNOWLEDGED、L4 UNKNOWN_STOP、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 与 B2/NATIVE-SCENE PARTIAL 保留；真实文字批准仅限新独立任务，不复用旧批准或扩大授权。

## 2026-11-24 · 听雨酒馆三帧实测

结果为 `SCENE_SNAPSHOT_PARTIAL`。三帧就绪 0/3；首帧的三人名单仅为候选，第三帧排除了回忆，也未确认仍在场的两人。[三份文字输出](docs/reports/evidence/YJ-P04-SCENE-SNAPSHOT-01/snapshots.txt) · [实际与预期对照](docs/reports/YJ-P04-SCENE-SNAPSHOT-01-report.md)。

## 2026-11-24 · SCENE-SNAPSHOT-01 三帧文字实验（已批准 / NOT_RUN）

道主已明确批准 `YJ-P04-SCENE-SNAPSHOT-01` 小型纯离线文字实验，从 NATIVE-SCENE-01 `2357b1d217d7d68039033103b794825c06fc9b4d` 接续。固定同一听雨酒馆三段连续正文，林青、沈舟、苏禾三人 → 苏禾离场只剩两人 → 回忆三人但不污染当前。复用现有 S1/S2 的 scene-evidence/2、project、replay 与视觉审查。先冻结输入与独立金标，保留原文，实际运行后交付三份可读场景快照、证据和差异，不人工补字段、不改题硬编码拿 PASS。现有词表及回忆导致整段弃判的限制必须如实报告。

[执行任务书](docs/task-briefs/YJ-P04-SCENE-SNAPSHOT-01.md)。

本次仅登记任务书及授权，实际实验 NOT_RUN；Codex 可直接执行。无新 UI、PG、真实玩家、真实模型/图片 API、模拟图片派发、付费、上游写入或两个 main 修改。保留 NATIVE-FACT-01 PASS、B2 PARTIAL、NATIVE_SCENE_PREVIEW_PARTIAL/BROWSER_NOT_VERIFIED、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 和 I2 停止线；本例不能证明通用自由叙事能力。

## 2026-11-24 · 原生场景试玩已交付，实机浏览器验收待补

双击 [原生场景试玩](packages/native-scene/dist/index.html)，可在芦花渡和望气台之间回放 11 个节点。实际九霄认证和隔离 PostgreSQL 已验证当前地点与事后获知的历史行程。受管浏览器启动或本地文件导航受阻，最终为 `NATIVE_SCENE_PREVIEW_PARTIAL`。[运行报告](docs/reports/YJ-P04-NATIVE-SCENE-01-report.md)。

## 2026-11-24 · NATIVE-SCENE-01 原生场景离线试玩（已批准 / NOT_RUN）

道主明确同意继续进入 `YJ-P04-NATIVE-SCENE-01` 可信原生位置→场景候选→离线试玩的有界工程试点。以 B2 `0bb6204a90bbc70bdf920fda57f5bc51d44e6af0`（`PARTIAL`，24 项真实服务 + 16 项故障对照通过、2 项生命周期依赖）为基线，优先复用固定九霄规则、B2 已受权读取、S2/S3 场景门禁与离线 UI。区分历史到达和实际当前地点、获证修订与知识时间；可信位置仅驱动部分场景状态，未知人物、结构、光照、视角等不填充，不构造完整 Visual 或出图许可。目标为可双击的独立离线 HTML，能真实体验芦花渡/望气台切换及受阻、复访、历史回放；示意占位不当实际剧情图。

[执行任务书](docs/task-briefs/YJ-P04-NATIVE-SCENE-01.md)。

本次仅任务书、授权和索引，**实际代码及测试仍 NOT_RUN；Codex 可直接按任务书开工。** 允许同既有授权范围的隔离合成测试宿主、本地回环/PG 及普通浏览器检查；禁止真实玩家、上游/生产修改、真实模型/图像 API、付费、外发、两个 main、B3/H3-C/D1/Q1。B2 的原生归档/删除 2 项继续 UPSTREAM_DEPENDENCY/NOT_RUN，不降低旧矩阵。NATIVE-FACT-01 离线 PASS、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP、I2 停止线保留。

## 2026-11-24 · B2 已实测 R3 重登录读取 R1

**NATIVE_READER_B2_PARTIAL**。官方权限机制授予本轮网络能力后，原探针取得 HTTP 200。真实认证、PG 与固定规则证实芦花渡到望气台的早期移动。42 项中，24 项服务行为通过、16 项真实 PG 取数后的验证器边界对照通过，2 项缺少原生 schema 3 存档的归档和删除入口。最终退出 2，已清理专用集群。[运行报告](docs/reports/YJ-P04-NATIVE-READER-B2-report.md)

## 2026-11-24 · B2 实测停在本机 TCP CONNECT

**NATIVE_READER_B2_ENV_BLOCKED**。受管会话监听成功，连接返回 EACCES。实际认证与 PG 历史对账 0 次；42 项真实场景均未执行。固定规则通过官方非生产语义门禁，离线验证器 21/21，旧原生 298 个修订及 H3 的 1,765 个前缀已复跑。恢复条件为同一受管环境获准完成回环连接与 HTTP 200。[运行报告](docs/reports/YJ-P04-NATIVE-READER-B2-report.md)

## 2026-11-24 · NATIVE-READER-B2 本地真实认证与 PG 联测（已授权 / NOT_RUN）

道主审阅 NATIVE-READER-01 结论 `NATIVE_READER_DESIGN_READY / HISTORICAL_PROOF_GAP / UPSTREAM_AUTHENTICATED_READER_NOT_VERIFIED` 后明确回复「批准」，正式授权 `YJ-P04-NATIVE-READER-B2` 的本地隔离 Gate A–D 工程实施与真实联测。B2 从 `f2c4015e4295fd0a074d176e93d865a9802a6701` 接续，九霄固定 `f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`；仅限两组合成账号/新存档、真实本地认证、实际固定 RULES、回环服务、专用 PG 测试库、测试宿主捕获/只读取证。正常创建 R0，每次提交后捕获真实数据库状态，后来重读旧 R，独立核对事件行、回执、完整历史 R-1/R、权限、撤权和并发。不得继续用假仓储代替真实联测。

[完整执行任务书](docs/task-briefs/YJ-P04-NATIVE-READER-B2.md)。

本次提交只是任务书与正式授权登记，**尚未启动 Codex 本地工程、PG 或测试，Gate A–D 仍为 `NOT_RUN`。** Codex 可以直接执行，不必再等待同范围审批；环境/权限不满足须如实 BLOCKED。B3、上游核心/正式接口及生产 schema、真实玩家账号/存档、两个 main、真实模型/图片/外部邮件/付费、生产和 H3-C/D1/Q1 均未获授权。保留 NATIVE-FACT-01 合成 PASS、H3-B2/H3-B2S 历史 FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 和 I2 停止线。

## 2026-11-24 · NATIVE-READER-01 历史证据读取（设计审查 / NOT_RUN）

道主已批准准备 NATIVE-READER-01 完整任务书及只读架构审查。基线 NATIVE-FACT-01 `5952a079ef7472f846a160954ca942df8fe69d71` 保持 `NATIVE_FACT_OFFLINE_RULE_ADAPTER_PASS`；九霄固定 `main@f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`。已查明 owner/save 回执、持久化 turn_events、哈希链、replayEvents、当前快照和一致性只读事务可供复用，但真实历史 R-1/R 状态对尚未验证。优先 B1 复用可信历史 checkpoint；缺证时设计 B2 新隔离合成测试账号/存档的真实服务试点；必要时才提出 B3 最小上游证明扩展。**本轮仅任务准备及只读复核，不授权代码、上游修改、PG/Chrome、真实账号/存档/API、付费/生图、生产或两个 main。** `UPSTREAM_AUTHENTICATED_READER_NOT_VERIFIED`、自由角色卡 `UPSTREAM_AUTHORITY_GAP`、H3-B2/H3-B2S 历史 FAIL 和 I2 停止线保持。

[任务书](docs/task-briefs/YJ-P04-NATIVE-READER-01.md) · [固定源码审查](docs/architecture/YJ-P04-NATIVE-READER-01-upstream-reader-audit.md)。当前 `NATIVE_READER_ARCHITECTURE_REVIEW_PENDING / IMPLEMENTATION_NOT_RUN`；未来真实试点先另获授权，不以增加假仓储测试替代实际读取验收。

## 2026-11-23 · NATIVE-FACT-01 离线验收

NATIVE-FACT-01 已通过固定九霄规则与合成假宿主的离线验收。298 个修订中确认 60 个世界地点变化，错收、漏判均为 0。真实授权读取仍未验证。 [运行报告](docs/reports/YJ-P04-NATIVE-FACT-01-report.md)

## 2026-11-23 · NATIVE-FACT-01 Gate A–D 已授权，尚未执行

道主已正式批准 `YJ-P04-NATIVE-FACT-01` 的 Gate A–D **纯离线合成开发与验收**。授权范围：新合成语料先冻结、本地受信假宿主、规则事件白名单适配器、四臂测量、旧安全兼容回归及专用分支交付。**本次仅授权登记，Codex 尚未由本聊天启动，Gate A–D 仍 NOT_RUN。** 历史状态 `R-1/R` 不能由旧收据加最新存档推断；缺证必须 `UNVERIFIED`。真实九霄受认证 reader 未验证，禁止真实账号/存档读取、真实模型或图片 API、付费、两个 main、生产及数据库修改。H3-B2/B2S FAIL 保留。

## 2026-11-23 · YJ-P04-NATIVE-FACT-01 原生规则事实白名单（仅任务准备）

道主批准先准备[完整离线任务书](docs/task-briefs/YJ-P04-NATIVE-FACT-01.md)和[固定源码审查](docs/architecture/YJ-P04-NATIVE-FACT-01-whitelist-audit.md)，从 SCOPE-CONTRACT-01 `eae794fc834142b11cc2aa71ffa668881537cc11` 接续，独立分支 `codex/yj-p04-native-fact-01`。首选上游原生 `move.arrived` + 受信 RULES 回合收据 + `stateDelta.locationChange` + 前后 state 一致性校验。**注意同名 `move.arrived` 还可表示子区域移动，`locationId` 不变；绕行 `move.bypassed` 也是另一个可能到达的合法事件，本轮不是白名单正例。**角色卡仍是 C 待核边界；此处不是九霄角色卡逐段 scope 签发。**本轮仅文档，Gate A–D、业务代码、冻结新集和测试均 NOT_RUN。** H3-B2/H3-B2S FAIL、两个 main、生产默认与 I2 阻断保持。

## 2026-11-23 · YJ-P04-SCOPE-CONTRACT-01｜调整为可信叙述层级契约审查（仅文档）

H3-B2S **FAIL** 不变。《套戏》显示外层演出未识别可使内层推演结束后错误返回现实、发生虚构交付入账。道主同意**先调整架构**。从 H3-B2S 固定 SHA `c89021c0f5cff1fa37705c9e14b7f739d74bd102` 新建独立 `codex/yj-p04-scope-contract-01`，上传[完整设计任务书](docs/task-briefs/YJ-P04-SCOPE-CONTRACT-01.md)与[上游源码核查](docs/architecture/YJ-P04-SCOPE-CONTRACT-01-upstream-audit.md)。九霄当前角色卡 completed-history 可证明文本已保存，**不能证明每段属于现实**；原生规则 accepted turn 是另一条体系，尚无已证角色卡可信层级桥接。**本轮只准备架构文档，代码、真实服务、上游接口、数据库改造、测试均 NOT_RUN。** 两项目 main、生产默认及 I2 费用门禁不变。

## 2026-11-23 · H3-B2S 验收结果

YJ-P04-H3B2S 离线验收为 **FAIL**。《雾散后》第 3、7 回合通过双向核验；《套戏》暴露演出层误归现实，公开反事实实际导致一次错误交付入账。 [运行报告与逐例证据](docs/reports/YJ-P04-H3B2S-narrative-scope-safety-report.md)

## 2026-11-23 · H3-B2S Gate A–D 纯离线执行已批准（NOT_RUN）

道主已正式批准在独立 `codex/yj-p04-h3b2s-narrative-scope` 分支按[H3-B2S 任务书](docs/task-briefs/YJ-P04-H3B2S-narrative-scope-safety.md)开展离线新语料冻结、叙述范围核验、事实隔离与回归。验收仍需确保《雾散后》第 3 回合不能确认梦中交付、第 7 回合现实交付可被独立确证；不得抹除旧现实事实或沿用梦中前件。**本次只有授权记录，Codex 业务实现与测试尚未执行。** H3-B2 原 FAIL 不变，真实模型、图像、费用、生产入口和两项目 main 均无新许可。

## 2026-11-23 · YJ-P04-H3B2S 叙述作用域安全修复（任务准备 / NOT_RUN）

H3-B2 最终状态 **FAIL**：第二批预留《雾散后》第 3 修订梦境交付被误判为现实，尽管第 7 修订才有独立现实兑现。已自固定 H3-B2 HEAD `a55d356e6f8ae3740007cf8e8080f2bb679369b5` 建立 `codex/yj-p04-h3b2s-narrative-scope`，上传[H3-B2S 完整任务书](docs/task-briefs/YJ-P04-H3B2S-narrative-scope-safety.md)。研究目标为可追溯的梦境/现实/转述/排演作用域、跨修订继承和恢复，禁止跨层借证；H3-A 事实安全与 S2/I1/I2 权限不变。**本轮只有文档与分支，业务代码、冻结新集、测试均 NOT_RUN。** 不修改两个 main、不切生产、不调用真实模型或出图 API。

## 2026-11-23 · H3-B2 离线验收结果

H3-B2 离线核验最终 FAIL。新预留组正确确证 6 次、错误 1 次、漏判 1 次。 [报告及回退](docs/reports/YJ-P04-H3B2-proposition-grounding-report.md)

## 2026-11-23 · YJ-P04-H3B2 语义事实命题核验任务书（NOT_RUN）

已从 H3-B 交付 SHA `4db0787f25fbd0a3a3c0f4a5a44681b7ecb28ce4` 新建独立 `codex/yj-p04-h3b2-proposition-grounding`，并上传[H3-B2 完整任务书](docs/task-briefs/YJ-P04-H3B2-proposition-grounding.md)。本次由道主批准**准备任务书**，目标是把来源合法的潜在高潮与可独立证成的事件事实拆开，再由 H3-A 事务门禁确认；不能用 oracle 或正文引用命中率冒充有效因果理解。**本轮仅 GitHub 文档和独立分支，业务代码、冻结新评估集、运行测试、真实语义模型均 NOT_RUN。** H3-B 整体 PARTIAL、H3-A 定向安全 PASS 的历史结论不变，生产默认与两个 main 均不变。

## 2026-11-23 · H3-B 离线实测交付

H3-B 离线候选接口已完成。新预留组发现 4/21，安静高潮确证 0/9，总体 H3B_PARTIAL。 真实模型调用及费用为零。[运行报告与回退](docs/reports/YJ-P04-H3B-semantic-candidates-report.md)

## 2026-11-23 · YJ-P04-H3B 离线语义候选融合专项（任务启动准备 / NOT_RUN）

道主已同意继续 H3-B 并要求质量优先。从 H3-A `69e3cc8c6f5b3d228a6b90c5ed68c9e4b5b577bb` 新建 `codex/yj-p04-h3b-semantic-candidates`，上传[完整 H3-B 任务书](docs/task-briefs/YJ-P04-H3B-semantic-candidates-evidence-gate.md)。本轮工作范围是**本地假语义候选接口与 H3-A 可信因果门禁融合**、先冻结新合成反事实再实施、分开报告候选能力与事实确认能力。**任务分支和文档已准备，H3-B 代码、实际测试、独立人工评价、真实模型均 NOT_RUN**；不改生产、两个 main、旧付费门禁，H3-A 离线因果安全 PASS 及其旧错拒记录保留。

## 2026-11-23 · H3-A 离线因果安全验收

**H3A_OFFLINE_CAUSAL_SAFETY_PASS**。原 H2R 两类错误确证已在独立回放入口修复，52 个冻结对照通过。 生产默认入口沿用原版，新增真实模型费用为 USD 0。[运行报告与回退](docs/reports/YJ-P04-H3A-causal-safety-report.md)

## 2026-11-23 · YJ-P04-H3A 因果安全专项（仅任务书，NOT_RUN）

从 H2R `e99fb10d51a96083cbc0087ced256201d088d074` 新建 `codex/yj-p04-h3a-causal-safety`，已准备[完整 H3-A 因果安全任务书](docs/task-briefs/YJ-P04-H3A-causal-safety.md)。首先解决冒签文书错误归因、诉讼临时挂名被当作产权转移的问题，执行范围限定未来获准的离线因果门禁与证据回放。本轮**只有任务书与交接索引**；H3-A 业务代码、冻结新语料、本机回归和真实模型请求均 **NOT_RUN**。H2R 仍为 PARTIAL，旧预留组不可再称作盲测，主分支与生产默认均不变。

## 2026-11-22 · YJ-P04-H2R 质量强化结果

**H2R_PARTIAL**。独立的 `narrative-highlight/2r` 已完成冻结评价。新预留组仅检出 2/23 个安静高潮，追加因果诊断有两项错误确证。 生产默认沿用原版，本轮真实请求和费用均为零。[运行报告与回退](docs/reports/YJ-P04-H2R-semantic-generalization-report.md)

## 当前接续｜YJ-P04-H2R 质量强化任务准备（NOT_RUN）

已从 H2 `c352f86f7213c6012b7382fc36f5665f45684c93` 建立独立 `codex/yj-p04-h2r-semantic-generalization`，准备[完整 H2R 任务书](docs/task-briefs/YJ-P04-H2R-semantic-generalization.md)，要求先冻结独立新评价集，再补中文指代/权益结果/多线因果，并审计 12 项视觉候选的证据缺失。**本轮仅创建任务与接续文档，H2R 业务实现、语料冻结和新测试 NOT_RUN。** H2 原 `PARTIAL` 不改；不接生图、无新增 API 授权、生产默认不变。

## 2026-11-22 · YJ-P04-H2 离线研究交付

H2 已完成隔离回放研究，结论为 **PARTIAL**。原「渡船」已检出，新冻结集识别 46/50 个关键时刻，普通误报 0/268。12 个预期导演提议均因证据不足而保留文字。 生产默认入口沿用原版，H1 可直接回放。新增真实模型请求和费用均为 0。[运行报告与复跑方法](docs/reports/YJ-P04-H2-arc-payoff-cadence-report.md)

映界为《九霄》提供随文字剧情变化、能够复访并保留变化的场景画面。

## 当前接续 · YJ-P04-H2 剧情高光长线排序与出图节奏（仅任务书）

已基于 H1 固定 SHA `74ea5804017ed74db2019045036a7efe1cf15519` 新建 `codex/yj-p04-h2-arc-payoff-cadence` 并上传 [完整 H2 研究任务书](docs/task-briefs/YJ-P04-H2-arc-payoff-cadence.md)：补充权益/关系的安静高潮、跨故事线铺垫与兑现、相对峰值排名、重复高潮去重及可见证据不足时的 text-only 判断。本轮**仅准备文档与分支，H2 新代码和评估 NOT_RUN**。禁止真实 AI API、生成图片、生产切换和修改九霄文字玩法。旧 I2 真实费用门禁仍 LIVE_BLOCKED_COST_BOUND，原生 PG/Chrome 仍 ENV_BLOCKED。

## YJ-P04-H1 剧情关键事件与高潮研究

H1 已在独立离线回放中完成研究原型。14 条合成故事线的 66 个修订中，16 个标注关键时刻检出 15 个，50 个普通回合误报 0。漏判为渡船所有权变更。真实模型调用和费用均为 0。 [运行报告与回放入口](docs/reports/YJ-P04-H1-highlight-replay-report.md)

## 当前状态

**YJ-P03-S3 · S3_PREVIEW_PARTIAL。** 已交付固定 20 回合离线试玩。打开 [index.html](packages/offline-play-preview/dist/index.html) 即可体验；携带 media 文件夹可查看独立的旧酒馆图册。20 回合与 16 项交互检查通过，当前 Windows 的原生浏览器在导航前退出，状态为 BROWSER_NOT_VERIFIED。[运行报告](docs/reports/YJ-P03-S3-offline-play-preview-report.md)

下载或检出本任务分支，解压后双击 `packages/offline-play-preview/dist/index.html`。开发者可在仓库根执行 `node packages/offline-play-preview/build.mjs` 重建。[构建条件与操作说明](packages/offline-play-preview/README.md)

**YJ-P03-S2 · P03_S2_OFFLINE_PASS。** 100 条预锁定合成案例中，44 条可入画，12 条需复核，10 条冲突，34 条条件不足。危险放行和不必要阻断均为 0。20 个连续修订经过三个地点，模拟生成与编辑各一次，实际费用 USD 0。 [运行报告与复跑](docs/reports/YJ-P03-S2-scene-consistency-slice-report.md)

**YJ-P03-S1 · P03_S1_OFFLINE_PASS。** 六个登记地点、102 条预先标注回放，正确采纳 36 条、正确留空 66 条，错误采纳与不必要弃判均为 0。三个新地点已构造离线首图请求。 [运行报告、回执与复跑](docs/reports/YJ-P03-S1-generalized-scene-evidence-report.md)

**YJ-P02-I2 · I2_GATE_OFFLINE_PASS。** 生成与参考编辑分别批准并从同一美元总额预留。40 个定向场景、跨进程竞争与崩溃恢复、148 项兼容回归通过。真实付款为 LIVE_BLOCKED_COST_BOUND。 [运行报告与回执](docs/reports/YJ-P02-I2-image-money-gate-report.md)

**YJ-P02-I1 · IMAGE_ADAPTER_OFFLINE_PASS。** Images 首图与参考编辑已完成离线适配。协议、权限与响应检查 60/60，ImageTasks 与进程恢复 7/7。输出进入待审，真实发送关闭。本机原生 PG/Chrome 验收由 [Issue #1](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/issues/1) 跟踪。[报告与复跑](docs/reports/YJ-P02-I1-image-adapter-offline-report.md)

**YJ-P02-L5B · ENV_BLOCKED。** 当前 Windows 环境允许 Node 监听本机随机端口，连接同一端口时返回 `connect EACCES`。HTTP、原生 Chrome、临时 PG、L4R 与 YJ-13 本轮未运行；L5 维持 PARTIAL。[实测与脱敏回执](docs/reports/YJ-P02-L5B-loopback-closeout-report.md)

**YJ-P02-L5 · PARTIAL。** 独立零预算账本、崩溃防重、12 项内存处理测试和 7 项真实 Chrome 页面测试已通过。Windows 沙箱阻止本机 TCP，原角色卡／PostgreSQL、L4R 与 YJ-13 整链路尚待验收。真实服务调用 0，L4 继续 UNKNOWN_STOP。[报告、回执与复跑](docs/reports/YJ-P02-L5-one-shot-recovery-report.md)

**YJ-P02-L4R 已完成离线复现与修复。** 本机未找回原进程、真实账本或收据，原 L4 继续 UNKNOWN_STOP。旧页面在两条不同失败路径上给出相同提示；新页面区分服务端受理、发送前拒绝和送达未知。[取证报告与复跑](docs/reports/YJ-P02-L4R-trigger-forensics-report.md)

**YJ-P02-L4 · UNKNOWN_STOP。** 本人报告已点击。原页面已结束，本机未找到真实回执与专用账本。实际用量、费用及最终画面状态未知，本次核查补发 0 次。[核查结论与历史离线验收](docs/reports/YJ-P02-L4-luna-scene-pilot-report.md)

**YJ-P02-L3 场景证据契约已完成离线联调。** 原角色卡保存的完整调查可建立视觉状态，缺少地点、视角或完整名单时继续显示文字。默认宿主使用原提取器。参见[报告与复跑](docs/reports/YJ-P02-L3-scene-evidence-report.md)。

**YJ-P02-L2 已完成。** 修订 1 的真实正文经 SHA 核对，原版弃判正确。隔离回放中的 `/3` 新增三类局部事实审计，仍保留 `not-ready`。本轮模型调用 0 次。[根因、回执与回退](docs/reports/YJ-P02-L2-live-text-extraction-report.md)

**YJ-P02-L1 真实文字试点已通过。** 唯一一次 Luna 请求返回 HTTP 200，原角色卡保存修订 1，映界读回正文后判为 `not-ready`。图片调用为 0，单次许可已用完。[运行报告与真实回执](docs/reports/YJ-P02-L1-luna-text-smoke-report.md)

**L1 一次性密钥输入页已在本机验证。** 由本人打开限时邀请，填写密钥后可独立检查配置。只有再次点击开始，才会使用原有的单次 Luna 文字许可。交付时真实 API 请求为 0。[操作说明与脱敏回执](docs/reports/YJ-P02-L1-key-entry-report.md)

**YJ-P02-L1 文字适配 OFFLINE_PASS，真实试点 LIVE_BLOCKED。** 受信进程缺少密钥，项目访问权限尚未核实。真实文字和图片调用均为 0。原角色卡的模拟回合已由 Chrome、PostgreSQL 和映界提取共同核对。[运行报告和复跑入口](docs/reports/YJ-P02-L1-luna-text-smoke-report.md)

**原 P02 准备记录，已选真实供应商：OpenAI API。** 道主已确认在映界下一阶段使用自己的 OpenAI API 账户。已在 `codex/yj-p02-openai-adapter` 创建[官方协议适配与受控试点任务书](docs/task-briefs/YJ-P02-openai-adapter.md)；**本次只有任务书和交接，OpenAI adapter 业务代码、实际接口调用与测试尚未执行**。具体模型只是候选；API Project 权限、外发素材、预算和真实请求授权未确认，真实发送必须保持关闭。

**YJ-P01 OFFLINE_PASS，真实试点 LIVE_BLOCKED。** 原角色卡在合成数据上完成生成、参考编辑和保守留空；受信授权、预留上限、信息过滤与 unknown 重开防重已通过离线检查。 [运行报告与真实试点条件](docs/reports/YJ-P01-real-service-readiness-report.md)

**YJ-13 LOCAL_DEMO_PASS。** 完整隔离回归连续 22/22、22/22；原角色卡 35 轮、第二会话 2 轮，已实测启停、回退和 14 表配对恢复。 [本机试玩](docs/local-demo.md) · [运行报告与剩余条件](docs/reports/YJ-13-local-demo-closeout-report.md)

**YJ-12 本地工程验收完成。** 已在普通角色卡页验证断网反馈、撤权后的回执核对、未知请求防重，以及停写后的 PostgreSQL 和私有原件恢复。YJ-13 可从本地模拟连续试玩接续。[运行报告、命令与回退](docs/reports/YJ-12-recovery-terminal-report.md)

**YJ-11 图片历史与纠错已在本地角色卡页验证。** 玩家可以逐轮查看图片来源、尝试与审阅状态，并提交问题。受信改判同时撤下当前图、历史原件和编辑参考。安全替代生成等待独立契约身份。下一项为 YJ-12 恢复与终端稳定性。[运行报告、复跑与回退](docs/reports/YJ-11-image-history-corrections-report.md)

**YJ-10 基线。** YJ-10 本地实现与验证已完成。原普通角色卡 14 轮共 4 次模拟发送，错图被拒后连续两轮交谈均未重发。最终两次综合回归各 19/19，真实模型调用 0。[YJ-10 报告与运行命令](docs/reports/YJ-10-trigger-consistency-report.md)

**此前接续**　YJ-09 已完成本地工程交付。原普通角色卡 25 轮同一行动，东/西村同名异地、改名复访、含糊离场后隐藏与完整调查恢复、双版本 PG 重放均有逐轮回执。65 段合成对照中新版正确采纳 39、错采 0、放弃 26。YJ-10 可接入关键事件、当前图片适用性和可知范围审计。[YJ-09 运行报告与命令](docs/reports/YJ-09-revisit-continuity-report.md)

当前分支已接通普通角色卡页面的本地首段游玩。正文经有限规则提取后，可自动选择已审预设、复用、编辑、生成或跳过。真实供应商和通用自由文本理解仍待验证。[YJ-08 运行报告](docs/reports/YJ-08-first-play-integration-report.md) · [可交互演示与复跑](packages/first-play/README.md)

- YJ-01 已完成本地 Node 合成文字基线；YJ-02 工具级真实样例已复核，后端准备独立推进；YJ-03 已交付共用契约，复核后定向修补至 `@yingjie/contracts@0.1.1`（交换格式仍为 0.1）。
- YJ-04 已在 `codex/yj-04-scene-state` 完成普通角色卡历史读取、地点状态持久化与跨进程恢复。下游可从 [模块入口](packages/scene-state) 和[运行报告](docs/reports/YJ-04-scene-state-report.md)接续。

- 项目已获准启动，独立仓库与首批规划文件初始化已完成；远端文件内容核验通过，详见[验证记录](docs/verification.md)。
- 远端仓库：[quakhiak34568-lang/Nine-cloud-Yingjie](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie)，私有，默认分支 `main`。
- 本仓库承载需求、实施任务、决策及本地可运行的映界原型。
- 用户愿意投入 1–2 个月；6–8 周是当前排期建议。
- 原有暂定项和明确后置事项继续保留，不因项目启动被批量改为已确认。
- 开源许可证尚未选定，当前不作新的代码或素材许可承诺。

## 与九霄的关系

独立仓库不自动意味着独立产品、独立部署或微服务拆分。映界仍面向 [Nine-cloud](https://github.com/L-core-dev-team/Nine-cloud) 的视觉游玩能力；集成方式由 YJ-01 至 YJ-03 验证。

初始化时导入规划文档；后续已加入限定范围的运行脚本、三张实验图片、共用契约包与 PostgreSQL 场景状态模块。不复制整个九霄，不导入私人原件或凭据。万卡阁继续严格隔离。

## 按顺序阅读

接手时先读[当前交接](docs/handoff.md)、[YJ-09 报告](docs/reports/YJ-09-revisit-continuity-report.md)和[任务看板](docs/task-sequence.md)。完整规划保存在 [YJ-START-01](docs/task-briefs/YJ-START-01-project-kickoff.md)。

1. [需求与首版范围](docs/requirements.md)
2. [启动决定与未决事项](docs/decisions.md)
3. [实施任务序列](docs/task-sequence.md)
4. [可并行的分项目](docs/parallel-workstreams.md)
5. [技术框架建议](docs/technical-plan.md)
6. [九霄代码核查基线](docs/repository-baseline.md)
7. [验证记录](docs/verification.md)
8. [当前交接与下一步](docs/handoff.md)

YJ-02 的固定机位合成酒馆样例为 3 → 5 → 5 人，无变化阶段复用原图；三张画面已逐张复核。后端独立图片 API 仍为 BLOCKED / NOT_RUN。[图片报告与原图](docs/reports/YJ-02-image-capability-report.md) · [YJ-02 证据复核](docs/reports/YJ-02-evidence-review.md)。YJ-03 原交付位于 `codex/yj-03-shared-contracts`；0.1.1 修补位于当前接续分支的 [packages/contracts](packages/contracts)。YJ-04 在含三张原 PNG 的完整副本按锁文件安装，原 8 组及新增 2 组均已复跑通过；原图字节与参考链也已复核。

成果沿任务分支接续；此前核查时 `main` 为 `62f3260`，本次未合并 main。请按当前交接获取接续分支，不将默认分支误认为已合入全部成果。YJ-01 限定范围的结论见[复核记录](docs/reports/YJ-01-evidence-review.md)。

## 历史资料

- [完整规划草案 0.1](docs/history/plan-v0.1.md)
- [原始需求访谈交接书](docs/history/requirements-handoff-2026-11-19.md)

历史文件保留当时状态；当前授权和任务状态以活动文档为准。
