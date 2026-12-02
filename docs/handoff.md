# 映界当前交接

## 2026-12-01 · TRANSCENDENCE R01 候选补丁

本轮从 P05 集成候选 `d7891dc` 建立隔离分支，修复已复现的客户端快照乱序。交接入口：[基线、修复、验证与下一步](reports/TRANSCENDENCE-R01-refresh-order.md)。当前为待集成；`main` 的规划状态不能代表 56 条研发分支的实际成果。下一轮先复核目标分支与上游对应版本，再决定集成，不直接套用下方历史“下一项”或将历史授权范围视为本次新限制。

## 2026-11-26 · P05_VISUAL_ROUTE_REPAIR_PASS

原个人档第 8 回合经备份、恢复和只读核对，有 5 个可选行动；下一步由玩家提交。 [修整报告](reports/YJ-P05-VISUAL-REPAIR-01-report.md)


## 2026-11-25 · 当前执行入口：P05-VISUAL-REPAIR-01

按 [合法行动顺序适配与同档继续](task-briefs/YJ-P05-VISUAL-REPAIR-01.md) 执行，分支 `codex/yj-p05-visual-repair-01`，基线 `2ae4c1f09df86f8fdba27855f3711fe63fb276f5`。道主表示已走过原图文短局，批准继续修整；当前为任务准备 NOT_RUN。

先把图片资格从 catalog.route[r-1]/prior.onRoute 改为三个独立的当前证据条件，保留归属、版本、回执、地点/视野及反证。I03 不依赖领奖；清障→闲谈→领奖可保持“上次所见”并关联原观测。一次无图不永久封死后续，离开/缺证复访不自动套旧图。原生 clear 与旧淤船正文冲突时保留文字、拒用 I01。

个人图文入口解除八回合硬停，前端/宿主/图片多位修订路径同步；旧 visual-reader 先正常停服并做本机一致性备份，再由新宿主恢复同档，核对实际版本。执行者不代道主推进个人档。新策略分版本，旧历史与实际显示不重写，原 demo 继续可回看。

正式 A2/B10/C4 三档总最多 16 accepted；B7 后宿主与 PG 重启，B9/B10 验证继续与复用。开局望气台返回原本受阻，不能误写成成功返回路线。新增实验首答/独审、图片与 API 调用均 0；UI 颗粒度后置，完成交付实际继续入口。


## 原生图文试玩已完成 · P05_VISUAL_PLAYABLE_PASS

个人入口停在第零回合，验收档停在第八回合。图像随仓库交付，宿主与 PostgreSQL 仍由本机独立启动器管理。 [图文实测报告](reports/YJ-P05-VISUAL-LOOP-01-report.md)


## 2026-11-25 · 当前执行入口：P05-VISUAL-LOOP-01

按 [原生图文试玩任务书](task-briefs/YJ-P05-VISUAL-LOOP-01.md) 开工，分支 `codex/yj-p05-visual-loop-01`，工程基线 `39e0acb53b5f08650acc6df0c8dd84b4f7a161d5`。道主已同意先接图文实机，UI 精细对齐后置；此次准备提交为 NOT_RUN，无需重复等待同范围许可。

复用九霄原生正文与真实行动，预制 I01 渡口、I02 清障后、I03 望气台三图。既有订阅官方图像工具最多三个主槽加一次明确失败的定向修正，总尝试最多四次；新剧情/状态/时机首答及独审 0、项目 API 和运行时图片派发 0。原十六份分析仅作制作参考，不能复制成新档模型结果。R3 声音误标由独立制作简报排除，原答不改。

新档真实八回合；R2/R6 视点变化或缺证需收起/标历史，R4 文字领奖不新生图，R8 条件成立才复用本局实际展示过的 I03。R4 后停宿主与 PG，再从 R5 续玩。预置素材跨本轮专用档可用，展示实例须重新绑定当前原生来源，不能借用 demo 归属。交付独立 Play/Review-P05-Visual 入口，保留原 demo/reader，游戏时无需逐轮人工搬图。

任务只扩展有限本地图文体验；旧 API 门禁、研究资格和历史结论不改。素材或环境受阻据实 PARTIAL/BLOCKED，不用占位图冒充。完成本轮后交付实际可玩入口与图片，自动服务化、UI 全面对齐及画风精修后置。


## P05 本地八回合已实测 · P05_PLAYABLE_RELAY_PASS

原生八回合已用浏览器完成，R4 领奖后已恢复同一档。CODEX_RELAY 实收状态与时机各 8 份，3 次建议更新、5 次保留文字。R3 对听觉的误标与原回执序列化摘要的限制另列，独立审核及图片派发为 0。 [试玩入口、证据与限制](reports/YJ-P05-PLAYABLE-LOOP-01-report.md)

## 2026-11-25 · 当前执行入口：P05-PLAYABLE-LOOP-01

按 [原生短局接线任务书](task-briefs/YJ-P05-PLAYABLE-LOOP-01.md) 开工，分支 `codex/yj-p05-playable-loop-01`，基线 `d75f4ceeea71947cf71ed719513493a38d2b259f`。道主已同意该有限方向，Windows Codex 可在任务书范围内实施，无需重复询问同范围许可；此次准备提交的工程状态仍为 NOT_RUN。

优先复用固定上游原生服务：两地点、八个 accepted 回合；调查作业位、清障、领奖、往返复访及普通交谈。正文采用 deterministic fallback，不新增剧情模型。保存实际正文后才发状态题包，再从实际保存的投影发时机题包；CODEX_RELAY 最多 16 份订阅内首答，补答/独审 0，不借旧 annotations 或金标为新回合放行。

本轮要补真实页面提交、运行时来源适配和持久 start/resume/stop。R4 后停止宿主，再以同一存档继续 R5；原 B2 内存历史证明若不能恢复，保持未获证。AI 候选不覆盖原生状态，晚到结果不覆盖当前，分析缺失不阻塞文字玩法。

允许映界本地 UI、专用合成账户/隔离 PG 及独立侧车。两个 main、上游源码、生产和真实玩家不改；项目 API、图片工具、真实/模拟图片派发与额外独立 API 费用 0。交付实际短局、浏览器证据与恢复步骤，机械接线、AI 研究结果和阅读体验分开报告；完成后汇报，不自动扩展图片、训练或生产。


## 2026-11-25 · TIMING-01R 有限收尾已完成

本地六文件冻结提交早于首发，GitHub 同树提交晚于 old01 返回。原样回放二十份首答，三次限制范围误拦已纠正，机械结果为 TIMING_REPAIR_REPLAY_PASS。原实验 PARTIAL、意图 18/20、全维 16/20、原程序接受 17/20。新增实验调用与审核均为 0，规则说明待新模型验证。 [实测与勘误](reports/YJ-P04-TIMING-01R-report.md)

## 2026-11-25 · 当前入口：TIMING-01R（已批准 / NOT_RUN）

按 [有限收尾任务书](task-briefs/YJ-P04-TIMING-01R.md) 执行，分支 `codex/yj-p04-timing-01r`，固定基线 `c0eb613cbf17ad135e90f90454e518f21c8e2755`。道主已同意本轮，新增实验模型、补答与独立审核均 0，无需重复等待同范围审批。

A：核查本任务已有的冻结命令完成、首次派发和返回记录。old01 返回记录比冻结提交显示时间早约 6.7 秒；只有时间逆序不足以证明泄漏，也不足以确认首发前提交。依据原日志给出先后已证实、预提交要求未满足或未获证，不回填时间；查不到也继续完成 B/C。

B：独立 repair 入口保留限制目标，分开局部可见与其他范围未知，修三次同源误拦。不能仅将 valid 改真，须完成整份机械校验；原二十份题包/首答/首次处理与四审核不改，不重建模型当时看到的前一建议。来源标注明确为后验整理，每行绑定原件与标注哈希，新审核数为 0。

C：仅整理直接 reuse 与需变换、开场/局部视野的节奏及主体/时间表述规则，未做新模型验证。原 18/20 意图、16/20 全维、17/20 程序接受、原 PARTIAL 和 R9 待审保留；新机械接受另列。项目 API、图片及派发 0，两个 main、上游、UI、PG、生产不改。此提交仅任务准备，完成有限收尾即汇报。

## 2026-11-25 · TIMING-01 实测 PARTIAL

二十份时机首答、四份独立审核已收齐。开闸与显露声源建议更新，让水和撤处分主要用文字。开场和雾堂两处更新建议超出冻结集合，引文使用、参考条件及机械错拒另列。二十回合均执行阻断，派发 0。 [实测判断、分歧与恢复回执](reports/YJ-P04-TIMING-01-report.md)

## 2026-11-25 · 当前执行入口：TIMING-01（已批准 / NOT_RUN）

道主批准出图时机专项，从 STABILITY-01R `55c43d6fd880a3619bf6eada0ad920d9d9a7a6cf` 接续，工作分支 `codex/yj-p04-timing-01`，详见 [完整执行任务书](task-briefs/YJ-P04-TIMING-01.md)。本次仅完成任务准备，Windows Codex 可直接在批准范围内实施，无需再次等待同范围审批。

规模固定为十四回合公开回归 + 一条新六回合剧情；现有 Codex 独立首答最多 20 次、独立时机审核最多 4 次，失败/未知计数、不重抽。复用旧场景结果，新篇来源事实夹具与时机金标分开，不重开十四回合状态抽取。模型输入必须排除 authorTimingBaseline、fixedBasicFieldScores、previousExperimentPolicy、旧诊断/审核答案与任务书；正文只到当前。新篇、提示、评价规则与审核槽先冻结。

时机意图与实际执行分别留证：R9 识别可见结果的更新价值，R13 识别重要权益后果而主要用文字表达；新篇检验同类区分与克制。无实际参考图，不虚构 edit/reuse 资格或已展示历史。候选保持研究属性，sceneEligible=false / send=false，项目 API、图片工具与真实/模拟派发 0。报告应交付二十回合实际判断、原始首答/四槽审核、首个错误、恢复与最终 SHA；完成即停止，不追加故事、调参、图片或 P05。

旧稳定性原 FAIL、修复限定 PASS、未独立场景审核与四处未单列物件、受益方关联待审均保留；两个 main、上游、UI、PG、生产及旧阻塞线不因本次授权改变。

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

AI-SNAPSHOT-02 已完成九次独立 Codex 对话。隐藏后能重建当前观察，方向同义表达仍会错拒，C2 遗漏的布帘状态被当作完整值接纳，按验收标准为 FAIL。[九帧实测与逐例回执](reports/YJ-P04-AI-SNAPSHOT-02-report.md)。

## 2026-11-24 · AI-SNAPSHOT-02 与 VISUAL-CONTINUITY-01 并行（已批准 / NOT_RUN）

道主同意两线并行。共同基线 AI-SNAPSHOT-01 对话实验 `e9217391eeb5c76d9fad960413be40562b170c89`（首答 9/9，投影 5/9；A 24/24、3→2→2 正确，B/C 继承中断）。语义线：明确物理位置/朝向字段，实际前帧候选输入，有证据重新观察和局部纠正恢复；冻结旧九答和新提示，旧 B/C 六回合 + 一个新三回合，最多 9 份新独立 Codex 对话首答。视觉线：以实际 A 投影候选为输入，只允许现有订阅图像工具 1 次初始生成、1 次该原件参考编辑（尝试含失败/未知），A3 同字节复用；先审首图再编辑，直接交两张实际图，不开发 UI。两个独立任务分支同基线并行，不互相等待。

