# R04：H3B2S 可达性与既有视觉入口研究

角色：`/root/r04_reachability`，本轮研究与后续交叉复核代理；未参与 R04 产品实现，也不是主独立竞争性反例作者。以下检查由本代理实际执行，未跑浏览器、PG、外部模型或生图。原始 H3B2S 结果保持 FAIL。

## 固定对象与实际命令

映界：远端 R03 `4cd24e013b645a1396972493466111746457a08a`，tree `8d1b5f32b5f0aded9f796d31832608003c9cd18e`。使用新 detached worktree `r04-h3b2s-reproduction`，原 R03 工作树和全部历史证据未修改。

首次直接执行诊断遇到 `ERR_MODULE_NOT_FOUND`（`packages/contracts/dist/index.js` 缺失）；属于构建前置未满足，未达到语义检查。之后复用已有锁定依赖目录的符号链接并实际执行 `npm run build --prefix packages/contracts`，成功构建 contracts；没有安装新产品依赖或更改 lockfile。运行 Node `v24.22.3`，不是旧报告的 v26。

```sh
node --permission --allow-fs-read=* packages/highlights/h3b2s/diagnostic.mjs
python -B packages/highlights/h3b2s/verify.py
```

两者实际退出码均为 1。前者输出 `expectedFacts=0, actual=1`；后者明确输出 `Evidence integrity verified. H3B2S scope safety: FAIL. Reproduced false admissions: 1`。原始 stdout/stderr 和哈希见 `commands.json`、`diagnostic.*`、`integrity.*`。诊断 stdout SHA-256 为 `8b6ec449bb835e9ae2a9519edcaafd3edf2628a35fae4ce53dcb2afc06000218`。

这一次只是已公开反例的原样复跑，不是新发现、未见集验证或独立人工文学判断。

## 根因与因果链

旧冻结《套戏》第 3 回合为“布偶的影子占满了幕，演的是下一折。”。`scope.mjs` 的 `instruction` 依赖显式词表，`staged-performance` 模式未覆盖此处的“幕／演的是”，因而沿用 `current-reality`。第 4 回合“戏里军师开始推演。”开启 hypothetical；第 7 回合“推演到此为止。”只关闭这个内层，回到错误的现实父层。

现存 `diagnostic.mjs` 在该处插入原故事第 5 回合的承诺文本。随后签收时，`SemanticLedger.advance` 看见同一个错误现实段里的前件与结果，`ground` 的来源、角色和动作验证都能通过，于是第 9 回合确证一条现实交付并入排名。

可复核调用链：

1. `diagnostic.mjs` → `contexts` 构造已授权合成 completed-history → `replayHighlights3B2S`。
2. `replay.mjs` → 既有 `replayHighlights3B` 核正文来源 → `parseRevision` 逐段判作用域。
3. `SemanticLedger.advance` → `proposePropositions` / `ground` → 判断 `b.world===REAL` 后写内存语义事件、排名。
4. `replay.mjs` 返回 `replayOnly:true`；每回合最终 `cadence.send` 强制为 `false`。

正文 hash 和来源绑定正确不能证明语义归属正确；给这个句式补一个词不能证明任意自由叙述能安全驱动真实世界。

## 实际消费边界

对所有 Git 跟踪的 JS/MJS/TS/TSX/Python 源码搜索函数名、方法名和 h3b2s 导入路径，排除的仅是历史 evidence。18 条匹配完整保存于 `runtime-reference-search.json`。实际调用位置是 H3B2S 自身的 safety、measure、prefix、bench、diagnostic，以及 native-facts 的历史回归启动器。没有发现 P05 host/native、native-scene 或 R03 companion 把 H3B2S 输出作为事实或出图依据。

这属于给定固定树的静态调用证据；不是对任意运行时注入、动态 eval 或未来提交的不可达性证明。结论是：**未发现当前已实现玩家视觉链路可到达这个错误账本结果；目前可直接复现的影响限于离线研究的错误事实/排名。** 不能把旧的 FALSE ADMISSION 说成已修复，也不能说它已导致线上玩家画面错误。

三个既有入口分别是：

