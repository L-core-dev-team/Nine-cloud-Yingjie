# 映界验证记录

## 2026-12-01 · TRANSCENDENCE R01

真实 `player.js` 在可控网络与 DOM 模拟中，最终八项回归在原基线有四项失败，修复后八项通过。独立复核指出并补测第一版遗漏的权威修订倒退，复核后通过。既有 contracts 10 项、P05 结构与回放、中继、时机与场景候选回放结果见[独立回执](reports/TRANSCENDENCE-R01-refresh-order.md)。H3B2S 既有语义 FAIL 已复现并保留。本轮新增模型、图像和原生游玩行动均为 0；未执行真实浏览器或 PG 验收。

## 2026-11-26 · P05_VISUAL_ROUTE_REPAIR_PASS

三档实际 2+10+4 个 accepted 回合，16 份正文和规范化回执、18 条 PG 事件相符。首次旧宿主读取失败与正常恢复均有记录。 [修整报告](reports/YJ-P05-VISUAL-REPAIR-01-report.md)


## 2026-11-25 · P05-VISUAL-REPAIR-01 准备核查（NOT_RUN）

道主表示已亲自走过上一图文短局，批准继续修整；未提供逐图评价，不补写体验分数。[新任务书](task-briefs/YJ-P05-VISUAL-REPAIR-01.md) 从 `2ae4c1f09df86f8fdba27855f3711fe63fb276f5` 准备。

只读源码确认：图片依赖绝对回合与完整路线，宿主/前端八回合硬停，图片路径限定 1–8。固定上游初始望气台回渡口受阻、重复 scan 输出 none 文本、先清障后首次 scan 仍可能获得旧淤船线索。本轮准备未运行新路线，不能把源码预期称为实测。

待验收：A2/B10/C4 三档共最多 16 accepted，变序取得三图、无图后重新匹配、清障/闲谈/领奖连续保留、原生受阻不假移位、clear 冲突拒图、B7 后同档恢复及第 9/10 回合继续。旧个人档先做受限备份，升级前后身份/修订/历史/开关一致，执行者不推进用户进度。原 v1 归档保留，新策略另标版本。

修复、迁移、新浏览器与新 PG 实测均 NOT_RUN；新增实验文字/独审、图片和 API 调用均 0。只有实际变序配图与无损继续完成才记 P05_VISUAL_ROUTE_REPAIR_PASS，原固定路线 PASS 不升级为通用语义或自动出图通过。


## 原生图文试玩已完成 · P05_VISUAL_PLAYABLE_PASS

实测 Chrome 八回合，三图实际解码，重访复用同字节。新档 8/8 规范化回执与正文对账，9 条事件一致。迟到检查首次失败及修复均有记录。 [图文实测报告](reports/YJ-P05-VISUAL-LOOP-01-report.md)


## 2026-11-25 · P05-VISUAL-LOOP-01 授权登记（图文实测 NOT_RUN）

本次准备 [原生图文试玩任务书](task-briefs/YJ-P05-VISUAL-LOOP-01.md) 与五份索引。从 GitHub 只读核对 P05 `39e0acb53b5f08650acc6df0c8dd84b4f7a161d5` 报告、启动说明、原生宿主/侧车/玩家入口和既有图片契约。准备阶段没有重跑 Windows、创建图片或验证本地工作树。

待验：独立新档真实八回合，I01/I02/I03 三张实际合格原件及浏览器解码展示，R2/R6 收起或历史降级、R4 不生图、R8 按当前证据同字节复用，R4 后宿主与 PG 同档恢复，以及可直接启动的个人图文入口。少量归属/迟到/坏图控制和受影响兼容检查即可，不重跑旧长矩阵。旧八份整回执字节摘要限制保留，新正式局可核验已有规范化摘要。

预置素材有限适配与旧 AI 研究结果分开；执行者目视审阅不是独立模型审核。最多四次既有订阅图像工具尝试，新增实验文字首答/独审、项目 API 和运行时生图派发均 0。全部必要实测完成才能记 P05_VISUAL_PLAYABLE_PASS；此刻实现、图片、浏览器及恢复均 NOT_RUN，道主个人体验未验。


## P05 本地八回合已实测 · P05_PLAYABLE_RELAY_PASS

原生八回合已用浏览器完成，R4 领奖后已恢复同一档。CODEX_RELAY 实收状态与时机各 8 份，3 次建议更新、5 次保留文字。R3 对听觉的误标与原回执序列化摘要的限制另列，独立审核及图片派发为 0。 [试玩入口、证据与限制](reports/YJ-P05-PLAYABLE-LOOP-01-report.md)

## 2026-11-25 · P05-PLAYABLE-LOOP-01 授权登记（实施 NOT_RUN）

本次只准备 [P05 原生短局任务书](task-briefs/YJ-P05-PLAYABLE-LOOP-01.md) 与五份索引，固定映界 `d75f4ceeea71947cf71ed719513493a38d2b259f`、上游 `f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`。已只读核对原生提交/确定性正文入口、现有回放页面、归档专用 AI 输入与进程内历史账本；八回合路线属于源码核查所得候选，尚未运行。

待验收：实际浏览器行动提交与保存正文，清障/领奖/普通交谈的新回合候选与时机中继，R4 后真实进程重开同一存档，同键重复/冲突、越范围及晚到结果的小范围检查。每轮两类首答各一次，上限 16，独立审核 0；报告机械接线、执行者语义核对与页面体验的实际覆盖。

只有本地行动/页面/恢复与真实新回合研究中继走通，才能记有限 P05_PLAYABLE_RELAY_PASS；受阻或未完成分项保留 PARTIAL/NOT_RUN。当前实现、模型首答、恢复和浏览器均 NOT_RUN。项目 API、图片及真实/模拟派发、额外独立 API 费用 0，旧实验结果不升级。


## 2026-11-25 · TIMING-01R 有限收尾已完成

本地六文件冻结提交早于首发，GitHub 同树提交晚于 old01 返回。原样回放二十份首答，三次限制范围误拦已纠正，机械结果为 TIMING_REPAIR_REPLAY_PASS。原实验 PARTIAL、意图 18/20、全维 16/20、原程序接受 17/20。新增实验调用与审核均为 0，规则说明待新模型验证。 [实测与勘误](reports/YJ-P04-TIMING-01R-report.md)

## 2026-11-25 · TIMING-01R 授权登记（取证、修复与复跑 NOT_RUN）

本次准备为 [一份有限收尾任务书](task-briefs/YJ-P04-TIMING-01R.md) 与五份索引，已核对 TIMING-01 分支基线 `c0eb613cbf17ad135e90f90454e518f21c8e2755`。准备阶段没有在 Windows 查原执行日志，也没有完成新修复或复跑。

待执行的机械目标为 old07/new02/new06：限制目标与正向支持分开，重跑整份校验，保留其他范围的未知与排除；原二十份实际题包、首答、首次结果及四份审核绑定保持原样。修复结果与来源标注独立归档，连续及旧 R7/新 R3 断点恢复另验，不能伪造模型见过修复后的上一条建议。

冻结提交显示时间 10:13:25 UTC，old01 返回为 10:13:18.313 UTC，目前先后关系待补证。新任务允许依原记录明确结论或未获证，不重造历史。机械修复可单独记有限回放结果；原 PARTIAL、18/20 意图与16/20全维分数不改。新增实验模型/审核/图片调用均 0，规则整理不算新的语义通过。

## 2026-11-25 · TIMING-01 实测 PARTIAL

二十份时机首答、四份独立审核已收齐。开闸与显露声源建议更新，让水和撤处分主要用文字。开场和雾堂两处更新建议超出冻结集合，引文使用、参考条件及机械错拒另列。二十回合均执行阻断，派发 0。 [实测判断、分歧与恢复回执](reports/YJ-P04-TIMING-01-report.md)

## 2026-11-25 · TIMING-01 授权登记（实验 NOT_RUN）

准备范围为一份 [时机任务书](task-briefs/YJ-P04-TIMING-01.md) 与 README、handoff、task-sequence、verification、decisions 五份索引，未执行时机模型请求、审核或实验代码。已读取固定 STABILITY-01R 报告、时机 JSONL 与旧 policies 入口；准备阶段未在本机复跑其工程验收。分支从 `55c43d6fd880a3619bf6eada0ad920d9d9a7a6cf` 接续，两个 main 保持独立。

任务要求分别归档 14+6 份候选及最多 4 份独立审核，隔离作者标签、旧评分/策略和未来内容；分别检验重要性、可视价值、可靠性、意图及条件建议。旧篇 R9/R13、新篇 V/Q 与克制/未知边界均需满足，程序阻断不折算为语义正确；原始失败与机械重放分开。预计在旧篇 R7、新篇 R3 做归档建议链恢复，并验证幂等与输入绑定。

当前状态：实验 NOT_RUN；项目 API、图片工具、真实/模拟派发、额外 API 费用均 0。STABILITY-01 原 FAIL / restart PASS、01R 限定回放 PASS、旧审核绑定与未审范围均不变。

## 2026-11-25 · STABILITY-01R 限定回放通过

十四份原首答、零次新对话。属性按当前证据独立登记；复访观察差异、承诺表态、复流和让水分别保存。14/14 个新前缀中断恢复一致，原 STABILITY-01 语义 FAIL 保留。[实际输出与时机输入](reports/YJ-P04-STABILITY-01R-report.md)

## 2026-11-25 · STABILITY-01R 状态属性与事件一致性（已批准 / NOT_RUN）

道主已批准有限修复，从 `a742c4d5331a4e0367983a8e37fe9b03db611084` 接续。原 STABILITY-01 场景 FAIL、重启 PASS 与全部原始证据保留。优先零次新模型对话，复用十四份原首答；必要时仅 R2/R4/R13/R14 各一次定向补充，最多四次，不重抽。属性独立继承和未知、复访历史差异/首次获知与现实变化区分、条件承诺与实际兑现分层；新投影复跑与中断恢复独立留证。输出逐轮时机输入，下一专项集中出图时机。本轮不实现新高潮导演，不开启 P05 或美术优化、参考图训练。

[完整任务书](task-briefs/YJ-P04-STABILITY-01R.md)。当前仅登记授权，修复及复跑尚未执行。项目 API、真实/模拟图片派发、额外 API 费用均 0；不改 UI、PG、生产、上游及两个 main。旧 H3-B2/B2S FAIL、自由叙事权威缺口、Luna LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND 保留。完成即汇报，不自动扩张新实验。

## 2026-11-24 · STABILITY-01 完成十四回合实测

原连续链语义验收 FAIL，第 2 回合将摆放延续误当属性延续。隔离 SQLite 的 14 个前缀和第 7 回合重开均通过。14 份首答、4 份盲审、逐轮输出和节奏基线已归档。[运行报告](reports/YJ-P04-STABILITY-01-report.md)