[语义修复任务书](task-briefs/YJ-P04-AI-SNAPSHOT-02.md) · [连续画面试点任务书](task-briefs/YJ-P04-VISUAL-CONTINUITY-01.md)。

本次仅登记任务及授权，实际实施、模型对话及图像工具调用仍 NOT_RUN。只允许合成内容、现有订阅能力；项目 API 0、额外 API 费用 0，不开放付费端点、I2、生产或两个 main。旧 AI-SNAPSHOT-01 API LIVE_BLOCKED、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/B2S FAIL、自由角色卡权威缺口和 B2/native scene PARTIAL 保留，模型/图片均为独立研究候选。

后续独立 Codex 对话已取得九份首答。听雨酒馆三帧完整通过，装订室与值房的连续投影中断。Luna API 仍为 `LIVE_BLOCKED`。[九份实际场景文字与冻结评分](reports/YJ-P04-AI-SNAPSHOT-01-dialogue.md)。

## 2026-11-24 · AI-SNAPSHOT-01 发送前核查

本次 `LIVE_BLOCKED`。A/B/C 九槽已冻结，真实 POST 0、预留 USD 0。缺少本机凭据、项目 Standard 写入证据和可验证的完整费用上界。禁网流程测试 9 项通过。[三组实际状态与运行回执](reports/YJ-P04-AI-SNAPSHOT-01-report.md)。

## 2026-11-24 · 最新接续：真实 AI 三组场景语义试点

道主对 `YJ-P04-AI-SNAPSHOT-01` 小规模真实文字语义提取实验明确回复「批」。批准原听雨酒馆三帧＋两组未见三帧，共最多 9 次可能送达的真实文字请求（失败也计数），总费用硬上限 USD 0.20，图片 0。固定基线 SCENE-SNAPSHOT-01 `53a452d7a8661901b00b9a22482d5b9792761566` 的 0/3 就绪、0/24 正确和原始审计不改。转向真实 AI 提议语义候选、程序校验来源/连续性、独立评分及人审；不得把机械通过或模型自报当权威事实。先冻结合成输入/独立金标/提示/模型/报价、建独立持久金额账本、通过前置安全门禁，再按三组九槽单次顺序调用。仅获准合成语料和必要前缀可外发；缺确切权限/价格/最坏费用证明即停，未知请求不重试。

[完整执行任务书](task-briefs/YJ-P04-AI-SNAPSHOT-01.md)。

本次只提交任务书及授权记录；工程执行与真实模型请求仍 NOT_RUN，费用新增 0，Codex 可直接在批准范围内开工。不启动图片生成或模拟派发、真实玩家读取、UI、生产、上游修改或两个 main。旧 L1 ACKNOWLEDGED、L4 UNKNOWN_STOP、I2 LIVE_BLOCKED_COST_BOUND、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 与 B2/NATIVE-SCENE PARTIAL 保留；真实文字批准仅限新独立任务，不复用旧批准或扩大授权。

## 2026-11-24 · 听雨酒馆三帧实测

结果为 `SCENE_SNAPSHOT_PARTIAL`。三帧就绪 0/3；首帧的三人名单仅为候选，第三帧排除了回忆，也未确认仍在场的两人。[三份文字输出](reports/evidence/YJ-P04-SCENE-SNAPSHOT-01/snapshots.txt) · [实际与预期对照](reports/YJ-P04-SCENE-SNAPSHOT-01-report.md)。

## 2026-11-24 · 最新接续：同一酒馆三份场景文字输出

道主已明确批准 `YJ-P04-SCENE-SNAPSHOT-01` 小型纯离线文字实验，从 NATIVE-SCENE-01 `2357b1d217d7d68039033103b794825c06fc9b4d` 接续。固定同一听雨酒馆三段连续正文，林青、沈舟、苏禾三人 → 苏禾离场只剩两人 → 回忆三人但不污染当前。复用现有 S1/S2 的 scene-evidence/2、project、replay 与视觉审查。先冻结输入与独立金标，保留原文，实际运行后交付三份可读场景快照、证据和差异，不人工补字段、不改题硬编码拿 PASS。现有词表及回忆导致整段弃判的限制必须如实报告。

[执行任务书](task-briefs/YJ-P04-SCENE-SNAPSHOT-01.md)。

本次仅登记任务书及授权，实际实验 NOT_RUN；Codex 可直接执行。无新 UI、PG、真实玩家、真实模型/图片 API、模拟图片派发、付费、上游写入或两个 main 修改。保留 NATIVE-FACT-01 PASS、B2 PARTIAL、NATIVE_SCENE_PREVIEW_PARTIAL/BROWSER_NOT_VERIFIED、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 和 I2 停止线；本例不能证明通用自由叙事能力。

## 2026-11-24 · 原生场景试玩已交付，实机浏览器验收待补

双击 [原生场景试玩](../packages/native-scene/dist/index.html)，可在芦花渡和望气台之间回放 11 个节点。实际九霄认证和隔离 PostgreSQL 已验证当前地点与事后获知的历史行程。受管浏览器启动或本地文件导航受阻，最终为 `NATIVE_SCENE_PREVIEW_PARTIAL`。[运行报告](reports/YJ-P04-NATIVE-SCENE-01-report.md)。

## 2026-11-24 · 最新接续：从 B2 历史证据到可体验场景

道主明确同意继续进入 `YJ-P04-NATIVE-SCENE-01` 可信原生位置→场景候选→离线试玩的有界工程试点。以 B2 `0bb6204a90bbc70bdf920fda57f5bc51d44e6af0`（`PARTIAL`，24 项真实服务 + 16 项故障对照通过、2 项生命周期依赖）为基线，优先复用固定九霄规则、B2 已受权读取、S2/S3 场景门禁与离线 UI。区分历史到达和实际当前地点、获证修订与知识时间；可信位置仅驱动部分场景状态，未知人物、结构、光照、视角等不填充，不构造完整 Visual 或出图许可。目标为可双击的独立离线 HTML，能真实体验芦花渡/望气台切换及受阻、复访、历史回放；示意占位不当实际剧情图。

[执行任务书](task-briefs/YJ-P04-NATIVE-SCENE-01.md)。

本次仅任务书、授权和索引，**实际代码及测试仍 NOT_RUN；Codex 可直接按任务书开工。** 允许同既有授权范围的隔离合成测试宿主、本地回环/PG 及普通浏览器检查；禁止真实玩家、上游/生产修改、真实模型/图像 API、付费、外发、两个 main、B3/H3-C/D1/Q1。B2 的原生归档/删除 2 项继续 UPSTREAM_DEPENDENCY/NOT_RUN，不降低旧矩阵。NATIVE-FACT-01 离线 PASS、H3-B2/H3-B2S FAIL、角色卡 UPSTREAM_AUTHORITY_GAP、I2 停止线保留。

## 2026-11-24 · B2 已实测 R3 重登录读取 R1

**NATIVE_READER_B2_PARTIAL**。官方权限机制授予本轮网络能力后，原探针取得 HTTP 200。真实认证、PG 与固定规则证实芦花渡到望气台的早期移动。42 项中，24 项服务行为通过、16 项真实 PG 取数后的验证器边界对照通过，2 项缺少原生 schema 3 存档的归档和删除入口。最终退出 2，已清理专用集群。[运行报告](reports/YJ-P04-NATIVE-READER-B2-report.md)

## 2026-11-24 · B2 实测停在本机 TCP CONNECT

**NATIVE_READER_B2_ENV_BLOCKED**。受管会话监听成功，连接返回 EACCES。实际认证与 PG 历史对账 0 次；42 项真实场景均未执行。固定规则通过官方非生产语义门禁，离线验证器 21/21，旧原生 298 个修订及 H3 的 1,765 个前缀已复跑。恢复条件为同一受管环境获准完成回环连接与 HTTP 200。[运行报告](reports/YJ-P04-NATIVE-READER-B2-report.md)

## 2026-11-24 · 最新接续：NATIVE-READER-B2 可直接开工

道主审阅 NATIVE-READER-01 结论 `NATIVE_READER_DESIGN_READY / HISTORICAL_PROOF_GAP / UPSTREAM_AUTHENTICATED_READER_NOT_VERIFIED` 后明确回复「批准」，正式授权 `YJ-P04-NATIVE-READER-B2` 的本地隔离 Gate A–D 工程实施与真实联测。B2 从 `f2c4015e4295fd0a074d176e93d865a9802a6701` 接续，九霄固定 `f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`；仅限两组合成账号/新存档、真实本地认证、实际固定 RULES、回环服务、专用 PG 测试库、测试宿主捕获/只读取证。正常创建 R0，每次提交后捕获真实数据库状态，后来重读旧 R，独立核对事件行、回执、完整历史 R-1/R、权限、撤权和并发。不得继续用假仓储代替真实联测。

[完整执行任务书](task-briefs/YJ-P04-NATIVE-READER-B2.md)。

本次提交只是任务书与正式授权登记，**尚未启动 Codex 本地工程、PG 或测试，Gate A–D 仍为 `NOT_RUN`。** Codex 可以直接执行，不必再等待同范围审批；环境/权限不满足须如实 BLOCKED。B3、上游核心/正式接口及生产 schema、真实玩家账号/存档、两个 main、真实模型/图片/外部邮件/付费、生产和 H3-C/D1/Q1 均未获授权。保留 NATIVE-FACT-01 合成 PASS、H3-B2/H3-B2S 历史 FAIL、角色卡 UPSTREAM_AUTHORITY_GAP 和 I2 停止线。

## 2026-11-24 · 最新接续：NATIVE-READER-01 历史读取任务准备

道主已批准准备 NATIVE-READER-01 完整任务书及只读架构审查。基线 NATIVE-FACT-01 `5952a079ef7472f846a160954ca942df8fe69d71` 保持 `NATIVE_FACT_OFFLINE_RULE_ADAPTER_PASS`；九霄固定 `main@f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`。已查明 owner/save 回执、持久化 turn_events、哈希链、replayEvents、当前快照和一致性只读事务可供复用，但真实历史 R-1/R 状态对尚未验证。优先 B1 复用可信历史 checkpoint；缺证时设计 B2 新隔离合成测试账号/存档的真实服务试点；必要时才提出 B3 最小上游证明扩展。**本轮仅任务准备及只读复核，不授权代码、上游修改、PG/Chrome、真实账号/存档/API、付费/生图、生产或两个 main。** `UPSTREAM_AUTHENTICATED_READER_NOT_VERIFIED`、自由角色卡 `UPSTREAM_AUTHORITY_GAP`、H3-B2/H3-B2S 历史 FAIL 和 I2 停止线保持。