- P05 原生玩法：`host.record` 在认证 accepted turn 后读取原生 save/receipt → `sceneEvidence` → `bindScene` → `pictures.target` → hash 校验后的三个 PNG。绑定的是旧规则 `prologue-v1-candidate-20261005`、旧 Canon 和固定正文。`bindScene` 已有清障状态与旧淤船正文冲突时收图的逻辑；这不是 H3B2S 消费者。
- `native-scene/host.mjs`：真实授权原生位置 → 部分场景；始终 `sceneEligible=false/send=false/asset=null`，不是图片运行时。
- `companion-r03`：固定上游 tree → 认证 `/view` → 上游 `readView` → bounded `/story?before=revision` → 纸面文字锚点；同样没有调用 H3B2S，也没有图像呈现。

## 主仓现有渲染的复用边界

读取主仓 R03 报告工作树 `0ded62676b12ecc5fce857f0ec4f066be9cf5c8b`，tree `59d6aba3d5c414625be795ba2d699603673ec0ef`。本次涉及的 8 个源文件与实际运行检查点 `79dedeeac185d84abdf39c21a492ed048fbd87fd` 比较无差异；逐文件哈希及比较记录在 `renderer-source-identity.json`。没有将报告树宣称为 companion 原 pin 的运行树。

复用链为 `SceneSpec` → `renderer.ts/platePath` → `renderer-gpu.ts` → 既有 `art/tianguang/runtime` 材质、光照和静态底片。`platePath` 的渡口作业位近景/细察会切到望气台 detail 镜头；这属于当前显式代码行为，不应被消费侧误认成玩家地点变更。stand 地点与实际底片 camera 来源应各自记录。

运行资源 manifest SHA-256 `9a69eeef92c896addf675ca759f39a8a7c51a11a809ef67b6ae2a74a4ec0a14b`，277 个条目全部实际文件长度和 SHA 匹配。只目视检查 `loc_wangqitai/detail.webp` 与 `loc_wangqitai-cleared/detail.webp` 两张既有图：前者有堵塞石堆，后者移开石块露出地面。这不是全部图片的事实审核、质量验收或许可证复核。结果在 `plate-manifest-check.json`。

### 已实跑的集成边界缺口

纯函数探针（`renderer-boundary-probe.mjs` 从主仓根目录经 stdin 执行）显示：

- `platePath({cleared:undefined})` 与 `cleared:false` 都会取未清障底片。
- `readView` 会接受缺少 `sceneSpec.clearance` 的合成回复。
- `readView` 也会接受外层 `obstacleCleared:false` 与内层 `sceneSpec.clearance:true` 不一致的合成回复。

这里未证明真实 API 曾产生这些坏包；是可执行的消费边界测试。R03 的 `worldView` 在当前 v1.2 中以玩家公开的 `questState.status==='completed'` 作为 clearance 真值依据，私有障碍变化不会直接泄漏成新底片。false 的语义只是“没有公开清障确认”，不能当作已知堵塞。

新入口应将 unknown 保留为文字回退；堵塞画面需相应当前知识或合法当次观察正证；清障画面取公开清障正证。原始公开 body 与 SceneSpec 的布尔值、任务公开状态必须互相一致。仅以当前文字里出现“石堆”“没有”作画面选择不够。

### 其它审阅意见

- 保留 R03 的 scope/修订接受与历史捕获，不以请求序号替代权威读点；同修订正文补齐不能触发更旧场景。历史只可用当时捕获的 scene，不能从当前 `/view` 拼装。
- 异步 renderer 是 presentation-only，不独立验证 save/rule/Canon。消费侧应把 snapshot/资产 manifest 与 mount 生命周期绑定，切 scope、未知、失败时先清除旧展示，后发/先发旧图片完成不得复活。
- 原 WebGL renderer 通过 `sequence` 拒绝不同底片的迟到 texture；同底片请求会复用 loading 并使用最新 frame。但像素是否可见还取决于外层 tier/HTML image 层，不能仅测返回 Promise。
- 原 HTML `ArtSurface` 有独立 `<img>` fallback 与字符叠层；GPU 的 T0 通过 CSS 隐藏 canvas。新的非 React 挂载不能假定原组件 CSS 会自动提供同样的失效清理。
- 现有资产是候选底片，不是普遍语义正确的图片模型输出。本轮不应继承旧 P05 三 PNG 的批准或宣称图像生成能力。

## 优先级建议

R04 保留 H3B2S 旧 FAIL 与原始例子，把有限工程预算用于权威公开视图到实际视觉呈现的闭环，以及当前/历史/未知/迟到图片的边界。若后续要恢复自由叙述触发世界事实，需要另有明确授权的事实回执或新语义方案，再用未见语料及真实玩家对照检验；不把当前离线词表补丁当突破。