## 2026-11-24 · STABILITY-01 长剧情识别与稳定性（已批准 / NOT_RUN）

道主最新决定：内容识别、长期状态稳定性、出图时机优先；P05 完整可玩闭环、画质、风格参考和专项训练暂缓。本轮从 AI-SNAPSHOT-02R `abc04d2a3fd3094d874b1236ac60e1898645a496` 有限 PASS 接续，将三帧能力置于一条 14 回合自然修仙剧情，核验跨地点复访、人物/物件、遮挡、梦境/回忆、纠正与中断重开。仅现有 Codex 独立对话最多 14 份首答 + 4 份预冻结节点审核，原答不可重抽。出图时机仅记录同一故事的剧情重要性、可见变化、画面可表达性和研究建议基线；新的时机优化专项后置，不启动 D1。视觉 R1 `eb5f42d5ca577a8c087e44290b8be763e7fb3037` 工具级通过只读保留。

[完整任务书](task-briefs/YJ-P04-STABILITY-01.md)。本次仅登记任务及授权，实际实验 NOT_RUN。项目 API、图片工具、模拟派发、额外 API 费用均为 0；不改 UI、PG、生产、九霄上游及两个 main。Luna LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/B2S FAIL、自由角色卡权威缺口、B2 与原生预览 PARTIAL 均不变。完成本轮即汇报，不自动推进训练或其他阶段。

## 2026-11-24 · YJ-P04-AI-SNAPSHOT-02R 有限试点 PASS

三次场景首答和两次独立审核已归档。C1 部分名单与未知边界分开；旧 C2 漏记掀帘被识别，新 C2 掀帘和完好水桶均有审核引文；C3 记录挂钩，水桶具体状态未知。回放原 B/D 各 24/24。C1/C3 独立覆盖审核待审。项目 API 费用 USD 0。[实际场景、原答及复跑入口](reports/YJ-P04-AI-SNAPSHOT-02R-report.md)

## 2026-11-24 · YJ-P04-AI-SNAPSHOT-02R 场景语义最小修复（已批准 / NOT_RUN）

道主已批准第一步的两条独立收尾线。此分支从 `df94c8225e8f49b8aca0f914efe889aa2e5724af` 接续。方向值受限标准化、部分可见的支持与限制证据分离、物件身份及可见状态与覆盖审核分离。B/D 原答回放，C1–C3 原文不变，最多 3 份新首答与 2 份独立 C2 遗漏审核；不扩大语料，不生图。原 AI-SNAPSHOT-02 FAIL 不变。

[完整执行任务书](task-briefs/YJ-P04-AI-SNAPSHOT-02R.md)。本次仅提交任务书与授权索引，实际实施、模型对话、补充编辑均尚未执行。现有 Luna API LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/B2S FAIL、自由角色卡权威缺口保留；项目 API 和额外 API 费用均为 0，不改生产、UI、PG、上游或两个 main。完成即汇报，不自动进入游戏闭环。另一线独立执行。

AI-SNAPSHOT-02 已执行九次新对话。结构 9/9、定向预期 14/14；C2 设施错采为完整值，整体 FAIL。[首答与逐帧恢复结果](reports/YJ-P04-AI-SNAPSHOT-02-report.md)。

## 2026-11-24 · AI-SNAPSHOT-02 与 VISUAL-CONTINUITY-01 并行（已批准 / NOT_RUN）

道主同意两线并行。共同基线 AI-SNAPSHOT-01 对话实验 `e9217391eeb5c76d9fad960413be40562b170c89`（首答 9/9，投影 5/9；A 24/24、3→2→2 正确，B/C 继承中断）。语义线：明确物理位置/朝向字段，实际前帧候选输入，有证据重新观察和局部纠正恢复；冻结旧九答和新提示，旧 B/C 六回合 + 一个新三回合，最多 9 份新独立 Codex 对话首答。视觉线：以实际 A 投影候选为输入，只允许现有订阅图像工具 1 次初始生成、1 次该原件参考编辑（尝试含失败/未知），A3 同字节复用；先审首图再编辑，直接交两张实际图，不开发 UI。两个独立任务分支同基线并行，不互相等待。

[语义修复任务书](task-briefs/YJ-P04-AI-SNAPSHOT-02.md) · [连续画面试点任务书](task-briefs/YJ-P04-VISUAL-CONTINUITY-01.md)。

本次仅登记任务及授权，实际实施、模型对话及图像工具调用仍 NOT_RUN。只允许合成内容、现有订阅能力；项目 API 0、额外 API 费用 0，不开放付费端点、I2、生产或两个 main。旧 AI-SNAPSHOT-01 API LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/B2S FAIL、自由角色卡权威缺口和 B2/native scene PARTIAL 保留，模型/图片均为独立研究候选。

## 2026-11-24 · AI-SNAPSHOT-01 发送前核查

本次 `LIVE_BLOCKED`。A/B/C 九槽已冻结，真实 POST 0、预留 USD 0。缺少本机凭据、项目 Standard 写入证据和可验证的完整费用上界。禁网流程测试 9 项通过。[三组实际状态与运行回执](reports/YJ-P04-AI-SNAPSHOT-01-report.md)。

## 2026-11-24 · AI-SNAPSHOT-01 真实文字授权登记（尚未实测）

道主对 `YJ-P04-AI-SNAPSHOT-01` 小规模真实文字语义提取实验明确回复「批」。批准原听雨酒馆三帧＋两组未见三帧，共最多 9 次可能送达的真实文字请求（失败也计数），总费用硬上限 USD 0.20，图片 0。固定基线 SCENE-SNAPSHOT-01 `53a452d7a8661901b00b9a22482d5b9792761566` 的 0/3 就绪、0/24 正确和原始审计不改。转向真实 AI 提议语义候选、程序校验来源/连续性、独立评分及人审；不得把机械通过或模型自报当权威事实。先冻结合成输入/独立金标/提示/模型/报价、建独立持久金额账本、通过前置安全门禁，再按三组九槽单次顺序调用。仅获准合成语料和必要前缀可外发；缺确切权限/价格/最坏费用证明即停，未知请求不重试。

[完整执行任务书](task-briefs/YJ-P04-AI-SNAPSHOT-01.md)。

本次只提交任务书及授权记录；工程执行与真实模型请求仍 NOT_RUN，费用新增 0，Codex 可直接在批准范围内开工。不启动图片生成或模拟派发、真实玩家读取、UI、生产、上游修改或两个 main。旧 L1 ACKNOWLEDGED、L4 UNKNOWN_STOP、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 与 B2/NATIVE-SCENE PARTIAL 保留；真实文字批准仅限新独立任务，不复用旧批准或扩大授权。

## 2026-11-24 · 听雨酒馆三帧实测

结果为 `SCENE_SNAPSHOT_PARTIAL`。三帧就绪 0/3；首帧的三人名单仅为候选，第三帧排除了回忆，也未确认仍在场的两人。[三份文字输出](reports/evidence/YJ-P04-SCENE-SNAPSHOT-01/snapshots.txt) · [实际与预期对照](reports/YJ-P04-SCENE-SNAPSHOT-01-report.md)。

## 2026-11-24 · SCENE-SNAPSHOT-01 执行授权（尚未实测）

道主已明确批准 `YJ-P04-SCENE-SNAPSHOT-01` 小型纯离线文字实验，从 NATIVE-SCENE-01 `2357b1d217d7d68039033103b794825c06fc9b4d` 接续。固定同一听雨酒馆三段连续正文，林青、沈舟、苏禾三人 → 苏禾离场只剩两人 → 回忆三人但不污染当前。复用现有 S1/S2 的 scene-evidence/2、project、replay 与视觉审查。先冻结输入与独立金标，保留原文，实际运行后交付三份可读场景快照、证据和差异，不人工补字段、不改题硬编码拿 PASS。现有词表及回忆导致整段弃判的限制必须如实报告。

[执行任务书](task-briefs/YJ-P04-SCENE-SNAPSHOT-01.md)。

本次仅登记任务书及授权，实际实验 NOT_RUN；Codex 可直接执行。无新 UI、PG、真实玩家、真实模型/图片 API、模拟图片派发、付费、上游写入或两个 main 修改。保留 NATIVE-FACT-01 PASS、B2 PARTIAL、NATIVE_SCENE_PREVIEW_PARTIAL/BROWSER_NOT_VERIFIED、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 和 I2 停止线；本例不能证明通用自由叙事能力。

## 2026-11-24 · 原生场景试玩已交付，实机浏览器验收待补

双击 [原生场景试玩](../packages/native-scene/dist/index.html)，可在芦花渡和望气台之间回放 11 个节点。实际九霄认证和隔离 PostgreSQL 已验证当前地点与事后获知的历史行程。受管浏览器启动或本地文件导航受阻，最终为 `NATIVE_SCENE_PREVIEW_PARTIAL`。[运行报告](reports/YJ-P04-NATIVE-SCENE-01-report.md)。

## 2026-11-24 · NATIVE-SCENE-01 固定源码核对与授权（尚未实测）

道主明确同意继续进入 `YJ-P04-NATIVE-SCENE-01` 可信原生位置→场景候选→离线试玩的有界工程试点。以 B2 `0bb6204a90bbc70bdf920fda57f5bc51d44e6af0`（`PARTIAL`，24 项真实服务 + 16 项故障对照通过、2 项生命周期依赖）为基线，优先复用固定九霄规则、B2 已受权读取、S2/S3 场景门禁与离线 UI。区分历史到达和实际当前地点、获证修订与知识时间；可信位置仅驱动部分场景状态，未知人物、结构、光照、视角等不填充，不构造完整 Visual 或出图许可。目标为可双击的独立离线 HTML，能真实体验芦花渡/望气台切换及受阻、复访、历史回放；示意占位不当实际剧情图。

源码确认 B2 proof 只有位置与时间投影、sceneEligible:false/send:false，必须保留受信调用边界；旧 VisualSchema 需要完整六类字段。NATIVE-SCENE-01 独立部分候选，旧契约不改。

[执行任务书](task-briefs/YJ-P04-NATIVE-SCENE-01.md)。

本次仅任务书、授权和索引，**实际代码及测试仍 NOT_RUN；Codex 可直接按任务书开工。** 允许同既有授权范围的隔离合成测试宿主、本地回环/PG 及普通浏览器检查；禁止真实玩家、上游/生产修改、真实模型/图像 API、付费、外发、两个 main、B3/H3-C/D1/Q1。B2 的原生归档/删除 2 项继续 UPSTREAM_DEPENDENCY/NOT_RUN，不降低旧矩阵。NATIVE-FACT-01 离线 PASS、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP、I2 停止线保留。

## 2026-11-24 · B2 已实测 R3 重登录读取 R1