[任务书](task-briefs/YJ-P04-NATIVE-READER-01.md) · [固定源码审查](architecture/YJ-P04-NATIVE-READER-01-upstream-reader-audit.md)。当前 `NATIVE_READER_ARCHITECTURE_REVIEW_PENDING / IMPLEMENTATION_NOT_RUN`；未来真实试点先另获授权，不以增加假仓储测试替代实际读取验收。

## 2026-11-23 · NATIVE-FACT-01 离线验收

NATIVE-FACT-01 离线研究入口已交付。60 个世界地点正例、107 个同地点子区域移动、14 个合法绕行分别核对；真实接入仍缺已授权的历史 R-1/R 状态证明。H3-B2/H3-B2S 原 FAIL 保留。 [运行报告](reports/YJ-P04-NATIVE-FACT-01-report.md)

## 2026-11-23 · NATIVE-FACT-01 Gate A–D 已批准离线开工（执行 NOT_RUN）

道主已正式批准 `YJ-P04-NATIVE-FACT-01` 的 Gate A–D **纯离线合成开发与验收**。授权范围：新合成语料先冻结、本地受信假宿主、规则事件白名单适配器、四臂测量、旧安全兼容回归及专用分支交付。**本次仅授权登记，Codex 尚未由本聊天启动，Gate A–D 仍 NOT_RUN。** 历史状态 `R-1/R` 不能由旧收据加最新存档推断；缺证必须 `UNVERIFIED`。真实九霄受认证 reader 未验证，禁止真实账号/存档读取、真实模型或图片 API、付费、两个 main、生产及数据库修改。H3-B2/B2S FAIL 保留。

## 2026-11-23 · 最新接续：YJ-P04-NATIVE-FACT-01 任务书准备完成

基于 SCOPE-CONTRACT-01 审查状态 `DESIGN_READY / UPSTREAM_AUTHORITY_GAP`，道主同意先编制原生规则事实白名单的**完整离线任务书**。[NATIVE-FACT-01 任务书](task-briefs/YJ-P04-NATIVE-FACT-01.md)、[固定源码校核](architecture/YJ-P04-NATIVE-FACT-01-whitelist-audit.md)已上传独立 `codex/yj-p04-native-fact-01`，起点 SCOPE-CONTRACT-01 `eae794fc834142b11cc2aa71ffa668881537cc11`。上游代码证实 `move.arrived` 可是世界地点切换，也可是 `currentSublocationId` 变化、`locationId` 不变，故不能仅凭事件名写入世界地图事实；`move.bypassed` 可能到别处但不在本轮白名单。将按受信规则事件 + 完整 delta + 受信前后态制定 A–D 离线正反双向验收。**本轮仅任务文件和交接索引，代码与新冻结语料、实际测试都 NOT_RUN，后续执行需要单独开工许可。** 九霄/映界 main、生产、付费、角色卡 scope gap、H3-B2/B2S 历史 FAIL 原样保留。

## 2026-11-23 · 最新接续：YJ-P04-SCOPE-CONTRACT-01 先做上游权威契约审查

用户同意调整架构：**暂停继续添加叙述词表，先把来源有效、叙述层级权威、规则事件和图片资格分开**。H3-B2S `c89021c0f5cff1fa37705c9e14b7f739d74bd102` 仍为 **FAIL**，原《套戏》虚构现实交付入账 1 次，H3-B2 FAIL 与所有旧回执均保留。已静态核查九霄当前 `main@f1fe6ea561c5ef4d1ec670b7a406625ce5df774c`：卡会话历史 SELECT 仅含 `key/action/narrative/resulting_revision`，无已证权威叙述层；native accepted receipt 有规则事件但非相同卡会话的段落证明。专用分支 `codex/yj-p04-scope-contract-01` 已提交[完整架构任务书](task-briefs/YJ-P04-SCOPE-CONTRACT-01.md)与[固定源码依据](architecture/YJ-P04-SCOPE-CONTRACT-01-upstream-audit.md)。**此次只有架构文档，不代表可信回执已实现或上游同意改造，代码/回归/PG/Chrome 均 NOT_RUN。** 不再把 hash 或已保存正文当作叙事事实；下一步上游需明确权威来源与认证机制后才可以另行批准实现。两个 main、收费门禁与生产默认不变。

## 2026-11-23 · H3-B2S 验收结果

H3-B2S 已完成 Gate A–D，门禁 **FAIL**。接手请先看《套戏》冻结原例与开封后反事实。原预留组现只适用于公开回归；继续研究需另行冻结未见故事。离线研究可回退至 H3-B/H3-A。 [运行报告与逐例证据](reports/YJ-P04-H3B2S-narrative-scope-safety-report.md)

## 2026-11-23 · H3-B2S Gate A–D 已获纯离线开工许可（尚未运行）

道主在 Codex 完成任务书阅读、本地/远端状态只读核对后明确回复「批准」。据此更新[H3-B2S 任务书](task-briefs/YJ-P04-H3B2S-narrative-scope-safety.md)：允许 Codex 在 `codex/yj-p04-h3b2s-narrative-scope` 执行 Gate A 先冻结新作用域语料，Gate B 隔离叙述范围实现，Gate C 事实安全与现实真阳性双重验收，Gate D 全量回归、报告及提交。**此次仅将正式授权写入仓库；截至记录时 Codex 仍未由本聊天启动，Gate A 和 H3-B2S 新测试 NOT_RUN。** H3-B2 最终 FAIL 不变，现有《雾散后》公开样本不得冒充新盲测。不得碰两个 main、生产默认、I2 费用阻断，不授权真实模型、图片、外发素材、H3-C/D1/Q1。

## 2026-11-23 · 最新接续：YJ-P04-H3B2S 叙述范围安全修复任务书就绪

H3-B2 已提交 `a55d356e6f8ae3740007cf8e8080f2bb679369b5`，质量结论仍为 **FAIL**。GitHub 核对《雾散后》第 1 修订范围声明、第 3 修订梦中误确证和第 7 修订现实真阳性，并定位 `discourse.mjs` 识别起止范围不完整及 `grounding/replay` 将 current 当可确证现实的风险。道主已同意**先准备[H3-B2S 任务书](task-briefs/YJ-P04-H3B2S-narrative-scope-safety.md)**，新分支 `codex/yj-p04-h3b2s-narrative-scope`。下一步必须先冻结全新叙述作用域评价，再独立实现、双重安全/召回验收，避免用词表或永久弃判刷分。**本轮未运行 H3-B2S 代码/测试，新的完整故事线语料 NOT_RUN。** 原 1,533 前缀和历史失败不可修改；无真实模型、生图、付费、生产或两个 main 写入权限。H3-C/D1 不开始。

## 2026-11-23 · H3-B2 离线验收结果

H3-B2 已执行。状态 FAIL。《雾散后》第 3 回合仍在梦中，却被确认为现实交付。两次预留均已公开，后续独立评价须另取材料。 [报告及回退](reports/YJ-P04-H3B2-proposition-grounding-report.md)

## 2026-11-23 · H3-B2 Gate A–D 纯离线执行获准（工程仍待执行）

道主在 Codex 已完成只读计划、明确确认 Gate A 尚未开始后，正式回复“批准”，授权 Codex 在 `codex/yj-p04-h3b2-proposition-grounding` 按 [H3-B2 任务书](task-briefs/YJ-P04-H3B2-proposition-grounding.md)执行 Gate A–D 的**纯离线**语料冻结、命题核验开发、因果安全测试、兼容回归及任务分支交付。**授权记录不是 Codex 启动或验收通过的证据：当前新业务代码、冻结语料和实测均 NOT_RUN。** 不继承 H3-C、真实模型、参考图外发、出图、费用、生产或修改两项目 main 的许可。旧 H3-B `H3B_PARTIAL` 与 H3-A 定向因果安全状态保持。

## 2026-11-23 · 最新接续：YJ-P04-H3B2 事实命题独立核验（任务书已准备）

固定基线：`codex/yj-p04-h3b-semantic-candidates@4db0787f25fbd0a3a3c0f4a5a44681b7ecb28ce4`，H3-B 总结仍为 **H3B_PARTIAL**。当前开发/预留新集候选发现 15/22、4/21，事实确认 0/10、0/9；旧两组已经公开，不可再用作未见评估。道主同意先[准备完整 H3-B2 任务书](task-briefs/YJ-P04-H3B2-proposition-grounding.md)，在独立分支 `codex/yj-p04-h3b2-proposition-grounding` 研究语义命题与独立证据支持审查，保留 H3-A 的完整事务性因果安全；先冻结新合成评估，再讨论实现。**本轮仅文档提交，H3-B2 代码、冻结语料、Codex 测试、真实模型和人工盲评 NOT_RUN。** 不改两个 main，不切生产，不继承付费或外发素材权限，S3 浏览器和原生 PG/Chrome 阻塞状态不变。

## 2026-11-23 · H3-B 离线实测交付

H3-B 已交接。8 个同构签署案例恢复独立确证，渡船与梵钟仅进入文本待核。新预留组已开启，后续独立评审须另取材料。 真实模型调用及费用为零。[运行报告与回退](reports/YJ-P04-H3B-semantic-candidates-report.md)

## 2026-11-23 · 最新接续：YJ-P04-H3B 语义候选融合研究

固定基线 `codex/yj-p04-h3a-causal-safety@69e3cc8c6f5b3d228a6b90c5ed68c9e4b5b577bb`；H3-A 离线因果安全 `PASS`，原 12+52 定向通过、941 前缀重放；公开旧集新增 10 项错拒、原 H2R 已开启预留组及所有历史错误不可删除。道主同意继续 H3-B，强调**质量优先**。在独立 `codex/yj-p04-h3b-semantic-candidates` 上传 [H3-B 完整任务书](task-briefs/YJ-P04-H3B-semantic-candidates-evidence-gate.md)；实施顺序先冻结独立语料与恶意候选输入，再构建不可信语义候选接口、H3-A 独立证据门禁衔接、逐前缀回归。**本轮只做分支和任务记录，代码实现/测试/独立盲评/真实模型均 NOT_RUN。** fake/oracle 通过仅代表接口能力，不能宣称泛化已证。不得请求真实模型、外发素材、生图、修改两个 main 或绕过 L4/I2/环境限制。

## 2026-11-23 · H3-A 离线因果安全验收

**H3A_OFFLINE_CAUSAL_SAFETY_PASS**。本轮 941 个前缀重放一致，保留 H2R 历史 10/12 红灯和全部错拒。H3A 在公开旧集比 H2R 少命中 10 个金标，后续仍需研究未解析语义。 生产默认入口沿用原版，新增真实模型费用为 USD 0。[运行报告与回退](reports/YJ-P04-H3A-causal-safety-report.md)

## 2026-11-23 · H3-A 离线执行已获批准（工程尚待执行）

在 H3-A 任务书已上传后，道主明确回复“可以”，授权原 Codex 依照 [H3-A 任务书](task-briefs/YJ-P04-H3A-causal-safety.md)执行 Gate A → D **仅限离线的**冻结对照、因果门禁代码实现、回归与开发分支提交。**授权记录不等于 Codex 已启动或 Gate 通过**；本消息阶段 H3-A 代码与测试仍 NOT_RUN，需 Codex 真实运行回执确认。两个 main、旧许可、I2 费用门禁不变；不授权真实 API、密钥、模型调用、图片生成、外发素材或生产集成。