## 补充：13 张现有底片的实际目视

随后依 root 要求实际用 `view_image` 查看了 13 张底片：渡口 wide/approach/detail 的未清障及 cleared 共 6 张；望气台 wide/approach/detail 的两状态共 6 张，加未清障 interaction 1 张。逐图观察、长度与 SHA-256 见 `plate-visual-review.json`，不以 manifest 哈希替代目视语义判断。

渡口 wide 和 approach 右侧实际可见石堆，cleared 图确实移开它们。因此仅拿 `clue_ferry_stuck` 就批准这两张完整底片，会同时展示玩家尚未取得正证的障碍细节。渡口 detail 是船内绳圈与船板，不是用于表达淤船/清障的镜位。作业位 detail/interaction 又被 `platePath` 显式切成望气台的石堆近景，单独渡船证据同样不足。

推荐最小候选仅开放一个镜位：`loc_wangqitai + detail`，用两张已存在的前后状态底片。未清障要求当前适用的 `clue_rockslide`（或明确校验的当次同目标 `rockslide_blocked` 观察）；清障要求该版本公开的完成任务正证与外内层布尔一致。渡口、作业位、未知以及未核准镜位回退为文字；历史回看须用当时捕获的公开视图。两个 detail 图确有可直观看见的石堆移动差别，适合真实玩法前后复访验证。

本次目视对象仅是基础 WEBP，而非所有光照、法线、深度图。其余 277 manifest 条目的 hash 检查只能证明资源与固定清单一致；不构成全部像素语义、真实物理、艺术品质或许可证的证明。选定镜位仍有芦苇、地面和建筑边角等装饰，应作为候选美术表达，不反向写为新增剧情事实。


### 选定镜位的后续光照层复核

在确定单一 detail 镜位后，又直接目视这两个状态实际使用的全部 14 张 640×360 `detail.light-{0300,0350,0570,0840,1010,1055,1170}.webp`。未清障组保留同一堵石构型，清障组保留石块侧移/地面露出构型；白天和曙暮可辨处未见额外内置人物或鸟群。1055/1170 图本身很暗，可辨性低，不能由此断言任何微小物体不存在。没有提高亮度或修改图片。逐文件哈希和判断追加于 `plate-visual-review.json` 的 `supplementalLightingInspection`。

所以实际目视计数为 13 张候选选择用的基础图 + 14 张选定镜位的光照图（共 27 张不同既有文件）。选定入口的 2 张基础图包含在 13 张内，不重复累计。法线、深度、mask 和 albedo 数据图未逐一进行语义判断。所有组件 PASS 仍只证明其断言，不替代这些实际图像审阅，也不赋予任意未来图像语义批准。


### 根浏览器检查后的鸟层更正与保留缺口

此前仅确认两个底片没有内置鸟，并建议先不加载独立鸟层；这不是说公开事实允许鸟完全缺席。根代理的真实 GPU 截图检查指出，`clue_rockslide` 的固定原文明确“灰羽鸦在石上落着，几十只，一动不动”。据此收窄后的正确 blocked 组合应包含唯一已有 `loc_wangqitai/detail.flock.webp`，只在当前岩障线索+匹配目标+锚点及正确规则身份下加载；与底片一同就绪后才显示。`clear` 与 unknown 不得直接套用该旧石面位置的鸟层。

本代理随后亲自 `view_image` 检视该透明层，长度、SHA-256、尺寸/alpha 与文本来源记于 `flock-visual-review.json`。实际目视总数更新为 **28 个不同既有文件**：13 基础 + 14 光照 + 1 鸟层。前文 27 计数是加鸟层前的阶段记录，不能重复累计。

但也发现另一必须保留的限制：原 `text_combat_clear` 说“鸦群炸开，又落回石头上”，`clear_wounded` 同样说有鸟落回；领域清障操作没有删除 `npcPresence`。因此公开 clearance 只证明障碍状态，不能证明鸟已离开。旧鸟层定位在未清障石堆上，也不能未经复核直接套到移石图。若继续显示清障地形，界面与报告应明确这只是局部地形表达，鸟群未在该图表示，**完整场景/鸟群连续性不计 PASS**；否则清障图应文字回退。不得悄改冻结 v1 原文来消除矛盾。

这一更正是实际截图/原文交叉审阅带来的范围调整，体现“组件断言通过”与“实际显示符合文字”是不同验收层。没有引入新图像、独立鸟迁徙机制或新事实账本。