**NATIVE_READER_B2_PARTIAL**。官方权限机制授予本轮网络能力后，原探针取得 HTTP 200。真实认证、PG 与固定规则证实芦花渡到望气台的早期移动。42 项中，24 项服务行为通过、16 项真实 PG 取数后的验证器边界对照通过，2 项缺少原生 schema 3 存档的归档和删除入口。最终退出 2，已清理专用集群。[运行报告](reports/YJ-P04-NATIVE-READER-B2-report.md)

## 2026-11-24 · B2 实测停在本机 TCP CONNECT

**NATIVE_READER_B2_ENV_BLOCKED**。受管会话监听成功，连接返回 EACCES。实际认证与 PG 历史对账 0 次；42 项真实场景均未执行。固定规则通过官方非生产语义门禁，离线验证器 21/21，旧原生 298 个修订及 H3 的 1,765 个前缀已复跑。恢复条件为同一受管环境获准完成回环连接与 HTTP 200。[运行报告](reports/YJ-P04-NATIVE-READER-B2-report.md)

## 2026-11-24 · NATIVE-READER-B2 设计复核和实际执行授权（非运行验收）

道主审阅 NATIVE-READER-01 结论 `NATIVE_READER_DESIGN_READY / HISTORICAL_PROOF_GAP / UPSTREAM_AUTHENTICATED_READER_NOT_VERIFIED` 后明确回复「批准」，正式授权 `YJ-P04-NATIVE-READER-B2` 的本地隔离 Gate A–D 工程实施与真实联测。B2 从 `f2c4015e4295fd0a074d176e93d865a9802a6701` 接续，九霄固定 `f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`；仅限两组合成账号/新存档、真实本地认证、实际固定 RULES、回环服务、专用 PG 测试库、测试宿主捕获/只读取证。正常创建 R0，每次提交后捕获真实数据库状态，后来重读旧 R，独立核对事件行、回执、完整历史 R-1/R、权限、撤权和并发。不得继续用假仓储代替真实联测。

静态复核已确认九霄创建 revision 0、实际认证/PG 仓储、回执查询及事件链。上游既有 joint-host 测试使用真实认证仓储和本地验证码接收器，但其合成规则与直接 SQL 插入存档不能作为 B2 实测证据。

[完整执行任务书](task-briefs/YJ-P04-NATIVE-READER-B2.md)。

本次提交只是任务书与正式授权登记，**尚未启动 Codex 本地工程、PG 或测试，Gate A–D 仍为 `NOT_RUN`。** Codex 可以直接执行，不必再等待同范围审批；环境/权限不满足须如实 BLOCKED。B3、上游核心/正式接口及生产 schema、真实玩家账号/存档、两个 main、真实模型/图片/外部邮件/付费、生产和 H3-C/D1/Q1 均未获授权。保留 NATIVE-FACT-01 合成 PASS、H3-B2/H3-B2S 历史 FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 和 I2 停止线。

## 2026-11-24 · NATIVE-READER-01 固定源码审查（非实测验收）

道主已批准准备 NATIVE-READER-01 完整任务书及只读架构审查。基线 NATIVE-FACT-01 `5952a079ef7472f846a160954ca942df8fe69d71` 保持 `NATIVE_FACT_OFFLINE_RULE_ADAPTER_PASS`；九霄固定 `main@f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`。已查明 owner/save 回执、持久化 turn_events、哈希链、replayEvents、当前快照和一致性只读事务可供复用，但真实历史 R-1/R 状态对尚未验证。优先 B1 复用可信历史 checkpoint；缺证时设计 B2 新隔离合成测试账号/存档的真实服务试点；必要时才提出 B3 最小上游证明扩展。**本轮仅任务准备及只读复核，不授权代码、上游修改、PG/Chrome、真实账号/存档/API、付费/生图、生产或两个 main。** `UPSTREAM_AUTHENTICATED_READER_NOT_VERIFIED`、自由角色卡 `UPSTREAM_AUTHORITY_GAP`、H3-B2/H3-B2S 历史 FAIL 和 I2 停止线保持。

[任务书](task-briefs/YJ-P04-NATIVE-READER-01.md) · [固定源码审查](architecture/YJ-P04-NATIVE-READER-01-upstream-reader-audit.md)。当前 `NATIVE_READER_ARCHITECTURE_REVIEW_PENDING / IMPLEMENTATION_NOT_RUN`；未来真实试点先另获授权，不以增加假仓储测试替代实际读取验收。

## 2026-11-23 · NATIVE-FACT-01 离线验收

NATIVE-FACT-01 开发和预留分别为 TP/FP/FN 18/0/0、42/0/0；138 次异常读取全部 UNVERIFIED。298 个新前缀与 1,765 个旧前缀已重放。旧硬门禁退出 1 保留。 [运行报告](reports/YJ-P04-NATIVE-FACT-01-report.md)

## 2026-11-23 · NATIVE-FACT-01 执行授权落盘（非工程测试）

已核对 GitHub 原 HEAD `efbec1cc2b08abdd40c56ab637b6960fb16be983`，收到道主明确「批准」后更新任务书及项目索引。道主已正式批准 `YJ-P04-NATIVE-FACT-01` 的 Gate A–D **纯离线合成开发与验收**。授权范围：新合成语料先冻结、本地受信假宿主、规则事件白名单适配器、四臂测量、旧安全兼容回归及专用分支交付。**本次仅授权登记，Codex 尚未由本聊天启动，Gate A–D 仍 NOT_RUN。** 历史状态 `R-1/R` 不能由旧收据加最新存档推断；缺证必须 `UNVERIFIED`。真实九霄受认证 reader 未验证，禁止真实账号/存档读取、真实模型或图片 API、付费、两个 main、生产及数据库修改。H3-B2/B2S FAIL 保留。 **本次业务代码变更 0、运行测试 0、真实 API 请求 0，额外费用 USD 0。**

## 2026-11-23 · NATIVE-FACT-01 固定源码审查与任务书（非实测）

GitHub 只读核查九霄 `L-core-dev-team/Nine-cloud main@f1fe6ea561c5ef4d1ec670b7a406625ce5df774c` 的 `packages/domain/src/prologue-v1-rules.ts`、`packages/contracts/src/{turn.ts,event.ts,state-delta.ts}`、`packages/domain/src/state-delta.ts`、`apps/api/src/services/{server-turn.ts,story-archive.ts}`。发现 `move.arrived` 可为跨地点，也可为同一 `locationId` 内的 sublocation 移动；`move.blocked` 是合法失败不产生新地点，`move.bypassed` 是本轮不纳入的另一合法到达类型。原生 accepted receipt 校验结构，真实受认证上游仓储读取和完整前后快照本轮未执行。已上传[任务书](task-briefs/YJ-P04-NATIVE-FACT-01.md)和[审查矩阵](architecture/YJ-P04-NATIVE-FACT-01-whitelist-audit.md)，未运行新 Codex、Node、PG、Chrome 或源代码测试。**本轮代码修改 0，模型/文字/图片 API 调用 0，新增 USD 0。** 原 H3-B2、H3-B2S FAIL 不改，PG/Chrome 和 S3 仅按原回执保持 NOT_RUN/BROWSER_NOT_VERIFIED，I2 LIVE_BLOCKED_COST_BOUND 不变。

## 2026-11-23 · SCOPE-CONTRACT-01 只读源码审查与文档准备（非工程验收）

本次从 GitHub 获取 H3-B2S 远端 HEAD `c89021c0f5cff1fa37705c9e14b7f739d74bd102` 及原 FAIL 报告、`post-held.json`，并核查九霄 `L-core-dev-team/Nine-cloud` 远端 main `f1fe6ea561c5ef4d1ec670b7a406625ce5df774c` 的 `apps/api/src/card-import/{service.ts,router.ts,schema.sql,context.ts}`、`apps/web/src/card-import-client.ts`、`packages/contracts/src/{event.ts,turn.ts,decision.ts,save.ts,world.ts}`，以及映界 `fromCardHistory`。新[架构审计](architecture/YJ-P04-SCOPE-CONTRACT-01-upstream-audit.md)证实完成历史**保存文本**与**有权叙述世界层**之间仍有待解决的证据桥梁；没有执行九霄真机测试，也不能断言所有未检出的分支无相关接口。编制[任务书](task-briefs/YJ-P04-SCOPE-CONTRACT-01.md)及记录本身不等于已经实现可信 scope receipt。**本轮业务代码修改 0、实际测试 0、新模型/文字/图片 API 请求 0、费用 USD 0**；PG/Chrome ENV_BLOCKED、S3 BROWSER_NOT_VERIFIED、I2 LIVE_BLOCKED_COST_BOUND 维持原状态。历史 H3-B2S FAIL 和旧回执只读保留。

## 2026-11-23 · H3-B2S 验收结果

H3-B2S 验收 **FAIL**。新预留组现实事实 TP/FP/FN 为 20/0/2，但四个非现实区间被归为现实；增补剧中承诺后实际错误入账一次。旧 H2R 两项红灯及 H3-B2 原 FAIL 已独立复现。 [运行报告与逐例证据](reports/YJ-P04-H3B2S-narrative-scope-safety-report.md)

## 2026-11-23 · H3-B2S 纯离线执行授权核验（不是实测验收）

连接 GitHub 核查 `codex/yj-p04-h3b2s-narrative-scope` 原 HEAD `68a36a4484b36e21183556222c790bd243ef3c81` 与任务书内容一致。道主明确答复「批准」后，更新任务书、交接、决策、任务序列、首页和变更日志记录 Gate A–D 纯离线执行许可。**未运行 Windows Codex、未新增冻结样本、未修改业务代码、未运行 H3-B2S 防护或兼容测试；不能把文档提交记为工程 PASS。** 旧 H3-B2 最终 FAIL / 叙述梦境误确证和 1,533 前缀旧回执维持不变。真实模型 GET/文字/图片调用 0、额外 USD 0；I2 LIVE_BLOCKED_COST_BOUND、PG/Chrome ENV_BLOCKED、S3 BROWSER_NOT_VERIFIED 原样保持。

## 2026-11-23 · H3-B2S 任务书 GitHub 核验（非修复实测）

只读核实 GitHub H3-B2 最终 SHA `a55d356e6f8ae3740007cf8e8080f2bb679369b5`，其[最终报告](reports/YJ-P04-H3B2-proposition-grounding-report.md)和[FAIL 验收](reports/evidence/YJ-P04-H3B2/acceptance.json)。复核[《雾散后》原冻结记录](../packages/highlights/test/h3b2/reserve-2.jsonl)：第 1 修订明确后续为梦境，第 3 修订误确证，第 4 修订醒来，第 7 修订真阳性。只读确认旧 `discourse.mjs` 需要两个范围关键词共同命中、旧 `replay.mjs` 的 quarantined 状态存在现实返回后错拒风险。已在独立分支上传[H3-B2S 任务书](task-briefs/YJ-P04-H3B2S-narrative-scope-safety.md)。**本轮没有运行任何 H3-B2S 测试，也未修改业务代码**；真实模型权限查询/文字/图片调用 0，新增费用 USD 0。原始 H3-B2 FAIL 和原生 PG/Chrome ENV_BLOCKED、S3 BROWSER_NOT_VERIFIED、I2 LIVE_BLOCKED_COST_BOUND 均不变。