## 2026-11-23 · 最新接续：YJ-P04-H3A 因果安全任务准备

已核对 H2R 分支远端 `e99fb10d51a96083cbc0087ced256201d088d074` 和已存两条因果错误：**冒签后错误链接失效文书、临时挂名错误确认产权**。在独立分支 `codex/yj-p04-h3a-causal-safety` 上传[完整 H3-A 任务书](task-briefs/YJ-P04-H3A-causal-safety.md)，要求先锁对照，再实现整回合证据核验与原子状态提交，保留旧 H2R `H2R_PARTIAL`、原 10/12 红灯历史与开启过的预留组。**这次仅任务书与交接文件，未修改高潮识别实现、未运行测试**。真实供应商模型/图像请求 0、费用 USD 0；不触碰旧 L1/L4、I2 付费门禁，生产默认和两项目 main 不变。H3-B 语义模型及 H3-C 真正新文风盲评独立后置。

## 2026-11-22 · YJ-P04-H2R 质量强化结果

**H2R_PARTIAL**。语料冻结 `94cf5be`，评分前实现冻结 `cb65382`。接续时先处理文书失效后的错误归因和临时挂名；预留组已经开启，不可再用作未见测试。 生产默认沿用原版，本轮真实请求和费用均为零。[运行报告与回退](reports/YJ-P04-H2R-semantic-generalization-report.md)

## 2026-11-22 · 最新接续：YJ-P04-H2R 质量强化准备

H2 已提交且状态 **PARTIAL**，远端确认固定基线 `c352f86f7213c6012b7382fc36f5665f45684c93`。在独立分支 `codex/yj-p04-h2r-semantic-generalization` 准备 [H2R 完整任务书](task-briefs/YJ-P04-H2R-semantic-generalization.md)：先冻结新独立盲测语料，再研究通用中文指代、权益生效、长线因果与视觉资格分层。4 个历史漏判和 12 项未放行导演候选均须保留、逐例审计；证据不足不能为追分强行采纳。**本轮只上传任务与索引，H2R 代码、真实本机测试、真人盲评 NOT_RUN。** 原生 PG/Chrome ENV_BLOCKED，S3 浏览器 BROWSER_NOT_VERIFIED，真实图片 I2 LIVE_BLOCKED_COST_BOUND；旧授权不复用，main 不动。

## 2026-11-22 · YJ-P04-H2 离线研究交付

H2 分支自 `ae4dfbc` 接续，先以 `6f8cc87` 冻结 318 修订，再实现 `narrative-highlight/2`。交接状态 **PARTIAL**。保留 4 个安静高潮漏判及 13 个时机差异；接续应先核实口语化权益指代及可获授权的明确地点证据。 生产默认入口沿用原版，H1 可直接回放。新增真实模型请求和费用均为 0。[运行报告与复跑方法](reports/YJ-P04-H2-arc-payoff-cadence-report.md)

更新：2026-11-22。

## 最新接续 · YJ-P04-H2 长线铺垫/结果排序/少而精的出图节奏（仅任务书）

- GitHub 核对 H1 已验收提交 `codex/yj-p04-h1-highlight-replay@74ea5804017ed74db2019045036a7efe1cf15519`，只读 [H1 报告](reports/YJ-P04-H1-highlight-replay-report.md)、[锁定语料的 15/16、0/50、10/11 回执](reports/evidence/YJ-P04-H1/run.json)、[首轮三项失败及补正](reports/evidence/YJ-P04-H1/first-run.json)、[开源评估](reports/YJ-P04-H1-open-source-assessment.md)、`packages/highlights/` 实际事件/图/回放源码；锁定语料 JSONL 在原冻结提交 `5b4e0e6b42ed3a505db89415ebe283483ccfb5bc` 与 H1 HEAD 的 Git blob 相同。**本轮 GitHub 核验，不在用户 Windows 重新执行 H1 测试。**
- H1 为可解释的**窄中文谓词离线研究原型**：14 线、66 修订，16 关键时刻检出 15、50 普通误报 0、top-1 10/11；唯一剩余漏判是“渡船”权利变化，并非性能问题。原锁定故事中的 15 个高潮缺独立完整视觉证据，直接导演发送候选 0，这是安全边界，不得通过假视觉绕过。
- 已自 H1 完成 SHA 创建独立 `codex/yj-p04-h2-arc-payoff-cadence`，上传[完整 H2 任务书](task-briefs/YJ-P04-H2-arc-payoff-cadence.md)，优先通用权益交接、跨回合/跨线兑现、当前前缀的峰值排序、重复提议抑制和 text-only / director-review / defer。至少 160 条全新故事修订、冻结前提交、整条故事线 dev/held 分离；不改原 H1 标签或旧输出，盲评缺失须如实声明。**H2 业务代码、冻结语料及新测试尚未运行。**
- 映界始终是九霄的视觉插件，不造文字引擎；仅从九霄已保存的授权 completed-history 获取证据，升级前先走独立 replayOnly，后续 D1 导演/画质再测。不碰 L1/L4 旧许可、I2 钱额、两个 main；新增真实 OpenAI 模型/文字/图片请求 0、费用 0。Issue #1 localhost 与 Issue #2 S3 浏览器仍开放。

## YJ-P04-H1 剧情关键事件与高潮研究

H1 已在独立离线回放中完成研究原型。14 条合成故事线的 66 个修订中，16 个标注关键时刻检出 15 个，50 个普通回合误报 0。漏判为渡船所有权变更。真实模型调用和费用均为 0。 复跑可用 packages/highlights/demo.mjs 指定故事与截止修订，首次及最终失败均有记录。 [运行报告与回放入口](reports/YJ-P04-H1-highlight-replay-report.md)

## S3 离线试玩交付

**YJ-P03-S3 · S3_PREVIEW_PARTIAL。** 已交付固定 20 回合离线试玩。打开 [index.html](../packages/offline-play-preview/dist/index.html) 即可体验；携带 media 文件夹可查看独立的旧酒馆图册。20 回合与 16 项交互检查通过，当前 Windows 的原生浏览器在导航前退出，状态为 BROWSER_NOT_VERIFIED。[运行报告](../docs/reports/YJ-P03-S3-offline-play-preview-report.md)

道主可直接从文件资源管理器打开产物。线上请求 0 次，图像成本 USD 0；待补真实浏览器打开、键盘、两种视口与真人体验。

## S2 图片资格与离线连续试玩

**YJ-P03-S2 · P03_S2_OFFLINE_PASS。** 100 条预锁定合成案例中，44 条可入画，12 条需复核，10 条冲突，34 条条件不足。危险放行和不必要阻断均为 0。20 个连续修订经过三个地点，模拟生成与编辑各一次，实际费用 USD 0。 [运行报告与复跑](reports/YJ-P03-S2-scene-consistency-slice-report.md)

语料先行提交 91e3525d2b84b2354df5e9f860e5a9a1b241fb33。测试入口和三份脱敏回执见报告。独立人工评估与计时试玩尚未执行。生产入口仍使用旧提取器。

## S1 隔离回放交接

**YJ-P03-S1 · P03_S1_OFFLINE_PASS。** 六个登记地点、102 条预先标注回放，正确采纳 36 条、正确留空 66 条，错误采纳与不必要弃判均为 0。三个新地点已构造离线首图请求。 [运行报告、回执与复跑](reports/YJ-P03-S1-generalized-scene-evidence-report.md)

入口使用新内存状态和受信登记数据。生产默认提取、上游存档及图像许可沿用原路径。真实图片门禁 LIVE_BLOCKED_COST_BOUND；原生 PG/Chrome 详见 Issue #1。

## 当前交接 · 图片美元门禁

**YJ-P02-I2 · I2_GATE_OFFLINE_PASS。** 生成与参考编辑分别批准并从同一美元总额预留。40 个定向场景、跨进程竞争与崩溃恢复、148 项兼容回归通过。真实付款为 LIVE_BLOCKED_COST_BOUND。 [运行报告与回执](reports/YJ-P02-I2-image-money-gate-report.md)

真实试点仍缺少可证明的全请求费用上界、项目核验、原生事务验收及逐笔人工批准。原生 PG/Chrome 参见 Issue #1。恢复时不得重建已占用账本。

## I1 图片供应商离线交付