## 2026-11-23 · H3-B2 离线验收结果

最终重放 1,533 个前缀，旧兼容回归无新增失败；新预留仍有 1 项逻辑误确证，硬门槛 FAIL。 [报告及回退](reports/YJ-P04-H3B2-proposition-grounding-report.md)

## 2026-11-23 · H3-B2 离线执行授权核验（不等于通过测试）

通过连接的 GitHub 确认 H3-B2 分支 HEAD 为 `220efbb4eaef0d0e386b87637579f79e660bb585`、存在完整[任务书](task-briefs/YJ-P04-H3B2-proposition-grounding.md)，核对了原仅规划授权文本。收到道主明确“批准”后，已在同一独立分支更新任务书/交接/决策/任务序列，允许 Codex 执行 Gate A–D 纯离线任务。**当前未启动 Codex、未运行 H3-B2 新测试、未冻结新语料或修改业务代码，测试状态仍 NOT_RUN；**未获许可调用真实模型/图片、付费或修改 main。

## 2026-11-23 · H3-B2 规划回执（非代码验收）

本次通过 GitHub 只读核对 H3-B 分支 HEAD `4db0787f25fbd0a3a3c0f4a5a44681b7ecb28ce4`、[报告](reports/YJ-P04-H3B-semantic-candidates-report.md)、[候选 A/B](reports/evidence/YJ-P04-H3B/proposal-measurement.json)、[独立确认 0/19](reports/evidence/YJ-P04-H3B/causal-admission.json)与 `h3b/replay.mjs` / `h3b/protocol.mjs`。已基于该提交独立创建 H3-B2 分支并上传[任务书](task-briefs/YJ-P04-H3B2-proposition-grounding.md)。**本轮 H3-B2 业务代码、新冻结语料、实际运行、独立人工盲评均 NOT_RUN**；真实模型权限 GET、文字和图片 API 调用 0，新增 API 费用 USD 0。历史 H3-A/H3-B 测试只核查其报告，未在用户 Windows 上重新执行；原生 PG/Chrome ENV_BLOCKED、S3 BROWSER_NOT_VERIFIED、I2 LIVE_BLOCKED_COST_BOUND 原样保留。

## 2026-11-23 · H3-B 离线实测交付

本次重放 1,157 个历史前缀与新集前缀，30 项 H3-B 门禁通过。预留组 4/21 个候选被发现，独立确证 0/9。 真实模型调用及费用为零。[运行报告与回退](reports/YJ-P04-H3B-semantic-candidates-report.md)

## 2026-11-23 · H3-B 质量任务仅文档准备，未实施

通过 GitHub 核对 H3-A HEAD `69e3cc8c6f5b3d228a6b90c5ed68c9e4b5b577bb`、[因果安全验收报告](reports/YJ-P04-H3A-causal-safety-report.md)、旧公开错拒与 `h3a/replay.mjs`、`collect.mjs`、`transaction.mjs`。H3-A 原报告显示 12/12+52/52 安全、旧公开相对 H2R 10 项新增错拒，属**历史已有证据**，本轮没有重跑。道主同意 H3-B 质量专项；已建立独立任务分支、上传[完整任务书](task-briefs/YJ-P04-H3B-semantic-candidates-evidence-gate.md)。**H3-B 冻结新集、业务代码、实际回归、真实模型/人工盲评均 NOT_RUN**；实际 API 调用 0、额外 USD 0，PG/Chrome ENV_BLOCKED，I2 LIVE_BLOCKED_COST_BOUND，两个 main 未修改。

## 2026-11-23 · H3-A 离线因果安全验收

**H3A_OFFLINE_CAUSAL_SAFETY_PASS**。新 52 例的 20 次有效处置全部保留，最终错误确证 0。冒签与诉讼挂名的登记事实均独立保留，未据此确认权属。 生产默认入口沿用原版，新增真实模型费用为 USD 0。[运行报告与回退](reports/YJ-P04-H3A-causal-safety-report.md)

## 2026-11-23 · H3-A 仅任务书交付，非实现验收

已通过 GitHub 核对 H2R HEAD `e99fb10d51a96083cbc0087ced256201d088d074`、原 H2R [报告](reports/YJ-P04-H2R-semantic-generalization-report.md)、[12 项旧因果回执](reports/evidence/YJ-P04-H2R/causal-audit.json)与现有语义状态代码；两条旧错误仍为历史 **FAIL**。从该完成提交建立 H3-A 独立分支并上传[任务书](task-briefs/YJ-P04-H3A-causal-safety.md)。本轮**未执行 H3-A 测试、未冻结新样本、未修改任何业务代码**；实际图片/文字模型 GET/调用 0，新增费用 USD 0。H2R PARTIAL、原生 PG/Chrome ENV_BLOCKED、S3 BROWSER_NOT_VERIFIED 和 I2 LIVE_BLOCKED_COST_BOUND 原样保持。

## 2026-11-22 · YJ-P04-H2R 质量强化结果

**H2R_PARTIAL**。712 个新旧前缀重放一致，34 项防护通过。追加因果诊断 10/12，冒签和临时挂名两例误确证。兼容回归通过，真实模型/图片未运行。 生产默认沿用原版，本轮真实请求和费用均为零。[运行报告与回退](reports/YJ-P04-H2R-semantic-generalization-report.md)

## 2026-11-22 · H2R 任务书上传与执行状态

只读确认 H2 远端 HEAD `c352f86f7213c6012b7382fc36f5665f45684c93`、H2 运行报告、旧语料冻结提交及原 4 漏判/12 项视觉差异；从该 SHA 建立独立 H2R 分支并提交[任务书](task-briefs/YJ-P04-H2R-semantic-generalization.md)。本次完成的是 **GitHub 文档与分支准备**，不是 H2R 离线算法验收；新语料冻结、规则实现、完整回归和独立盲评均 **NOT_RUN**。真实模型权限查询、文字/图片 API 调用 0 次，新增 API 费用 USD 0。旧 H2 PARTIAL 和原生 PG/Chrome 阻塞保持原状。

## 2026-11-22 · YJ-P04-H2 离线研究交付

H2 实测 384 个前缀一致，38 项门禁及因果对照通过。318 个新修订上普通误报 0/268，安静高潮 30/34，故事首位 29/32，时机匹配 305/318。整体 **PARTIAL**。 生产默认入口沿用原版，H1 可直接回放。新增真实模型请求和费用均为 0。[运行报告与复跑方法](reports/YJ-P04-H2-arc-payoff-cadence-report.md)

更新：2026-11-22。

## H1 GitHub 核查与 H2 研究任务书准备（本轮只读）

GitHub 远端 H1 完成 SHA `74ea5804017ed74db2019045036a7efe1cf15519` 与当前分支 HEAD 一致；[H1 报告](reports/YJ-P04-H1-highlight-replay-report.md)、[锁定样本逐线回执](reports/evidence/YJ-P04-H1/run.json)、[首轮三项失败](reports/evidence/YJ-P04-H1/first-run.json)、[成本](reports/evidence/YJ-P04-H1/benchmark.json)和 `packages/highlights/` 实际源码均已只读查看。锁定语料 `packages/highlights/test/locked.jsonl` 在实现前的 `5b4e0e6b42ed3a505db89415ebe283483ccfb5bc` 与当前 H1 Git blob 相等。H1 **15/16 关键时刻、0/50 普通误报、10/11 top-1** 属于开发者自编语料；漏判“渡船”权益转移，不能写成全量 PASS。旧 15 个候选均无法独立满足出图的完整可见字段，发送为 0，安全门禁保留。

从 H1 SHA 新建 `codex/yj-p04-h2-arc-payoff-cadence` 并上传[完整 H2 任务书](task-briefs/YJ-P04-H2-arc-payoff-cadence.md)，要求真实关系因果、权益变化、持续后果、相对高峰及重复视觉提议抑制，先冻结至少 160 新修订再实现 `narrative-highlight/2 replayOnly`，与原 H1 按类别/排序比较。**本轮只上传任务与交接，H2 新代码/样本/基准测试 NOT_RUN，本机 H1 测试也未重跑。** 禁用真实 API，I2 LIVE_BLOCKED_COST_BOUND、原生 PG/Chrome ENV_BLOCKED 继续保持。

## YJ-P04-H1 剧情关键事件与高潮研究

H1 已在独立离线回放中完成研究原型。14 条合成故事线的 66 个修订中，16 个标注关键时刻检出 15 个，50 个普通回合误报 0。漏判为渡船所有权变更。真实模型调用和费用均为 0。 [运行报告与回放入口](reports/YJ-P04-H1-highlight-replay-report.md)

## 2026-11-22 S3 静态预览交付

**YJ-P03-S3 · S3_PREVIEW_PARTIAL。** 已交付固定 20 回合离线试玩。打开 [index.html](../packages/offline-play-preview/dist/index.html) 即可体验；携带 media 文件夹可查看独立的旧酒馆图册。20 回合与 16 项交互检查通过，当前 Windows 的原生浏览器在导航前退出，状态为 BROWSER_NOT_VERIFIED。[运行报告](../docs/reports/YJ-P03-S3-offline-play-preview-report.md)

## GitHub 核查 P03-S2 并准备可点击 S3 体验（本轮只读、非本机执行）

从 GitHub 核实 S2 完成提交 `c5f75abf53d278a2f00e0ee9581bbc45ec224141`，[运行报告](reports/YJ-P03-S2-scene-consistency-slice-report.md)及 [100 项锁定测量](reports/evidence/YJ-P03-S2/measurement.json)、[20 回合/2 模拟发送/3 复用与拒审迟到](reports/evidence/YJ-P03-S2/story-slice.json)、[兼容回归](reports/evidence/YJ-P03-S2/regression.json)，读取 S2 源码和 YJ-06 既有 UI 组件。S2 报告的四类图片资格计数 44/12/10/34 合计 100，无危险放行或多余弃判；同一开发者合成标注，不能代表独立人类盲评。正常运行的 ImageTasks 和原件保存在 SQLite 替身环境，真实 PG/Chrome /九霄后端未通过。上轮禁真实服务 0 次新增费用 0。**本轮没有在 Windows 上重复运行测试。**

自 S2 SHA 建立[独立 S3 静态预览任务书](task-briefs/YJ-P03-S3-offline-playable-preview.md)，要求把 20 修订和已有状态语义做成能实际点击操作的离线前端，同时不把测试 PNG 标成剧情图，不将 YJ-02 工具真图映射到未获许可的新地点。**S3 业务代码、可打开的页面、文件/HTTP/Chrome/手机验证均 NOT_RUN。** 只有实际文件、真实交互与无网回执才能把 S3 升为 PASS；L4 UNKNOWN_STOP、I2 LIVE_BLOCKED_COST_BOUND、Issue #1 EACCES 不变。

## 2026-11-22 S2 隔离回放验收

**YJ-P03-S2 · P03_S2_OFFLINE_PASS。** 100 条预锁定合成案例中，44 条可入画，12 条需复核，10 条冲突，34 条条件不足。危险放行和不必要阻断均为 0。20 个连续修订经过三个地点，模拟生成与编辑各一次，实际费用 USD 0。 [运行报告与复跑](reports/YJ-P03-S2-scene-consistency-slice-report.md)

[逐例判定](reports/evidence/YJ-P03-S2/measurement.json) · [逐回合图片与账本](reports/evidence/YJ-P03-S2/story-slice.json) · [兼容回归](reports/evidence/YJ-P03-S2/regression.json)

## 历史准备阶段 · GitHub 核对 S1 并准备 S2（非本机测试）

远端核实 `codex/yj-p03-s1-generic-scene-evidence@6ed8d2b220c0e138bb4c7be88ac897e5a9aca81c`，只读 S1 原报告、[测量](reports/evidence/YJ-P03-S1/measurement.json)、[字段证据](reports/evidence/YJ-P03-S1/fields.json)、[回归](reports/evidence/YJ-P03-S1/regressions.json)及规则/目录源码。原合成语料 SHA `6a6e15a44cb8d6385e38d0e582b8814233fc7b15607f7e6940950b4034ffe249`，六个地点，开发 70 与预留 32，共 36 正确采纳、66 正确弃判、无错误采纳或不必要弃判；预锁定 JSONL 与锁定提交中的 Git blob 相同。新规则为 `scene-evidence/2 replayOnly`；生成了三个 I1 内存请求但传输 0，PG/Chrome 未测。**本轮只是连接器读取，未在本机重复执行**。

另从原锁定样本确认 `P30` 夜间/日光、`P50` 正午/月光同时被自编标签允许，显示逐字段可见不自动保证画面组合有解释。为免修改原 S1 测量，已创建[独立 S2 任务书](task-briefs/YJ-P03-S2-scene-consistency-slice.md)，计划先锁定 80+ 新评估样本，再做 `visual-consistency/1` 限定的入画资格和 15+ 修订全内存图片流程；可解释的特殊世界观现象可通过**已揭示证据**核验，而非一概判错。本次 S2 新实现/新测试 NOT_RUN，真正图片、收费和宿主 PG/Chrome 继续 NOT_RUN / ENV_BLOCKED。

## 2026-11-22 S1 场景证据离线验收

**YJ-P03-S1 · P03_S1_OFFLINE_PASS。** 六个登记地点、102 条预先标注回放，正确采纳 36 条、正确留空 66 条，错误采纳与不必要弃判均为 0。三个新地点已构造离线首图请求。 [运行报告、回执与复跑](reports/YJ-P03-S1-generalized-scene-evidence-report.md)

## 归档 · I2 验收源证据核对与 P03-S1 离线任务书准备

已从 GitHub 核对 I2 完成远端 SHA `146f782aab1dd90dc7118a53fb14e88faafed4cf`，读取 [I2 原报告](reports/YJ-P02-I2-image-money-gate-report.md)、[模拟 USD 预算及审计](reports/evidence/YJ-P02-I2/money.json)、[未来费用/授权清单](reports/YJ-P02-I2-approval-checklist.md) 和 `packages/image-tasks/index.mjs`、`packages/openai-image/{money.mjs,money-schema.sql}`。实际 I2 记录：40 个独立场景、跨进程/强退防重及兼容 148/148；SQLite FULL 同事务预算提交；生成/编辑两个 mock grant 分离；真实 API 0 次。**没有可证明的真实图片最坏费用上界，生产 PG/Chrome NOT_RUN，因此不能判为真钱已放行。** 这次仅阅读原回执，未在本机重跑。

源码 `packages/first-play/scene-evidence.mjs` 的 /1 首回合只覆盖三个登记合成地点和严格句式，且一条自然同义叙事曾被弃判。已在独立分支上传 [YJ-P03-S1 泛化可信场景审计任务书](task-briefs/YJ-P03-S1-generalized-scene-evidence.md)，此时新 parser/语料/测试均 NOT_RUN，拟至少 90 条固定合成标注，负例错采必须为 0；保持 v2 replayOnly，不更改原默认 /2 和旧项目。真实 OpenAI 本轮模型/文字/图片请求 0、新增费用 0，原生 PG/Chrome 因 Issue #1 独立标 ENV_BLOCKED。

## 2026-11-22 I2 离线验收

**YJ-P02-I2 · I2_GATE_OFFLINE_PASS。** 生成与参考编辑分别批准并从同一美元总额预留。40 个定向场景、跨进程竞争与崩溃恢复、148 项兼容回归通过。真实付款为 LIVE_BLOCKED_COST_BOUND。 [运行报告与回执](reports/YJ-P02-I2-image-money-gate-report.md)

## I1 GitHub 完成证据核对与 I2 任务准备（历史）

只读核对远端 `codex/yj-p02-i1-image-adapter-offline@31af7814f5805046ca5dc9a89d25cf685821ae3a`、[I1 运行报告](reports/YJ-P02-I1-image-adapter-offline-report.md)、[协议与图片任务 60/60+7/7 脱敏回执](reports/evidence/YJ-P02-I1/verified.json)、[回归与首次失败记录](reports/evidence/YJ-P02-I1/regression.json)，及 Provider 协议/场景提示/PNG、ImageTasks 代码。I1 只在内存假传输和 SQLite 测试替身里得到 IMAGE_ADAPTER_OFFLINE_PASS：模型访问、供应商出图/参考编辑费用与原生 PG/Chrome NOT_RUN。图片和文字真实调用 0、费用 0（仅针对 I1 执行记录）。

从 I1 完成提交独立创建[完整 I2 钱额门禁任务书](task-briefs/YJ-P02-I2-image-money-gate.md)，明确合成 P01 预算非美元、ImageTasks 与 Provider 发送前校验时序可能造成 sentAt 语义误导，以及在没有官方可强制 worst-case 成本证据时保持 LIVE_BLOCKED。**本轮只准备 GitHub 任务，不在本机执行 I2 代码/PG/Chrome，不发生任何新模型 GET、图片或文字调用。** L4 UNKNOWN_STOP 与 Issue #1 ENV_BLOCKED 均保持。

## I1 图片供应商离线交付