**YJ-P02-I1 · IMAGE_ADAPTER_OFFLINE_PASS。** Images 首图与参考编辑已完成离线适配。协议、权限与响应检查 60/60，ImageTasks 与进程恢复 7/7。输出进入待审，真实发送关闭。本机原生 PG/Chrome 验收由 [Issue #1](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/issues/1) 跟踪。[报告与复跑](reports/YJ-P02-I1-image-adapter-offline-report.md)

## 归档 · 最新并行接续：Codex 图片适配 I1 / Dot 本机环境 ENV-01（仅任务书）

- 已只读核对当前固定基线 `codex/yj-p02-l5b-loopback-closeout@6d9fa510cb6daa75e50eb9a4ebd4a277a8a70ec5`、L5B `ENV_BLOCKED` 最小探针，以及 YJ-02 工具级真图、YJ-05 ImageTasks、P01 供应商 fake、原 P02 OpenAI 适配任务书。**本轮未在 Windows/PG/Chrome 重跑任何测试。**
- 从同一 L5B SHA 建立互不重叠分支：Codex `codex/yj-p02-i1-image-adapter-offline`（[Images 生图与参考编辑离线任务书](task-briefs/YJ-P02-I1-openai-image-offline.md)）；Dot `dot/yj-env-01-loopback-permission`（[最小本机 TCP/权限取证任务书](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/blob/7d2badc6284174053ed3012766a79edd1346124f/docs/task-briefs/YJ-ENV-01-dot-loopback.md)）。Dot 负责 EACCES 的合法环境诊断，Codex 不得重复调查，改为开发图片 generate/edit API 适配器、已审 PNG 参考、审图门禁、注入假传输及测试。
- **本次只是上传新任务书及交接，I1/ENV-01 实际实施尚未开始。** 两条线真实 OpenAI 模型权限、文字、图片请求总数 0；不使用真实 API Key，不批准任何新费用。旧 L1 ACKNOWLEDGED、L4 UNKNOWN_STOP、L5 PARTIAL、L5B ENV_BLOCKED 与原 main 保持。真正需要 PG/Chrome/TCP 的验收只能在 Dot 获合法权限并提供可核回执后进行。
- 官方文档已核实存在 Images API generations/edits 两个端点，`gpt-image-2.6-sunburst` 作为未冻结候选模型；项目访问/收费/效果均 NOT_RUN。详细协议与日后授权条件在 I1 任务书，不能直接拿 YJ-02 的 Codex 工具真图当成应用后端 API 已通过。

## L5B 本机回环实测

**YJ-P02-L5B · ENV_BLOCKED。** 当前 Windows 环境允许 Node 监听本机随机端口，连接同一端口时返回 `connect EACCES`。HTTP、原生 Chrome、临时 PG、L4R 与 YJ-13 本轮未运行；L5 维持 PARTIAL。[实测与脱敏回执](reports/YJ-P02-L5B-loopback-closeout-report.md)

## 归档 · L5B 本机回环权限与独立集成验收（任务准备，尚未执行）

- 已只读核对 `codex/yj-p02-l5-one-shot-recovery@94c29a1b68bb7f56626f530d3c0b1e132f15f38a` 的[运行报告](reports/YJ-P02-L5-one-shot-recovery-report.md)、[测试统计](reports/evidence/YJ-P02-L5/regression.json)、[持久账本](reports/evidence/YJ-P02-L5/ledger.json)与[12 项内存 HTTP](reports/evidence/YJ-P02-L5/session.json)、[7 项模拟 Chrome](reports/evidence/YJ-P02-L5/chrome-ui.json)、源码。L5 当前 PARTIAL：真正 TCP Chrome 首次导航 `ERR_NETWORK_ACCESS_DENIED`，PG client `EACCES`；L4R 0/23 和 YJ-13 0/22 为未运行的环境阻塞，不是业务断言全失败。**本轮没有在用户 Windows 执行补测**。
- 从 L5 完成提交新建独立分支 `codex/yj-p02-l5b-loopback-closeout`，上传[完整最小 TCP 诊断和剩余回归任务书](task-briefs/YJ-P02-L5B-loopback-closeout.md)。本轮只准备执行要求，L5B 新测试/代码均 NOT_RUN。
- 执行者先在获准沙箱内做原生 `127.0.0.1` 临时 Node/HTTP/Chrome/PG 诊断；若宿主策略仍拒绝或审批未通过，停止并报告 ENV_BLOCKED，**不得换 shell/提权/公开端口/代理隧道去绕过**。只有在已允许的受控本机回环环境中才能补跑 L5 native 7、L4R 23、YJ-13 22、原角色卡→PG→映界等。真实 API Key、模型 GET、文字 POST、图片 API 均禁止；L1 ACKNOWLEDGED、旧 L4 UNKNOWN_STOP 原样保留。

## L5 离线交付与剩余验收

**YJ-P02-L5 · PARTIAL。** 独立零预算账本、崩溃防重、12 项内存处理测试和 7 项真实 Chrome 页面测试已通过。Windows 沙箱阻止本机 TCP，原角色卡／PostgreSQL、L4R 与 YJ-13 整链路尚待验收。真实服务调用 0，L4 继续 UNKNOWN_STOP。[报告、回执与复跑](reports/YJ-P02-L5-one-shot-recovery-report.md)

## 归档 · 最新接续：YJ-P02-L5 独立试点入口的零网络准备（仅任务书）

- 已核对 `codex/yj-p02-l4r-trigger-forensics@d05c2355c32e0637aff4e2ce75a165ac7ac6769c` 的[取证/修复报告](reports/YJ-P02-L4R-trigger-forensics-report.md)、[原环境记录](reports/evidence/YJ-P02-L4R/historical-review.json)、[浏览器离线复现](reports/evidence/YJ-P02-L4R/browser.json)、[崩溃保留 possible-sent](reports/evidence/YJ-P02-L4R/crash.json)及阶段日志/入口源码。L4R 23 个定向模拟和既有禁网检查已按原回执通过；YJ-13 曾因本机测试隔离错误得 15/22，修复后 22/22。**本轮没有独立在用户 Windows/PG/Chrome 上重新运行测试**。
- L4R 的代码把旧 L4 启动器停用，改善了页面状态及阶段记录，但原 L4 的请求是否送达、费用和场景仍 UNKNOWN_STOP。为避免重复使用旧批准，已从 L4R 最新完成 SHA 建立 `codex/yj-p02-l5-one-shot-recovery`，上传[完整 L5 独立试点零网络任务书](task-briefs/YJ-P02-L5-one-shot-recovery.md)。**本次仅完成任务书及文档交接，L5 新代码、测试和真实 API 请求均 NOT_RUN**。
- L5 必须使用一个全新受信一次性授权和独立账本，把 L4R 的 `start-accepted`、receipt、possible-sent、history-committed 等阶段证据接入未来真正的发送通道；先用假 Key/回环 HTTP/PG/Chrome 做完。不得复制、重置或恢复 L1/L4 旧批准。**目前没有 L5 新的费用授权**，新真实文字、图片、模型 GET 查询均禁止；下一次付费试点需道主另行同意具体模型、合成数据、最多请求数及 USD 上限，并在受保护页面最终确认。

## L4R 本机取证与离线验收

**YJ-P02-L4R 已完成离线复现与修复。** 本机未找回原进程、真实账本或收据，原 L4 继续 UNKNOWN_STOP。旧页面在两条不同失败路径上给出相同提示；新页面区分服务端受理、发送前拒绝和送达未知。[取证报告与复跑](reports/YJ-P02-L4R-trigger-forensics-report.md)

## 归档 · 最新接续 · YJ-P02-L4R UNKNOWN_STOP 只读取证与页面修复（尚未执行）

- GitHub 核对 `codex/yj-p02-l4-luna-scene-pilot@75270ad14746c77c50e1ebbd2fc012e5df0a0f58`、[点击后核查 JSON](reports/evidence/YJ-P02-L4/post-trigger-review.json)、[原 L4 报告](reports/YJ-P02-L4-luna-scene-pilot-report.md)及 `key-entry/entry.js`、`server.mjs`、`l4/pilot.mjs`、账本和 journey 源码。用户报告已点击，但事后未找到标准 L4 SQLite、receipt 或目录；OpenAI 实际送达、费用、文本与场景均为 UNKNOWN，补发 0 次。**本轮只是 GitHub 远端只读核对，没有访问用户 Windows 原进程或文件。**
- 源码显示：L4 服务端应在真实调用前先创建目录/receipt，再在受信 ledger 写入 `not-sent` 和 `possible-sent`；如果搜索的确是原进程同一 home 且资料未移动，文件全部缺失强烈提示未进入发包阶段，**但不能因事后缺文件断言服务商未收到请求**。前端通用“会话已结束”提示掩盖了前发送拒绝与可能已发但断连两种不同状态。
- 自 L4 核查提交建立 `codex/yj-p02-l4r-trigger-forensics` 并上传[完整零真实请求排障任务书](task-briefs/YJ-P02-L4R-trigger-forensics.md)。**本次仅任务书和交接准备，L4R 实际取证、页面修复与离线测试 NOT_RUN。** Codex 应首先查明旧进程实际 home/账户与取证环境是否相同，后用假密钥和本机 fake HTTP 查明具体时序，再增加无敏感数据的分阶段状态回执。
- 原 L4 批准停止使用，即使以后证明没发送也不得自动重启。L1、L4 原账本与所有 history/投影、GitHub 原报告保留；本轮新增 OpenAI 文字、图片、模型查询请求预算 USD 0；后续任何真正付费新试点需道主另行授权。

## L4 最终点击后的只读核查

**YJ-P02-L4 · UNKNOWN_STOP。** 本人报告已点击。原页面已结束，本机未找到真实回执与专用账本。实际用量、费用及最终画面状态未知，本次核查补发 0 次。[核查结论与历史离线验收](reports/YJ-P02-L4-luna-scene-pilot-report.md)

## 归档 · YJ-P02-L4 限定真实调用已获批准，安全实现与本人触发待执行

- 道主已针对前一轮清晰提出的 L4 新请求答复“批准”：**仅 `gpt-6-luna`、开发自编合成酒馆文字、最多 1 次、总预算上限 USD $0.10、不得使用 Images API**。这是新的 L4 独立批准，不是使用已耗尽的 L1 额度。已更新[完整任务书](task-briefs/YJ-P02-L4-luna-scene-pilot.md)和决策 D021；仅为 GitHub 文档确认，**L4 业务实现/新真实 API 发送均未执行**。
- Codex 可立即完成离线代码/防重/授权范围审核与回环联调，预检通过后提供受保护的可访问本机输入页面；输入/检查 Key 不产生付费调用，只有用户明确点击“执行本次唯一文字试点”后才可能发起真实请求。任何权限、费率、额度、时间、已用许可疑点均保持 LIVE_BLOCKED，不重复询问已经获批的同一范围。



- 已核对 L3 完成分支 `codex/yj-p02-l3-scene-evidence-contract@7c5c68dbc27d20317c2668d19eb222f2a5010041`、[L3 报告](reports/YJ-P02-L3-scene-evidence-report.md)、[Chrome 32 回合与 23 个正确弃判](reports/evidence/YJ-P02-L3/browser.json)、[回归实绩](reports/evidence/YJ-P02-L3/regression.json)以及 `scene-evidence/1` 源码。L3 在固定地点词表和锚定中文句式下合成验证通过；首次完整回归为 21/22（原预设标签等待超时），随后两次 22/22，根因未证实。**本轮仅核对 GitHub 记录，未在用户 Windows/PG/Chrome 独立执行 L3 测试**。
- 已从 L3 完成 SHA 新建 `codex/yj-p02-l4-luna-scene-pilot`，上传[完整 L4 受控真实叙事试点任务书](task-briefs/YJ-P02-L4-luna-scene-pilot.md)。本轮只创建任务书与交接，**L4 代码、离线测试和新的真实调用尚未进行**。
- L4 先在完全离线环境准备一个新的一次性 Luna 请求和故事模板回执；实际测量模型自然中文的场景完整度、模态/费用与真实请求，须道主**另行明确授权新的模型、次数、合成外发内容和美元预算**，并亲自在受保护入口执行。建议候选是 `gpt-6-luna`、1 次合成场景文字、上限建议 $0.10，均不代表已授权。
- L1 账本 `~/.nine-cloud-yingjie/yj-p02-l1/approval.sqlite` 已用尽且不得重置；不能借旧许可再次发送或调用图片 API。L2 `/3` 与 L3 `scene-evidence/1` 均保持 replayOnly，正式宿主默认 `/2`。YJ-13/P01/L1/L2/L3 原成果及 main 不动。

## YJ-P02-L3 本机离线交付

场景证据旁路和候选叙事模板已在独立工作区实现。Chrome 原角色卡通过后端保存了 32 个合成回合，三处地点可区分，23 个不合格首回合全部留空。第二个空投影库重建六个连续修订，结果和审计逐条一致。L1 实文与原账本本轮未访问。查看[报告、测试结果与回退](reports/YJ-P02-L3-scene-evidence-report.md)和[浏览器回执](reports/evidence/YJ-P02-L3/browser.json)。

## 归档 · L3 任务准备

- 经 GitHub 核对 `codex/yj-p02-l2-real-text-extraction@282a76824cfbde7b032a8c4e79dc0c681755ce50` 的[运行报告](reports/YJ-P02-L2-live-text-extraction-report.md)、[受信原文回放脱敏回执](reports/evidence/YJ-P02-L2/replay.json)、[契约/65 样本/回归](reports/evidence/YJ-P02-L2/regression.json)和 /3 实现。原 SHA 及旧 /2 失败均被复现，/3 只补局部证据，旧版与新版都正确 `not-ready`；**本次未在用户本机重新运行测试或读取原文**。
- 从 L2 完成提交创建 `codex/yj-p02-l3-scene-evidence-contract` 并上传[完整 L3 场景证据与合成文字生成契约任务书](task-briefs/YJ-P02-L3-scene-evidence-contract.md)。**本次只准备任务书及交接，L3 代码、PG/Chrome 回归和真实模型请求均 NOT_RUN**。
- 执行重点：先区分“明确在场三人”与“完整名单”，由受信已保存文本确认地点、视角、结构、时段与光照，候选提示模板仅用合成材料验证；缺字段不能强行 ready；新增证据协议不得通过 JSON、世界书秘密或图片倒灌剧情。
- L1 单笔许可已 `ACKNOWLEDGED` 耗尽，`.nine-cloud-yingjie/yj-p02-l1/approval.sqlite`、原停写数据库、旧 SHA 和历史审计不可修改。L3 实际 OpenAI 文字/图片 API 调用预算 **USD 0**。YJ-13 LOCAL_DEMO_PASS、P01 OFFLINE_PASS、两个 main 保留。

## YJ-P02-L2 当前交付

原件、原会话和投影已只读核对。正确留空，`/3` 的局部识别改进仅进入独立审计投影，默认宿主继续用 `/2`。保留原 L1 账本及停机集群。[报告与复跑](reports/YJ-P02-L2-live-text-extraction-report.md)

## 归档 · L2 开工准备

- 已只读核对 `codex/yj-p02-l1-key-entry-ui@7e714c01497b83b1de42069a47862a7d51c9f863` 的真实[脱敏回执](reports/evidence/YJ-P02-L1/live-result.json)、L1 运行报告和 `zh-visible-clause/2` 源码；本轮未在本机重跑或读取真实原正文。L1 只有 1 次 `gpt-6-luna` 真实文字请求、92 输入/39 输出 tokens、估算 $0.0000287，原完成修订 1 的正文 SHA 为 `1c65286041ae74ccae956c08bdca02b3e91f9273411834c83adbd98071e23f98`，提取 `not-ready`，图片调用 0。
- 新建独立分支 `codex/yj-p02-l2-real-text-extraction`，上传[完整 YJ-P02-L2 执行任务书](task-briefs/YJ-P02-L2-live-text-extraction.md)。**本轮仅上传任务和交接，没有读取本地原文、修改提取器、执行新的测试或调用模型。**
- 首先在受信合成 L1 停写 PostgreSQL 副本中找回原 `completed-history`，SHA 必须精确匹配；查明 `/2` 提取失败证据。若正文欠缺当前画面事实，保留 `not-ready`；若事实明确而句式未识别，才以版本化 `/3` 做保守离线修正。找不到原正文则报告 SOURCE_UNAVAILABLE，**不能用另写的模拟文本冒充**。
- **严禁**新一次 OpenAI 文字/图片发送、重置 `.nine-cloud-yingjie/yj-p02-l1/approval.sqlite`、再次输入 Key、上传原正文/数据库凭据或写入旧会话。YJ-13/P01/L1 原成果与 main 保持不变。

**L1 已收口为 LUNA_ONE_CALL_PASS。** 已核对一份真实回执与一行 ACKNOWLEDGED 账本记录。修订 1，映界提取 not-ready，图片调用 0 次。此许可已用完，后续仅核对已有记录与账单。[真实结果](reports/YJ-P02-L1-luna-text-smoke-report.md)

终端可从映界目录运行 `node packages/luna-text/key-entry/terminal.mjs`，本机启动器沿用固定上游、PG 和 Chrome 路径。按道主最新选择，终端在读取密钥前说明项目权限、Standard 费率、合成酒馆范围和最高 USD 0.10。输入单行密钥并按回车即提交这笔试点，Esc 可取消。仍通过原账本预留并写脱敏回执。6 项禁网模拟测试覆盖单次提交、取消、非法输入、多行粘贴、已有占用和管道输入。

## YJ-P02-L1-K 本机入口交付

从 `cd2cd3a9f79e35b7333b21136c7d80457ff14ead` 接续，已完成输入页、假密钥浏览器测试、断网防重和原角色卡回归。Windows 用户桌面的 Edge 已验证回环可达。由本人领取短期邀请、填写并单独确认，真实试点交付时为 LIVE_BLOCKED。邀请过期可在原账户重新启动输入服务；原批准账本仍适用。[报告与启动方式](reports/YJ-P02-L1-key-entry-report.md)

## 归档 · 输入页任务准备

道主不希望手动配置 PowerShell 环境变量，要求 Codex 提供可由本人填写 API Key 的**受保护一次性输入页面**。从 YJ-P02-L1 `ac0ccbec121a5c3238264894cc0c4449de2922e8` 建立独立 `codex/yj-p02-l1-key-entry-ui` 分支；执行[安全输入 UI 任务书](task-briefs/YJ-P02-L1-key-entry-ui.md)。这项工作目前仅上传任务要求，**界面与可访问地址仍未创建**。仅允许在本机可访问受信 loopback 或平台原生安全凭据入口操作，禁止公开无认证 URL、聊天接收 Key 或存盘。填入 Key 本身不触发 $0.10 单次 Luna 付费测试，必须明确点击后再走原持久账本。原 L1 的 OFFLINE_PASS/LIVE_BLOCKED 证据不变。

## YJ-P02-L1 当前交付

从任务提交 `98d2883` 接续。单次适配、当日预算、持久防重及原会话合成回合均已通过。真实调用在检查密钥及项目权限时停止，状态 LIVE_BLOCKED，实际与可能发送均为 0。同机后续预检及账本路径见[报告与回执](reports/YJ-P02-L1-luna-text-smoke-report.md)。

## 归档 · L1 任务准备

- 道主已确认具有 OpenAI API Key，并同意将 **GPT-6 Luna 单次文字测试**的本次预算上限设为 **USD $0.10**。模型固定 `gpt-6-luna`，最高 1 次 Responses API 文本推理，使用**开发自编合成酒馆**，**不批准图片/私人角色卡/万卡阁或世界书原文外发**。成功、失败或结果未知都停止，不自动重试。
- 已在 `codex/yj-p02-openai-adapter@7f0d9d454886c6021a876cd3a8c9bcfda99404e9` 之上建立独立 `codex/yj-p02-l1-luna-text`，交付[完整 YJ-P02-L1 任务书](task-briefs/YJ-P02-L1-luna-text-smoke.md)。本次**只有任务书及交接材料**，业务代码、离线新测试及真实 API 调用均 NOT_RUN。
- 先检查本机受信进程是否有 `OPENAI_API_KEY`（只返回是否可用，不读取/输出其值），核对官方 Standard 价、输入≤8000 tokens 与输出≤1200 tokens，使用 `store:false`、`reasoning.effort:none`、禁 SDK 自动重试、持久化 one-shot 发送额度。无法保障门禁即 LIVE_BLOCKED，不用其他型号顶替。
- 成功必须先由九霄存成 completed-history，再读回映界提取结果；原件与图片 API 请求次数维持 0。YJ-13 LOCAL_DEMO_PASS、P01 OFFLINE_PASS 和已有两个项目 main 不动。P02 图片生成、参考编辑、纠错替代与生产仍未获放行。

## YJ-P02 最新接续：OpenAI API 已选，适配任务书就绪

- 道主已选择**使用自己的 OpenAI API 账户**作为映界文字及图片真实服务供应商；这一决定不等于已授权具体付费调用、参考图外发或供应商留存/审核条款。ChatGPT 订阅与 API 的账单/额度仍须分别检查。
- 已核对 `codex/yj-p01-real-service-readiness@2caab0d92059d77097af5a4e6859f56e51516c99` 的远端 HEAD、[P01 报告](reports/YJ-P01-real-service-readiness-report.md)、离线 7/7、三轮本地 fake 及 YJ-13 原回归 21/22→22/22。本轮未在用户 Windows/PG/Chrome 环境独立重跑测试。
- 从 P01 成果建立 `codex/yj-p02-openai-adapter`，上传[OpenAI 文字/图片专用适配与安全放行任务书](task-briefs/YJ-P02-openai-adapter.md)。候选文字为 `gpt-6.2-sol`，候选图片为 `gpt-image-2.6-sunburst`，均需核对项目访问与费用，**尚未冻结型号**。Images API 的生成、编辑协议依据 2026-11-21 官方文档核查。
- **本轮只创建任务书和交接记录，P02 业务代码、合同/供应商 live 联调及任何真实 API 调用均 NOT_RUN。** 下一名 Codex 可先实现禁网 adapter、PG 发送前门禁和本地 mock HTTP 对照；没有具体外发许可、预算、模型访问与实时请求授权时不得联网请求 OpenAI。
- YJ-13 `LOCAL_DEMO_PASS` 与 P01 `OFFLINE_PASS` 不变；纠错替代 `contract-adapter-required`、独立人工审图、手机真机及生产仍为未验证。

## YJ-P01 当前交付

**YJ-P01 OFFLINE_PASS，真实试点 LIVE_BLOCKED。** 原角色卡在合成数据上完成生成、参考编辑和保守留空；受信授权、预留上限、信息过滤与 unknown 重开防重已通过离线检查。 离线实现提交 `ec0196e`。纠错替代仍为 contract-adapter-required。仅在道主确认供应商、素材用途、上限、审核留存和真实调用授权后另起 P02。[复跑命令及证据](reports/YJ-P01-real-service-readiness-report.md)

## 归档 · P01 开工前准备

- 已核对 YJ-13 远端完成提交 `codex/yj-13-local-demo-closeout@2b54c28e8e587e05311b957c5437024c6ecb4271`，读取[本地报告](reports/YJ-13-local-demo-closeout-report.md)、最终隔离集群回归 22/22 ×2、限流复现记录、35+2 轮合成试玩与[运行手册](local-demo.md)。本轮没有独立在用户 Windows 环境运行这些命令，保留当次执行证据的界限。
- YJ-13 为 **LOCAL_DEMO_PASS**，仅保证现有合成故事、三张原 PNG 和本地 mock 的原型。真实文字服务、图片生成/参考编辑 API 和其费用/审核能力仍为 NOT_RUN；纠错替代请求仍需要独立身份契约；手机真机与生产均未验证。
- 已从固定 YJ-13 提交创建独立分支 `codex/yj-p01-real-service-readiness` 和[完整 P01 离线准备任务书](task-briefs/YJ-P01-real-service-readiness.md)。本轮只做接入面、权限/素材外发/费用门禁的任务准备；**P01 业务实现、测试与真实供应商请求均未执行**。
- 下一执行者在一个 Codex 会话中核对九霄文字模型 `CardModel`、映界 `ImageTasks` Provider 接面与历史 unknown/纠错独立身份；未选供应商、没获用户明确批准时只能运行合成 fixture 和离线适配。不得试探收费 API，不把密钥或私人图文写入 GitHub。

## YJ-13 当前交付

**YJ-13 LOCAL_DEMO_PASS。** 完整隔离回归连续 22/22、22/22；原角色卡 35 轮、第二会话 2 轮，已实测启停、回退和 14 表配对恢复。 [启动与回退](local-demo.md) · [回执索引和未验证条件](reports/YJ-13-local-demo-closeout-report.md)

## YJ-13 开工前的历史复核

- 已核对 `codex/yj-12-recovery-terminal@022d20a0a792ff52b9acfb9fa471c991b5e63755` 的远端 HEAD、[运行报告](reports/YJ-12-recovery-terminal-report.md)、[真实回归记录](reports/evidence/YJ-12/regression.json)与独立恢复代码。**本轮没有在用户 Windows/PG/Chrome 上重新执行测试**。
- 原报告确认断网反馈与撤权后的同 UUID 核对、waiting/unknown 恢复、停写 `pg_dump/pg_restore` 及私有原件核查、Chrome 桌面/移动视口的定向通过。**但同一代码综合先 22/22，随即 18/22，四组在 `/api/auth/code` 返回 429，后续断言未执行。此项不能标记为稳定回归 PASS。**
- 九霄固定上游认证源码有真实的 per-IP 每小时验证码请求配额、per-email 及全局上限；与报告限流现象一致，但**尚未读取本次限流计数证明是哪一层触发**。YJ-13 以隔离合成测试环境为首要任务，禁止关闭生产认证限流或无限重试。
- 已从 YJ-12 完成提交新建 `codex/yj-13-local-demo-closeout`，提交[完整执行任务书](task-briefs/YJ-13-local-demo-closeout.md)；本轮只做任务书与交接，**YJ-13 业务代码、PG/HTTP/Chrome 实机和连续试玩均 NOT_RUN**。
- YJ-13 应先验证完整回归连续可复现，再进行原角色卡 30–50 轮合成连续试玩、可复现演示入口/回退以及恢复复核。即使本地 LOCAL_DEMO_PASS，真实模型、独立图像审核、纠错替代生成、真机及生产仍保持未验证/阻塞。

## YJ-13 接续

已在普通角色卡页验证断网反馈、撤权后的回执核对、未知请求防重，以及停写后的 PostgreSQL 和私有原件恢复。YJ-13 可从本地模拟连续试玩接续。[运行报告、命令与回退](reports/YJ-12-recovery-terminal-report.md)

沿用 `codex/yj-12-recovery-terminal` 的实际最新提交。保留 YJ-11 审阅流水、YJ-12 回执查询和按账户/会话保存的命令摘要。恢复前一并核对授权来源快照、14 张投影表及私有原件，先只读复核 unknown。正式供应商、真机和生产恢复各需独立验收。

## 归档 · YJ-12 开工材料

- 已核对 `codex/yj-11-image-history-corrections@4ea1f354181216a7fcfc7833a898f9e02f2630bf` 与[原运行报告](reports/YJ-11-image-history-corrections-report.md)、[回归回执](reports/evidence/YJ-11/regression.json)。原执行记录有契约 10/10、综合三次 20/20、11 轮合成历史与 6 次本地 mock；本次未在 Windows PG/Chrome 环境重新运行。
- 从 YJ-11 成果创建 `codex/yj-12-recovery-terminal`，已提交[完整 YJ-12 任务书](task-briefs/YJ-12-recovery-terminal.md)。**此轮只创建任务书和接手文档，YJ-12 新代码、断网实验和备份恢复均 NOT_RUN。**
- 定向审阅发现：反馈接口先核验目标再查询已提交同 UUID 命令，浏览器刷新又可能丢失只存在 useRef 的命令。YJ-12 须对“反馈已提交、响应丢失、随后图片撤权”做有权限且不重复的恢复，并防止旧账号/会话借回执取得原件。
- YJ-12 还应验证等待/未知的发送归属，账号切换和迟到、前端离线与窄屏，以及合成测试 PG + 私有原件共同恢复。真实图片 API、独立人工审图、生产和手机真机仍未验证。纠错替代仍 `blocked:contract-adapter-required`；不绕过唯一任务约束。

## YJ-12 接续

使用 `codex/yj-11-image-history-corrections` 的实际最新提交。图片历史按本会话已保存正文修订分页，反馈命令与任务请求分别去重。保留 `yingjie_history`、原任务表及原件目录，也保留预设撤下检查。YJ-12 应验证断网期间的反馈回执恢复、真机切换账户、旧请求乱序与长期备份恢复。仅在扩展受信请求契约后接入纠错替代。真实服务、独立人工审图与正式部署仍为 NOT_RUN。[运行报告及复跑说明](reports/YJ-11-image-history-corrections-report.md)

## 归档 · YJ-11 开工准备

- YJ-10 完成分支 `codex/yj-10-trigger-consistency@95cb7a9145f914c2b72196730891a46e215ed5af` 已核对远端。读取[运行报告](reports/YJ-10-trigger-consistency-report.md)、[14 轮证据](reports/evidence/YJ-10/run.json)、[19 组回归记录](reports/evidence/YJ-10/regression.json)和历史关联/审阅关键源码；**本次没有在 Windows 本机复跑测试或调用模型**。
- YJ-10 执行记录：14 轮内 5 个视觉触发候选、4 次本地 mock 发送；五人场景收到错误三人图后审阅拒绝，两轮交谈未补发；综合回归最终两次 19/19。曾有 09 的一次并行超时，本轮 7 次未复现，原根因仍未证实。真实模型与独立图片 API 均 NOT_RUN。
- 已从 YJ-10 完成提交建立 `codex/yj-11-image-history-corrections`，上传[完整 YJ-11 任务书](task-briefs/YJ-11-image-history-corrections.md)。重点是本会话图片历史、安全浏览、追加式反馈与审阅纠错、保留原任务和资产证据、受控替代图；现有 `task.event_key UNIQUE` 不允许偷偷复用原任务身份派发。
- **YJ-11 业务实现、真实 PG/HTTP/Chrome 新验证均未执行。** 下一执行者使用同一个 Codex，先检查实际 HEAD 和工作区，按任务书编码与实测；不得修改两个项目 main、万卡阁或未经许可调用真实供应商。

## 归档 · YJ-10 交付时的接续条件

YJ-10 本地实现与验证已完成。原普通角色卡 14 轮共 4 次模拟发送，错图被拒后连续两轮交谈均未重发。最终两次综合回归各 19/19，真实模型调用 0。接续分支 `codex/yj-10-trigger-consistency`，实现提交 [66a22e89](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/66a22e89154568071d0c7ffbd629df8f495d8843)。按鉴权 scope 关联 choice、task、attempt、asset。旧行可能没有触发审计；同一 SHA 的两个资产可能有不同目标、审阅和纠错结论。回看历史、用于当前图和用于编辑需要分别核权，未知发送沿用原尝试。真实模型、独立标注、真机和生产挂载保留 NOT_RUN。[详细报告与回退](reports/YJ-10-trigger-consistency-report.md) · [逐轮证据](reports/evidence/YJ-10/run.json)

## 开工时记录 · YJ-10 任务书就绪

- YJ-09 最新远端提交已核验：`codex/yj-09-revisit-continuity@cabd3f1b7229f10c4470c5b847a187143b291026`。本次读取其源码、65 段语料证据、25 轮回执、报告及间歇性超时记录，未独立在 Windows/PG/Chrome 环境复跑。
- 已从该提交创建 `codex/yj-10-trigger-consistency` 并提交[完整执行任务书](task-briefs/YJ-10-trigger-consistency.md)。**YJ-10 业务代码与测试 NOT_RUN**；只完成开工准备和接续文件。YJ-09 原成果分支、映界 `main` 和九霄上游不改。
- 任务优先级：剧情是否值得新图、普通交谈不反复生图、可见画面/编辑参考/审阅资格三层分离；世界书未揭示信息不得进入图片；未知地点、含糊离场、撤权、旧请求等待或结果未知时保守处理。
- 原 YJ-09 65 段合成对照为 39 正确采纳、0 错误采纳、26 放弃判断；最终综合两次 14/14。中途一次并行 YJ-08 等待超时的根因没有证实，YJ-10 应保留并按风险定向复查；真实模型和图片 API 调用仍为 0。
- YJ-11 历史/纠错要消费 YJ-10 的可解释审核理由；真实模型、私人语料独立标注、图片供应商、生产发布及手机真机仍后置。接手 Codex 先核查实际分支 HEAD 和未提交成果，不强制 reset。

## 当前接续点 · YJ-10 可开始本地验证

YJ-09 已完成本地工程交付。原普通角色卡 25 轮同一行动，东/西村同名异地、改名复访、含糊离场后隐藏与完整调查恢复、双版本 PG 重放均有逐轮回执。65 段合成对照中新版正确采纳 39、错采 0、放弃 26。YJ-10 可接入关键事件、当前图片适用性和可知范围审计。[实现与逐轮回执 ebfb5e06](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/ebfb5e06193117feef0ea884bcd99c3ae50a4e5e)。接续分支 `codex/yj-09-revisit-continuity`。部署或供真实用户切换前，需独立语料、素材审阅和历史发送账本对账。真实模型与图片 API、生产和真机保留 NOT_RUN。[报告、命令、回退与证据](reports/YJ-09-revisit-continuity-report.md)

## 开工时记录 · YJ-09 任务书准备完毕

- YJ-08 固定成果分支 `codex/yj-08-first-play-integration` 的远端 HEAD 已只读核对为 `00c42157e4066565eb9d5d5a140b78188ebe0b81`。已读取[工程报告](reports/YJ-08-first-play-integration-report.md)、[逐回合回执](reports/evidence/YJ-08/run.json)、提取器源码及代表性测试；**本轮没有在用户 Windows 环境重跑测试**。
- 原记录显示：13 轮九霄已保存合成正文、规则对照 24/24、额外散文 4/7 一致且 3/7 放弃判断、契约 10/10、综合检查 12/12；图片/文字真实模型调用均为 0。原标签由同一开发会话编写，不是独立盲评，更不能当作真实玩家语义正确率。
- 已从 YJ-08 最终提交新建 `codex/yj-09-revisit-continuity`。[YJ-09 完整任务书](task-briefs/YJ-09-revisit-continuity.md)重点处理含蓄人物离场、只剩某人、间接昼夜灯光、同地点别名和跨地点复访、未知画面资格与版本化安全重放；**本次只准备任务书和交接，YJ-09 业务代码及测试均 NOT_RUN**。
- 02/05 的独立真实后端图片 API 仍 BLOCKED / NOT_RUN；YJ-09 可用已有合成资料、原三张 PNG 和 PG/Chrome mock 先做定向开发。真实文本模型、独立人工语料、生产挂载、移动真机仍需后续单独验证。继续由一个 Codex 使用独立任务分支，勿修改九霄 main、映界 main 或万卡阁。

## 当前接续点 · YJ-08 本地首段游玩已完成

分支 `codex/yj-08-first-play-integration`，基线 `5562e42233cb0d5bcaeb1179eb9aa02bfcd9fa4f`。已从 GitHub 回读并核对实现提交 [c6b7981776e2579e0fe241ecd40dbad0095de995](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/c6b7981776e2579e0fe241ecd40dbad0095de995) 和整树。本次交接提交随后更新报告、看板和入口。后续读取本分支最新 HEAD。

- 原普通角色卡页面使用已保存正文及受限规则，主会话 13 轮同一玩家行动。通过预设、复用、参考编辑、生成、跳过，以及失败、关图、复访、刷新、损坏、撤权、迟到及结果未知验证。[报告与命令](reports/YJ-08-first-play-integration-report.md) · [逐回合回执](reports/evidence/YJ-08/run.json)
- 规则对照 24/24；另外 7 段散文中 4 段一致，3 段放弃判断。本地运行使用合成文字及图片服务。契约 10/10，综合检查 12/12。真实模型和真实图片 API 调用均为 0。
- 下一项 YJ-09 可扩展连续人物变化、别名与重访的人工对照和重放验证。接入真实模型前需要获准语料或模型/认证；真实图片服务另需获准 API、额度、参考编辑与回执协议、审阅入口。生产挂载及真机未验。[提取、选择与回退说明](../packages/first-play/README.md)

## YJ-07 完成本地交付时记录

分支 `codex/yj-07-worldbook-assets`，接手基线 `bd2f552ba0c0480202c4366a92f0d95d4cb117f8`。已核对本地及远端实现提交 [da97633de7c83d0b743d8e5766cb2317867a2cea](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/da97633de7c83d0b743d8e5766cb2317867a2cea)。九霄固定上游工作树干净。此后的报告提交仅增加接续资料，下一次工作从分支最新 HEAD 开始。

- 普通会话三类世界书来源各自可追溯，配图授权固定到当前会话及导入版本。旧会话保留全局世界书快照，受信匹配使用稳定地点与视觉版本。预设通过原件和审阅核验后才可显示，撤权/损坏后旧下载地址返回 404。
- 0.1.1 契约 10/10，PNG 探针 3/3，综合检查 9/9，原 05/06 九步流程通过。07 预设流程无图片任务或供应商调用。全部世界书和剧情为合成样例。[运行报告](reports/YJ-07-worldbook-assets-report.md) · [脱敏回执](reports/evidence/YJ-07/run.json)
- [YJ-08 接续任务书](task-briefs/YJ-08-first-play-integration.md) 已就绪。可先做已完成正文的提取对照和统一画面选择；真实模型、独立图片 API、生产权限和真机仍待验证。

## YJ-07 开工时记录 · 2026-11-20

- 从 YJ-05/06 整合成果 `d9d94833d97568dc25fb55fe8778289bee1e6f0d` 建立 `codex/yj-07-worldbook-assets` 独立分支。本次只编制任务书，**尚未执行 YJ-07 业务代码或测试**。
- [YJ-07 完整任务书](task-briefs/YJ-07-worldbook-assets.md) 要求一个 Codex 在已有文字/图片联合原型上，安全读取当前会话有权使用的世界书、匹配稳定地点与获准预设图片，并验证无匹配/不适用/撤权降级。先保留 YJ-05/06 的九步模拟联调基线，不重复调用真实图片模型。
- YJ-07 完成后由同一执行助手明确 YJ-08 可以执行的子项和受阻项；后端图片 API、真实自由文本提取、正式宿主挂载与手机真机仍为未验证。执行时读取远端实际 HEAD，不用历史固定提交覆盖后续更改。

## YJ-05 + YJ-06 当前接续点 · 2026-11-20

- 分支 `codex/yj-05-06-integrated`。从 YJ-04 完成提交 `ccd50472c424607991e43667ba998129320105a6` 接续，实际实现提交 [59cf8756](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/59cf875649c9b676f59c63280bbc54b602d6b5c3)。两个原任务书分支保留。后续接手请读取整合分支最新 HEAD。
- 05 的持久任务、审阅归属和跨进程恢复已完成本地验证；06 已挂载九霄独立副本的普通角色卡页面。联合浏览器用例以固定文字和三张旧图走通九步，含关闭、失败、刷新、会话切换及迟到。契约 10/10，PG 与浏览器 6/6。原图探针 3/3。[05 报告](reports/YJ-05-image-tasks-report.md) · [06 报告](reports/YJ-06-ui-report.md) · [复跑命令](../packages/image-tasks/README.md)
- YJ-07 对接授权后的地点和视觉版本、获准世界书与可审阅预设资产。YJ-08 对接真实文字提取、画面决策和经批准的供应商、宿主及审阅入口。独立图片 API、费用、真实模型、真机、生产挂载均保留未验。

## 启动时指示

用户已要求开始，创建独立映界仓库并上传现有计划。草案0.1作为工作基线；暂定项和后置事项保持原状态。

## 当前工作

- YJ-01 已在 `codex/yj-01-runtime-baseline` 完成本地工程验证。九霄选用 `cd25360c7929e10f8b2b0fad342fedd943d4f323`，独立角色卡在刷新后继续提交，数据库留存修订 1、2。首批候选接入点为鉴权后的已完成历史。见[运行报告](reports/YJ-01-runtime-baseline-report.md)。

- 已完成需求、任务、并行分工、技术框架和上游核查记录的文件整理。
- 已补充独立仓库边界、启动授权与第一项任务书。
- 远端仓库：[quakhiak34568-lang/Nine-cloud-Yingjie](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie)，私有，默认分支 `main`；已通过GitHub元数据核实。
- 首批15份规划和协作文件已提交，初始化提交为[6ebf0b0](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/6ebf0b0a2c2dd4b3309ed3456dde0648519b2699)，核验回执提交为[8ed270a](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/8ed270ab4219ed9e8eca93d787364886827d1237)。
- 编制开工任务书前已再次读取main，确认其为8ed270a，远端15份文件与本地内容逐一一致。此后增加开工任务书和接手索引；核验方法见[验证记录](verification.md)。
- 开工前已交付[完整开工与接续任务书 YJ-START-01](task-briefs/YJ-START-01-project-kickoff.md)。映界业务实现尚待后续任务。

## 当前断点 · 2026-11-20

YJ-02 成果分支 `codex/yj-02-image-capability` 已核对到 `13ac86a0c4a130780123cb5ed1768db6c5b43603`。它承接 `84394958f4fd0dc0872d52af8dc9879fc3613a28`。Codex 工具真实返回三张酒馆图，人员依次为 3、5、5。复访从磁盘恢复五人图，随后亮灯编辑继续使用该图。调用、原图、参考关系、离线故障记录和复跑方式见[图片能力报告](reports/YJ-02-image-capability-report.md)。

本次已读取记录与脚本，并在 GitHub 固定提交的原图展示页逐张核对人物及主要布局，支持本批工具级样例结论。本次未重新调用图片工具、未重跑 probe.py，也未独立重算 PNG 的 SHA-256。完整范围见[YJ-02 证据复核](reports/YJ-02-evidence-review.md)。

## YJ-03 已完成 · 任务分支交接

- 实现提交 [5463c96](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/5463c96eae5996a69bcc61b5887c6c3d50f8b3e9) 位于 `codex/yj-03-shared-contracts`。接手起点为 `e0b16bc`。继续从任务分支最新 HEAD 取成果。
- [契约 0.1](contracts/visual-contracts-v0.1.md) 和 [包入口](../packages/contracts) 是后续模块的共用格式。[验证报告](reports/YJ-03-shared-contracts-report.md) 给出上游源码映射、命令、正反例和未运行项。
- 原执行报告记录离线冻结安装、编译、8 组 C01–C12 检查和三张原 PNG 校验通过。角色卡历史、合成酒馆及原生回合分别建模；普通对话与无变化复访可复用，傍晚编辑沿用五人图。
- YJ-04 可接角色卡已完成历史与地点持久化；YJ-06、YJ-07 可消费样例与地点身份。YJ-05 可开发通用结果处理，独立后端图片 API 及真实供应商能力仍为 BLOCKED / NOT_RUN。

复核时 `main` 为 `62f3260fc391ea10349bd792c1c77875e76665c7`，尚未包含任务分支的全部成果。本轮不合并 main、不修改九霄上游。YJ-01 的[限定范围复核](reports/YJ-01-evidence-review.md)继续有效。

## YJ-03 复核修补与 YJ-04 接手（开工时记录）· 2026-11-20

当前接续分支为 `codex/yj-04-scene-state`，从 YJ-03 最终提交 `7d68284e95754f06e853123ac3c719788266ae0a` 建立。定向修补提交为 [e5d6cf2](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/e5d6cf2e73dc5131209f9793677e3eebf24a7c73)；本节与任务书会在其后提交。接手时读取远端实际 HEAD，不用固定 SHA 覆盖后续成果。

- 修复编辑入口接受“同视觉版本、不同可见事实”，以及角色卡 UUID 大小写拆分事件/请求身份两个可复现缺口。包升级为 `@yingjie/contracts@0.1.1`，交换格式仍为 `0.1`；原图片和原测试不改。
- 本次独立通过：原锁文件安装、修补前后编译、新增 2 组回归、原来源映射 1 组。原图字节和全量原测试本次 NOT_RUN，不能把原报告的 8 组通过算作本次重跑。见[复核报告](reports/YJ-03-evidence-review.md)。
- [YJ-04 完整任务书](task-briefs/YJ-04-scene-state.md)已准备。先在完整副本复跑全部 10 组契约检查，然后实现真实已保存普通角色卡历史读取、稳定地点身份、变化继承、持久化、分页、重放和重启恢复。
- 地点主键不包含每轮 key/revision；新一轮没有提到旧人物，不自动视为离开。没有足够事实时明确未就绪，不伪造可见状态。
- YJ-04 状态业务实现尚未执行，不需要等待图片供应商入口。
- YJ-02 后端准备使用独立分支 `codex/yj-02-backend-readiness`。本轮交接更新时，远端已推进到 `340c8bfb2cafe01be994b0d0ce77829b6274c7b7`；[补充报告](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/blob/340c8bfb2cafe01be994b0d0ce77829b6274c7b7/docs/reports/YJ-02-backend-readiness-report.md)记录离线请求准备与本地 mock 已完成，真实后端仍 BLOCKED / NOT_RUN。本轮只登记新提交并读取报告，未复核或复跑该批实验。
- 02 补充实现仍消费 0.1.0；如需共用契约修补，可单独接入上述 0.1.1 补丁提交，随后复跑该分支的契约和准备检查。不要将整个 04 分支合入以覆盖 02 的交接记录。

## YJ-04 已完成 · 当时接续点

- 任务分支 `codex/yj-04-scene-state`，起点 `6cf460e`。实现提交 [a8b33d4](https://github.com/quakhiak34568-lang/Nine-cloud-Yingjie/commit/a8b33d4cfb50dcbea0d1b411008a3360e1810421) 已核对远端。后续取本分支最新 HEAD。
- 在完整副本复跑契约 10/10；状态验证 3/3。已通过真实本地 HTTP 和 PostgreSQL 读取普通角色卡已完成历史，并独立验证合成酒馆五人复访、事务中断、竞争、分页和进程重启。[报告与未验证项](reports/YJ-04-scene-state-report.md)
- YJ-06、07 可从[状态入口](../packages/scene-state/README.md)消费。YJ-05 通用工作可继续；独立后端 API、自由文本提取、生产挂载及端到端出图仍待对应阶段落实。

## 保留未决

费用细节、多人范围、素材准备安排、密钥保存方式、正式验收、具体模型和图片规格继续保留原状态。