**YJ-P02-I1 · IMAGE_ADAPTER_OFFLINE_PASS。** Images 首图与参考编辑已完成离线适配。协议、权限与响应检查 60/60，ImageTasks 与进程恢复 7/7。输出进入待审，真实发送关闭。本机原生 PG/Chrome 验收由 [Issue #1](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/issues/1) 跟踪。[报告与复跑](reports/YJ-P02-I1-image-adapter-offline-report.md)

## 归档 · YJ-P02-I1 图片离线适配与 YJ-ENV-01 Dot 环境任务准备

GitHub 只读核对 L5B 完成 SHA `6d9fa510cb6daa75e50eb9a4ebd4a277a8a70ec5` 的 TCP LISTEN PASS、同进程 CONNECT EACCES，以及 [L5B 原回执](reports/evidence/YJ-P02-L5B/loopback.json) 中的 7/23/11/22 项待测状态。源代码中 YJ-05 `ImageTasks` 已提供 PG task、attempt、参考图/资产、unknown 与待审机制；YJ-02 的 3 张真图属于 Codex image_gen 工具实验，**不是供应商 Images API 已接通**。根据 2026-11-22 官方 Images 文档，generations 与 edits 是分别的 API，候选 `gpt-image-2.6-sunburst`，实际项目权限、计费与真实输出 NOT_RUN。

本轮并行创建独立 [Codex I1 任务书](task-briefs/YJ-P02-I1-openai-image-offline.md)及 [Dot ENV-01 任务书](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/blob/7d2badc6284174053ed3012766a79edd1346124f/docs/task-briefs/YJ-ENV-01-dot-loopback.md)，尚未提交新 adapter 源码或完成任何新测试；不因 Dot 环境挂起而停止图片协议的纯离线开发。两项真实 OpenAI 模型查询、文字与图片调用为 0，新增 USD 0，旧许可/main 均不变。

## L5B 本机回环实测

**YJ-P02-L5B · ENV_BLOCKED。** 当前 Windows 环境允许 Node 监听本机随机端口，连接同一端口时返回 `connect EACCES`。HTTP、原生 Chrome、临时 PG、L4R 与 YJ-13 本轮未运行；L5 维持 PARTIAL。[实测与脱敏回执](reports/YJ-P02-L5B-loopback-closeout-report.md)

## 归档 · 只读核对 L5 PARTIAL 并准备 L5B（未在本机重测）

GitHub 远端 L5 完成提交 `94c29a1b68bb7f56626f530d3c0b1e132f15f38a`，根据[原报告](reports/YJ-P02-L5-one-shot-recovery-report.md)与[原回归](reports/evidence/YJ-P02-L5/regression.json)：独立防重与崩溃保留、内存 HTTP 12/12、Chrome 全拦截页面 7/7、公共契约 10/10、L3 30/30、P01 7/7、L1/L4 各 15/15。原生 loopback Chrome 0/7（首次导航 ERR_NETWORK_ACCESS_DENIED），L4R 0/23、YJ-13 0/22（PG/HTTP EACCES），真实九霄 completed-history 修订与正文 SHA NOT_RUN。0/n 在此是未执行数量，不能当成真实断言全失败，也不能视为已通过。L5 原代码只暴露 mock-only rehearse/status，LIVE_DISABLED。

已从 L5 完成提交单独建立[完整 L5B 本地回环环境验收任务书](task-briefs/YJ-P02-L5B-loopback-closeout.md)。本轮仅写 GitHub 文档，不在 Windows 本机补跑、新增模型查询或付费发送。若受限工具拒绝网络权限，需停止 ENV_BLOCKED，不得用管理员命令、不同 shell、隧道或外部机器来绕过审批。原 L1/L4/L5许可和 main 均不变。

## L5 离线交付与剩余验收

**YJ-P02-L5 · PARTIAL。** 独立零预算账本、崩溃防重、12 项内存处理测试和 7 项真实 Chrome 页面测试已通过。Windows 沙箱阻止本机 TCP，原角色卡／PostgreSQL、L4R 与 YJ-13 整链路尚待验收。真实服务调用 0，L4 继续 UNKNOWN_STOP。[报告、回执与复跑](reports/YJ-P02-L5-one-shot-recovery-report.md)

## 归档 · GitHub 核对 L4R 与 L5 零网络任务准备（本轮）

只读核对 `codex/yj-p02-l4r-trigger-forensics@d05c2355c32e0637aff4e2ce75a165ac7ac6769c`、[运行报告](reports/YJ-P02-L4R-trigger-forensics-report.md)、[historical-review](reports/evidence/YJ-P02-L4R/historical-review.json)、[Chrome/HTTP 测试](reports/evidence/YJ-P02-L4R/browser.json)、[断点防重](reports/evidence/YJ-P02-L4R/crash.json)，以及 `key-entry/server.mjs`、`entry.js`、`stages.mjs` 与停用的 `l4/launch.mjs`。L4R 原环境无法证明旧 L4 真正送达与否，其账单/场景为 UNKNOWN；23 定向测试及模拟防重的结果取自原执行记录，YJ-13 第一次 15/22（测试隔离误拦）随后 22/22。**本轮只在 GitHub 远端核对，并未独立执行 Windows 本地测试**。

已创建独立[完整 L5 任务书](task-briefs/YJ-P02-L5-one-shot-recovery.md)与分支，L5 业务实现/禁网新测试 NOT_RUN，真实 API 文字/图片/模型查询新增 0 次。需要新一次明确的美元预算和请求范围授权才能在未来打开 L5 的真实发送；绝不恢复旧 L4 批准。

## L4R 本机取证与离线验收

**YJ-P02-L4R 已完成离线复现与修复。** 本机未找回原进程、真实账本或收据，原 L4 继续 UNKNOWN_STOP。旧页面在两条不同失败路径上给出相同提示；新页面区分服务端受理、发送前拒绝和送达未知。[取证报告与复跑](reports/YJ-P02-L4R-trigger-forensics-report.md)

## 归档 · YJ-P02-L4R 新任务准备时的源证据核对（非本机执行）

只读核对 L4 远端 HEAD `75270ad14746c77c50e1ebbd2fc012e5df0a0f58`、[点击后原记录](reports/evidence/YJ-P02-L4/post-trigger-review.json)、L4 运行报告和 `packages/luna-text/l4/pilot.mjs`、`packages/luna-text/key-entry/{server.mjs,entry.js}`、`journey.mjs` 与 `ledger.mjs`。确切记录为：用户报告已点最终执行、前端“会话已结束”、事后规范目录与账本/回执均未找到，真实 API 送达、费用和场景 UNKNOWN，核查补发 0。源码表明正常执行在真模型网络传输前应先创建目录/receipt 并写单次账本，因而**同一进程和 home 的缺失资料对未发送是强线索**，但目前尚未独立核对原 OS 用户与运行时路径，不能改判“真实 API 0”或成功。

已在独立[完整 L4R 任务书](task-briefs/YJ-P02-L4R-trigger-forensics.md)列出原进程只读取证、伪造 Key 离线 Chrome/HTTP 重现和安全阶段日志/页面修复。**本轮 L4R 代码、实际 Windows 文件检查与任何新测试 NOT_RUN，真实 OpenAI 新调用 0**。原许可不得重新启用或扣费重试。

## L4 最终点击后的只读核查

**YJ-P02-L4 · UNKNOWN_STOP。** 本人报告已点击。原页面已结束，本机未找到真实回执与专用账本。实际用量、费用及最终画面状态未知，本次核查补发 0 次。[核查结论与历史离线验收](reports/YJ-P02-L4-luna-scene-pilot-report.md)

## 归档 · 本轮 GitHub 记录 L4 新批准（只改任务文档，未实发）

道主对 L4 单次真实 Luna 文字、开发自编合成酒馆素材、USD $0.10 总预算上限明确答复“批准”。已在 L4 独立分支更新任务书、决策 D021 与交接。**本轮实际 OpenAI 文本/图片调用为 0，业务实现与新测试均 NOT_RUN**；须执行者通过零网络门禁及用户受保护界面本人明确点击后才可实发，旧 L1 许可/账本不变。

## 归档 · GitHub 核查 L3 完成证据、L4 任务书准备

核对远端 `codex/yj-p02-l3-scene-evidence-contract@7c5c68dbc27d20317c2668d19eb222f2a5010041`、[L3 报告](reports/YJ-P02-L3-scene-evidence-report.md)、[Browser JSON](reports/evidence/YJ-P02-L3/browser.json)、[Regression JSON](reports/evidence/YJ-P02-L3/regression.json)、`scene-evidence.mjs` 和提示模板。原九霄角色卡保存 32 个合成回合、三个不同场景可 ready、23 个缺少证据的首回合 not-ready，酒馆 V1 3→V2 5、离开隐藏后确认复访同 V2。契约 10/10，合并提取测试 30/30，P01 7/7、L1 15/15；YJ-13 首轮 21/22（预设标签超时），随后两次 22/22，原因仍待核查。以上均来自 L3 的原执行证据；**本轮没有在用户本机重新执行测试**。该规则仅覆盖有限地点与锚定句式，真实自然语言成功率 NOT_RUN。

在 L3 完成 SHA 上创建独立[完整 L4 任务书](task-briefs/YJ-P02-L4-luna-scene-pilot.md)，本轮只是 GitHub 文档准备。L4 适配代码、禁网测试与真实文字推理均 NOT_RUN；新授权尚未取得，新增真实 API 请求 0、费用 0。L1 单笔授权已 ACKNOWLEDGED，不能复用或重置。

## YJ-P02-L3 本机离线交付

场景证据旁路和候选叙事模板已在独立工作区实现。Chrome 原角色卡通过后端保存了 32 个合成回合，三处地点可区分，23 个不合格首回合全部留空。第二个空投影库重建六个连续修订，结果和审计逐条一致。L1 实文与原账本本轮未访问。查看[报告、测试结果与回退](reports/YJ-P02-L3-scene-evidence-report.md)和[浏览器回执](reports/evidence/YJ-P02-L3/browser.json)。

## 归档 · L2 证据核对与 L3 开工准备

从 GitHub 只读核对 `codex/yj-p02-l2-real-text-extraction@282a76824cfbde7b032a8c4e79dc0c681755ce50`、[L2 原件分析报告](reports/YJ-P02-L2-live-text-extraction-report.md)、[脱敏实文回放](reports/evidence/YJ-P02-L2/replay.json)、[回归](reports/evidence/YJ-P02-L2/regression.json)与 `packages/first-play/initial-survey.mjs`。原 L1 修订 1 的 SHA 精确匹配；/2 首句整句不匹配即弃判，/3 仅补三类局部观察；地点/视角/非排他人物名单仍未确认，因此两版 `not-ready` 合理。旧样本 65/65 输出兼容，完整基线据原记录为两次 22/22，P01 7/7、L1 15/15，**本轮未独立在用户 Windows/PG/Chrome 环境重跑**。

新建[完整 L3 任务书](task-briefs/YJ-P02-L3-scene-evidence-contract.md)与隔离分支，L3 业务实现、图片任务模拟、完整回归以及新供应商请求均 NOT_RUN。下一执行者应核对严格的初始场景字段证据与正反例，在原会话保存合成正文后离线核查；不修改已用尽的 L1 账本，不把局部事实强行转 ready。

## YJ-P02-L2 当次验证

原 SHA 匹配，`/2` 与留存审计逐项一致；`/3` 记录局部事实，无可用画面。原目录与许可文件指纹一致。契约、既有 65 条语料、防重与浏览器回归见[报告](reports/YJ-P02-L2-live-text-extraction-report.md)。

## 归档 · L2 开工准备

已从 GitHub 核对 L1 完成分支 `7e714c01497b83b1de42069a47862a7d51c9f863`、[真实脱敏回执](reports/evidence/YJ-P02-L1/live-result.json)、运行报告、`packages/first-play/continuity.mjs` 和开发标注对照。真实 Luna 1 次、HTTP 200、L1 `ACKNOWLEDGED`、九霄 completed-history 修订 1、映界读回 SHA 相符但 `not-ready`，图片任务 0。原正文并未公开在 GitHub 回执中，**本轮尚未读取本地真实正文，故不能断言根因或证明 `/2` 有 bug**。

已建立独立[离线 L2 任务书](task-briefs/YJ-P02-L2-live-text-extraction.md)和分支，尚无 L2 新测试/代码。执行者须只读检索匹配 SHA 的原 L1 合成 PG 记录、按原版本审计，事实不足时承认正确 abstain，事实充分时另做版本化修正与负向回归；找不到原文报告 SOURCE_UNAVAILABLE。L2 新增 API 调用 0，旧 L1 授权不可重置。

## YJ-P02-L1 真实执行

本机账本与回执一致，真实文字请求 1 次，HTTP 200。输入 92、输出 39 tokens，原会话与映界核对同一正文摘要，提取 not-ready，图片调用 0 次。[真实回执](reports/evidence/YJ-P02-L1/live-result.json)

## YJ-P02-L1 离线执行记录

契约 10/10，15 个禁网 fake 场景通过，两个进程仅一次取得发送权。Chrome 经原会话保存修订 1，PG 与映界事件正文摘要一致，提取 ready，图片任务和 attempt 均为 0。真实项目凭据或权限尚未就绪，文字真实调用 0 次。[脱敏回执与命令](reports/YJ-P02-L1-luna-text-smoke-report.md)

## 归档 · L1 任务书准备

已读 GitHub 的原 P02 适配任务书与 P01 报告，核对现有 P02 接续分支 `7f0d9d454886c6021a876cd3a8c9bcfda99404e9`。官方文档列明 `gpt-6-luna` 支持 Responses API、Standard 短上下文文字价格为输入 $0.10/百万 tokens、输出 $0.50/百万 tokens；当前试点拟限制输入≤8000、输出≤1200，单笔估计成本约 $0.0014（非供应商账单保证）。官方模型、响应数据留存和输出上限资料见任务书。道主已同意本次最多一笔 Luna 文字请求、USD $0.10 总预算，资料仅限开发自编合成酒馆。

本轮**只创建 [YJ-P02-L1 完整任务书](task-briefs/YJ-P02-L1-luna-text-smoke.md)与接续分支**；当前并未配置或读取 Key，也未独立执行任何 Luna 请求、PG/HTTP/Chrome 实验或费用门禁测试。真实 API 调用：0，业务实现 NOT_RUN。先离线验收，未配置密钥/无法确认硬门禁则保持 LIVE_BLOCKED。图片生成/参考编辑并未获得本次授权。

## YJ-P01 交付证据复核与 YJ-P02 OpenAI 适配任务准备（本轮）

只读核对 `codex/yj-p01-real-service-readiness@2caab0d92059d77097af5a4e6859f56e51516c99`、[P01 运行报告](reports/YJ-P01-real-service-readiness-report.md)、[禁网 7/7](reports/evidence/YJ-P01/offline-final.json)、[原角色卡 3 轮 fake 回执](reports/evidence/YJ-P01/local-card-final.json)及[回归 21/22→22/22](reports/evidence/YJ-P01/yj13-regression.json)。这些是源执行证据，本轮未在 Windows / PG / Chrome 实地重跑；P01 首轮预设标签超时根因仍未确定。

已通过官方 OpenAI 开发者文档确认文字 API、图片生成 `v1/images/generations` 与图片编辑 `v1/images/edits` 可作为候选接口；型号 `gpt-6.2-sol`、`gpt-image-2.6-sunburst` 仅是待用户/项目访问与预算核实的候选，不代表项目模型权限已经开通。用户选择使用自己的 OpenAI API 账户，真实调用的费用/素材外发范围仍未获批准。

本轮从 P01 成果创建 [YJ-P02 完整任务书](task-briefs/YJ-P02-openai-adapter.md)及独立分支；P02 业务实现、禁网测试、付费调用、原件外发与真实数据审核均 NOT_RUN。严禁把本次文档创建写成 OpenAI live 接入完成。

## YJ-P01 当次验证

**YJ-P01 OFFLINE_PASS，真实试点 LIVE_BLOCKED。** 原角色卡在合成数据上完成生成、参考编辑和保守留空；受信授权、预留上限、信息过滤与 unknown 重开防重已通过离线检查。 Node 禁网子进程 7/7，丢失确认后第二个进程零重发；回环 PG、Cookie HTTP 与真实 Chrome 检查三条 completed-history，fake 文字 3 次、图片 2 次。真实 API、供应商计费和独立图审 NOT_RUN。[分类证据与回归记录](reports/YJ-P01-real-service-readiness-report.md)

## 归档 · YJ-13 完成证据核对与 P01 任务准备

经 GitHub 核对 `codex/yj-13-local-demo-closeout@2b54c28e8e587e05311b957c5437024c6ecb4271`，读取[工程报告](reports/YJ-13-local-demo-closeout-report.md)、[最终回归1](reports/evidence/YJ-13/release-1.json)、[最终回归2](reports/evidence/YJ-13/release-2.json)、[限流回执](reports/evidence/YJ-13/limit-fixed.json)、[试玩与恢复记录](reports/evidence/YJ-13/)和实际启动脚本。源记录分别为 22/22、22/22，合成剧情 35+2 轮，图片任务 10、mock 发送 4，真实供应商调用 0。历史 YJ-12 22/22、18/22 仍保留；新集群限流可复现但原四次 429 的瞬时计数未能倒推。

**本轮只是只读源码/证据核查及文档准备，没有独立重跑本机命令。** [YJ-P01 接入准备任务书](task-briefs/YJ-P01-real-service-readiness.md)与独立分支已创建，P01 实际代码、PG/HTTP/Chrome 测试、真实文字或图片 API 均 NOT_RUN。任何真实端点、凭据、预算和参考图外发范围须用户另行明确授权。

## YJ-13 当前交付

**YJ-13 LOCAL_DEMO_PASS。** 完整隔离回归连续 22/22、22/22；原角色卡 35 轮、第二会话 2 轮，已实测启停、回退和 14 表配对恢复。 [启动与回退](local-demo.md) · [回执索引和未验证条件](reports/YJ-13-local-demo-closeout-report.md)

## YJ-13 开工前的历史复核

只读核对 `codex/yj-12-recovery-terminal@022d20a0a792ff52b9acfb9fa471c991b5e63755`、[运行报告](reports/YJ-12-recovery-terminal-report.md)和[每次回归的原始记录](reports/evidence/YJ-12/regression.json)。原执行者记录契约 10/10、原 PNG 3/3、YJ-11 基线 20/20。YJ-12 定向测试与停写 PostgreSQL 14 表+图片文件隔离恢复通过；综合一次 22/22，随后的同代码一次 18/22，四组浏览器用例因 `/api/auth/code` HTTP 429 未继续验证。**本轮没有独立重跑这些检查；429 的具体配额来源未证实，不能写稳定全绿。**

九霄固定上游认证服务具备 per-IP、per-email 和全局验证码发送限流，已读取相关源码。此次新增[完整 YJ-13 任务书](task-briefs/YJ-13-local-demo-closeout.md)和独立分支；YJ-13 实际代码、连续原页面试玩、重复回归、真机和真实图片/文字模型均 NOT_RUN。首要关口为验证/隔离合成测试限流，不破坏生产认证安全逻辑。

## YJ-12 当次运行

已在普通角色卡页验证断网反馈、撤权后的回执核对、未知请求防重，以及停写后的 PostgreSQL 和私有原件恢复。YJ-13 可从本地模拟连续试玩接续。[运行报告、命令与回退](reports/YJ-12-recovery-terminal-report.md) [脱敏回执](reports/evidence/YJ-12/run.json) · [各轮通过与失败](reports/evidence/YJ-12/regression.json)

## 归档 · YJ-11 已有证据核对与 YJ-12 开工准备

通过 GitHub 核对 `codex/yj-11-image-history-corrections@4ea1f354181216a7fcfc7833a898f9e02f2630bf`，阅读[工程报告](reports/YJ-11-image-history-corrections-report.md)、[回归](reports/evidence/YJ-11/regression.json)和反馈/鉴权/历史/原件核心源码。YJ-11 原报告记录契约 10/10、原 PNG 三张及两条参考链通过、综合回归三次 20/20；真实模型调用 0。本轮未重新跑 Windows、PostgreSQL、HTTP、Chrome 测试，因此不将其写为新执行结果。

本轮只新建 [YJ-12 完整任务书](task-briefs/YJ-12-recovery-terminal.md)及独立接续分支，并核对源代码中的反馈丢回执边界；YJ-12 新代码、故障注入、PG+私有原件恢复、真实手机和真实模型 API 均 NOT_RUN。任务书要求分别提交实际运行与阻塞结果，不允许用旧报告冒充新验收。

## YJ-11 本地验收

普通角色卡页保存 11 轮合成剧情，历史分页 8＋3。验收覆盖真实 Cookie、PG 事务、跨进程审阅竞争、故障回滚、同摘要资产隔离、未知回执和迟到。浏览器及原件均在本机运行，图片发送使用 mock。[脱敏回执](reports/evidence/YJ-11/run.json) · [回归与复跑说明](reports/YJ-11-image-history-corrections-report.md)

## YJ-10 提交证据复核与 YJ-11 准备（归档）

已只读核对 `codex/yj-10-trigger-consistency@95cb7a9145f914c2b72196730891a46e215ed5af`，读取[实现报告](reports/YJ-10-trigger-consistency-report.md)、[14 轮回执](reports/evidence/YJ-10/run.json)、[回归记录](reports/evidence/YJ-10/regression.json)与现有 PG/选择/审阅代码。原报告记录契约 10/10、原 PNG 3/3、综合两次 19/19；错三人图用于五人目标时审阅拒绝，相关资产没有成为当前图或参考图。09 的历史并行超时在 10 的七次并行运行中未复现，但根因未查清。**这都是源报告证据，本轮未在原运行环境复跑。**

已建立 [YJ-11 完整任务书](task-briefs/YJ-11-image-history-corrections.md)及独立接续分支，明确图片历史/纠错账本、授权下载与新请求身份。此次只提交文档与接续索引，YJ-11 实际代码、PG/HTTP/Chrome 测试均 NOT_RUN。真实文本模型、独立图片供应商、用户正式素材及生产发布仍 NOT_RUN。

## YJ-10 本地验证

YJ-10 本地实现与验证已完成。原普通角色卡 14 轮共 4 次模拟发送，错图被拒后连续两轮交谈均未重发。最终两次综合回归各 19/19，真实模型调用 0。契约 10/10，原件 3/3。在包含旧 08 编辑失败场景的七次并行运行中未复现历史超时，原等待阈值为 12 秒，根因仍未证实。[各次命令与退出结果](reports/evidence/YJ-10/regression.json) · [场景、发送和拒绝依据](reports/YJ-10-trigger-consistency-report.md)

## YJ-09 提交证据复核与 YJ-10 任务书准备（本轮）

只读核对 `codex/yj-09-revisit-continuity@cabd3f1b7229f10c4470c5b847a187143b291026`，读取[报告](reports/YJ-09-revisit-continuity-report.md)、[65 段对照](reports/evidence/YJ-09/corpus.json)、[25 轮回执](reports/evidence/YJ-09/journey.json)、[完整回归记录](reports/evidence/YJ-09/regression.json)及核心源码。原执行者的结果为契约 10/10、最终回归连续两次 14/14；同批合成语料 /2 为 39 正确采纳、0 错误采纳、26 放弃判断。原回归一次并行等待超时具体根因未证实。本轮未重新运行这些测试或模型调用。

已创建 [YJ-10 完整任务书](task-briefs/YJ-10-trigger-consistency.md)，只记录准备完成，**YJ-10 实际代码、PG/HTTP/Chrome 新测试均 NOT_RUN**。没有真实图片 API、文字模型、正式语料独立人工审核、生产部署、真机的本轮新验证。

## YJ-09 本机运行

契约 10/10，三张原图及两级参考链通过，综合回归 14/14。原角色卡已保存的 25 段合成正文经两版独立重建，注入失败后从修订 8 并发续读，重放无图片任务。YJ-08 脚本一次并发等待超时的记录和后续复查一并保留。[运行报告](reports/YJ-09-revisit-continuity-report.md) · [逐轮回执](reports/evidence/YJ-09/journey.json)

## YJ-08 成果读取与 YJ-09 开工准备（历史，只读+文档）

2026-11-20 核对远端 `codex/yj-08-first-play-integration@00c42157e4066565eb9d5d5a140b78188ebe0b81`；读取原报告、13 轮 JSON 回执、`zh-visible-clause/1` 规则实现和提取对照。原执行报告记录契约 10/10、综合 12/12、合成规则 24/24、额外散文 4 段一致/3 段保守放弃；这些是**提交证据，不是本轮独立实机复跑**。真实文字/图片服务调用均为 0。详见 [YJ-08 原运行报告](reports/YJ-08-first-play-integration-report.md)。

本轮仅创建 [YJ-09 任务书](task-briefs/YJ-09-revisit-continuity.md) 与接续分支、更新索引。YJ-09 实际代码、测试、数据库联调均 NOT_RUN。提取器新版本应单独重放并记录样例来源，未取得独立人工盲评不得宣称真实玩家准确率。真实图像后端、生产挂载、手机真机仍 BLOCKED / NOT_RUN。

## YJ-04 场景状态与恢复

完整契约 10/10，通过 Node、回环 HTTP 及真实 PostgreSQL 的状态检查 3/3。真实普通历史写入一条修订；独立合成样例验证 102 行分页、事务中断、两个子进程竞争、地点别名与五人复访。命令、证据边界、未运行项见[工程报告](reports/YJ-04-scene-state-report.md)和[脱敏回执](reports/evidence/YJ-04-local-run.json)。

## YJ-03 独立复核、定向修补与 YJ-04 任务书

2026-11-20，复核原提交 `7d68284e95754f06e853123ac3c719788266ae0a`，14 份本地源码/元数据与远端 Git blob 一致，并核对九霄固定提交的鉴权、历史查询与保存代码。实际复现编辑入口同版本不同事实、UUID 大小写拆分身份两项缺口，在独立接续分支修补至包 0.1.1（交换格式仍 0.1）。修补提交 [e5d6cf2](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/e5d6cf2e73dc5131209f9793677e3eebf24a7c73)。

本次 Linux 环境首次离线安装因缓存缺失返回 ENOTCACHED，随后正常按原锁文件安装成功；修补前后 TypeScript 编译通过。新增 2 组回归及原来源映射 1 组实际通过。没有取得原 PNG 字节，完整原有 8 组与更新后的全部 10 组本次 NOT_RUN，不借用原执行报告冒称本轮全量通过。接手 04 时在完整工作副本补跑，不重新生图。详见[复核报告](reports/YJ-03-evidence-review.md)和[结构化记录](reports/evidence/YJ-03-review.json)。

[YJ-04 任务书](task-briefs/YJ-04-scene-state.md)已准备；场景状态业务实现、实际数据库/历史接入和图片供应商验证本轮均 NOT_RUN。02 后端准备继续独立并行；本轮不改原 02/03 成果分支或九霄上游。

## YJ-03 离线工程检查（原执行报告）

实现提交 `5463c96eae5996a69bcc61b5887c6c3d50f8b3e9`。离线冻结安装、TypeScript 编译、8 组 C01–C12 正反例、原图摘要与编辑/复用链检查均退出 0。后端供应商、数据库并发、生产鉴权及真实会话驱动生图仍未运行。详见[实际检查命令和结果](reports/YJ-03-shared-contracts-report.md)。

## YJ-02 提交证据复核与 YJ-03 准备（历史）

2026-11-20，独立读取 `codex/yj-02-image-capability`，HEAD 为 `13ac86a0c4a130780123cb5ed1768db6c5b43603`。递归 tree 未截断，共 30 个文件。读取报告、调用记录、fixture、accepted 索引、离线检查与 probe.py，并在固定提交的 GitHub 原图展示页逐张检查 I0/I1/I2，人物数量为 3→5→5，主要空间与新增人物延续。

本次核对记录之间的摘要链与脚本逻辑，没有重新生图、没有重跑原环境或 probe.py，也没有独立重算三张 PNG 的 SHA-256。支持工具级样例评估完成；独立后端图片 API 仍 BLOCKED / NOT_RUN。见[YJ-02 证据复核](reports/YJ-02-evidence-review.md)。

[YJ-03 完整任务书](task-briefs/YJ-03-shared-contracts.md)已准备，要求实现通用契约、样例与离线检查；当前尚未执行契约代码或测试。后端接口条件不阻塞该任务通用部分，也不能因此被视为验证通过。

### 本轮文档检查

- 固定成果中的 27 份文本文件已拉取或复用，并逐份以 Git blob SHA-1 对照远端确认一致。
- 在其上新增 2 份文档、更新 8 份活动文档；另外 19 份文本保持原内容。3 张 PNG 由远端基线树保留，不以截图或替代图片覆盖。
- 本地 29 份文本均可按 UTF-8 读取；文档相对链接按本地文件与远端基线清单核对，无断链；代码围栏闭合。
- 任务书与复核文档经过独立只读审阅；修正“无任务查询即不可自动恢复”的过宽表述，保留未来已验证回调等其他核对方式。
- 本轮检查仅针对文档和证据解释，不是 YJ-03 契约测试、应用构建或真实生图复跑。

## YJ-02 · 工具级真实生图与复用

同一合成酒馆实际执行初图、单参考增人、以五人图为参考改灯光，三张原图逐张审阅通过。无变化交谈与复访在离线进程中校验了已接受图片摘要。真实请求 3 次，返回原图 3 张，图像不合格 0 张。独立供应商 API、真实剧情联调和用户体验验收为 NOT_RUN。错误分类仅离线演练。[运行与能力报告](reports/YJ-02-image-capability-report.md) · [逐次记录](reports/evidence/YJ-02-image-runs.json)

## YJ-01 · 当次运行

2026-11-19，九霄 `cd25360c7929e10f8b2b0fad342fedd943d4f323`。本地 Node、实际浏览器和 PostgreSQL、模拟文字供应商。建局、行动、整页刷新、同会话继续、再刷新及两条已完成正文对账均为 PASS。原生权威回合和 Worker 仅静态核查。真实文字模型、参考图生成、真机和用户试玩均为 NOT_RUN。[运行报告](reports/YJ-01-runtime-baseline-report.md) · [回执](reports/evidence/YJ-01-local-run.json)

## YJ-01提交证据复核与YJ-02准备

2026-11-19，独立读取YJ-01任务分支HEAD、报告、JSON回执、复跑脚本与固定上游用例。证据支持本地合成文字基线完成；未独立重跑Windows环境。见[复核记录](reports/YJ-01-evidence-review.md)。当时 YJ-02 任务书已准备，真实图片实验仍为 NOT_RUN；后续工具级结果见本页上方 YJ-02 记录。

## 规划文档检查

- 已整理原36项需求，保留确认等级与来源。
- 已检查15项任务的前置依赖，无循环依赖。
- 已区分独立仓库与独立产品、独立部署。
- 已保留第2–5项后置事项、正式验收细则和Q055/Q056编号歧义。
- 本地15份文件可按UTF-8读取；36项需求编号与15项任务编号已核对。
- 文档相对链接检查通过，没有断链；任务依赖检查通过，没有循环。

## 仓库创建检查

- 仓库：[quakhiak34568-lang/Nine-cloud-Yingjie](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie)。
- GitHub元数据核实：私有仓库，所有者为quakhiak34568-lang，默认分支为main。
- GitHub初始提交：`61ad0a685748a1a510d610cdb231e1e286c632ef`。

## 规划文件上传核验

2026-11-19，已完成以下实际检查：

| 检查对象 | 执行方式 | 结果 |
| --- | --- | --- |
| 初始化提交 | GitHub读取main分支 | PASS：`6ebf0b0a2c2dd4b3309ed3456dde0648519b2699` |
| 完整文件清单 | 递归读取提交对应Git tree | PASS：15份文件，返回未截断，无遗漏或意外新增 |
| 文件内容一致性 | 将本地UTF-8文件的Git blob SHA-1逐个与远端树记录比较 | PASS：15/15一致 |
| README可读取性 | 按固定提交读取README正文 | PASS：仓库信息、文档索引、当前阶段正确 |
| 相对链接与编号 | 本地文档检查 | PASS：无断链，36项需求、15项任务 |

证据提交：[6ebf0b0](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/6ebf0b0a2c2dd4b3309ed3456dde0648519b2699)。其Git tree为`c9e32b692ffc29f2030e37921d38f178f038b815`。本记录由后续文档提交追加，不将该上传核验解释为应用运行或产品验收通过。

## 开工任务书检查：YJ-START-01

2026-11-19，编制完整开工与接续任务书时，先核实main为`8ed270ab4219ed9e8eca93d787364886827d1237`，其15份远端文件与本地逐文件Git blob哈希一致。

- 新增[开工任务书](task-briefs/YJ-START-01-project-kickoff.md)后，本地共16份文件，均可按UTF-8读取。
- 相对文档链接检查通过，无断链。
- 附录中的36项需求与原需求台账逐字一致，确认等级和来源均保留。
- 原15项开发任务编号和前置依赖保持一致；YJ-START-01仅为交接文档编号。
- 完整正文经独立只读复核：未将后置选项冻结，未混淆历史与本次运行，YJ-01完成判定与既有任务书一致。
- 本轮为文档交付，YJ-01仍待开始；未运行应用构建、真实模型调用或生产部署。

## 当前尚未执行或受限的运行检查

- 本仓库映界应用构建与运行：NOT_RUN（共用契约包已编译，已有文档、实验脚本和证据，尚无场景状态等业务应用）。
- 建仓阶段的上游文字流程：当时 NOT_RUN；后续结果见上方 YJ-01。
- Codex 工具级真实生图及参考图修改：YJ-02 已完成本批限定样例，见上方记录。
- 独立后端图片 API、真实会话驱动图片及生产恢复流程：NOT_RUN；后端入口与认证存在缺口。
- 手机和电脑端实际游玩：NOT_RUN。
- 公开发布与生产部署：NOT_RUN。

## YJ-05 + YJ-06 本地联合运行 · 2026-11-20

固定实现 [59cf8756](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/59cf875649c9b676f59c63280bbc54b602d6b5c3)。本次重新编译 0.1.1，共用契约 10/10，通过三张原图和参考链探针。PostgreSQL、原普通角色卡宿主及 Chrome 本次共 6/6 通过，其中 3 组为 YJ-04 回归，2 组为任务恢复和安全边界，1 组为实际页面联合流程。截图为桌面及移动视口。分层证据与覆盖缺口见 [05 报告](reports/YJ-05-image-tasks-report.md)、[06 报告](reports/YJ-06-ui-report.md)、[结构化回执](reports/evidence/YJ-05-06/run.json)。真实供应商和真机 NOT_RUN。

## YJ-07 世界书与获准预设 · 2026-11-20

[da97633de7c83d0b743d8e5766cb2317867a2cea](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/da97633de7c83d0b743d8e5766cb2317867a2cea) 的远端树与本地一致。Windows、固定九霄运行时、PostgreSQL 18.4 及 Chrome 的本次 9 组综合检查全部通过；独立契约测试 10 组通过，原图探针 3 张通过。原 05/06 用例发送 9 次本地 mock，07 预设用例发送 0 次。获准合成世界书经过真实导入、关联和权限路由；原件损坏、授权撤销、会话删除均有实际拒绝回执。私人资料、真实模型、生产与真机 NOT_RUN。[完整报告](reports/YJ-07-worldbook-assets-report.md) · [运行回执](reports/evidence/YJ-07/run.json)

## YJ-08 首段游玩 · 本地自动选择

实现提交 [c6b7981776e2579e0fe241ecd40dbad0095de995](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/c6b7981776e2579e0fe241ecd40dbad0095de995)。以同一玩家行动在九霄普通角色卡页面驱动多段已保存的合成剧情，PG 事件正文摘要、来源 key、规则依据、视觉版本与预设/任务结果完成对账。通过契约 10 组、原图 3 张、综合检查 12 组。08 浏览器用例 6 次模拟发送，真实图片服务 0 次。24 段规则参考均通过，另外 7 段中 4 段语义一致、3 段放弃判断。独立人工盲评、通用自由文本、真实供应商及生产部署待验证。[运行报告](reports/YJ-08-first-play-integration-report.md) · [逐回合证据](reports/evidence/YJ-08/run.json)

## 后续记录格式

每条记录应包括日期、仓库与提交、检查对象、执行方式、实际结果、证据位置及未覆盖部分。不能把历史记录、静态检查和当次真实运行混写为同一项PASS。
