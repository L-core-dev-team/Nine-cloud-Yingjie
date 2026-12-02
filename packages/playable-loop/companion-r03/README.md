# R03 只读映界伴随视窗

状态：**UNAPPROVED_INTEGRATION_CANDIDATE**。主仓源码检查点已固定，组件验证与同次真实跨仓旅程已完成。本入口仍是主仓公开视图的消费候选，不是旧 P05、B2、三张图片或 H3B2S 研究的新批准。

## 这条链实际做什么

九霄原生界面提交真实行动 → 已认证 `/api/games/:saveId/view` → **主仓自己的 `readView` 校验** → 映界纸面场景锚点与当回合正文。正文来自 `/story?before=当前修订`。本入口不提交行动、不读数据库、不运行规则重放、不推断私有存档字段，也没有模型或图片派发。

使用现有 `packages/playable-loop/style.css` 的纸面样式。场景只展示上游 SceneSpec 中的地点、时刻、公开清障确认和已授权的事实锚点；锚点是文字预览，没有自造物理坐标。旧三张 PNG 的适用范围仍是原 P05，未在此入口复用或重新批准。

本窗口在成功读取 `/view` 时才捕获该修订的场景。选择旧回合只读当时捕获的场景；未捕获的回合只显示存档原正文。`knownFacts` 留作已知历史，当前锚点必须满足主仓 `currentFacts` 校验。刷新页面后捕获缓存重新开始；历史正文仍可从主仓读取，每次最多读取其最新 100 条窗口，`nextBefore` 保留在诊断中。这里没有新增事实账本或持久历史服务。

## 源码绑定和运行

`candidate.json` 固定的是以下代码检查点：

| 身份 | 固定值 |
|---|---|
| 上游远端参考提交 | `79dedeeac185d84abdf39c21a492ed048fbd87fd` |
| 上游 Git tree | `b02395d4c4136814121cbe17f38a99df57afd04c` |
| 九个依赖源码的摘要 | `sha256:f0bc0822a95fe327f11d148b8b38136ff3b7db83a2c761eb6ca0caac210d1519` |
| 本次实际执行的同 tree 本地提交 | `b6ca59b9e0003203615e504c76c6b8cfd4eb5ac5` |

**复现时必须检出这个精确代码检查点。** 之后即使主仓只增加报告，最新分支的整体 tree 也会改变；不要直接把届时的最新分支交给这个已固定入口。在已有该提交对象的主仓 Git 副本中建立独立工作树，按该检查点的锁文件准备依赖并完成 `pnpm build`，再检查身份：

```sh
git worktree add --detach /path/to/Nine-cloud-r03-code 79dedeeac185d84abdf39c21a492ed048fbd87fd
```

```sh
node packages/playable-loop/companion-r03/host.mjs --inspect /path/to/Nine-cloud-r03-code
```

输出的 `tree` 和 `sourceDigest` 必须与表中值相同。绑定继续标为未批准的集成候选，不改旧 `f1fe6ea` Pin。运行入口要求实际检出树与固定树一致、依赖源码摘要一致、受 Git 跟踪的工作区无修改，并记录实际 checkout SHA。相同 tree 的不同提交元数据不会被误判为不同源码。新一轮若更换源码，应重新验证并另立候选身份，不能为了绕过拒绝而改写本次绑定。

此身份检查证明的是本地供伴随入口复用的源码。`/view` 协议本身不提供 Git 构建证明；实际 API 是否由该源码构建、是否是本次拥有的进程，仍由联合运行器的构建、进程与监听端口证据核验。不要用一个陌生服务的 HTTP 200 代替这层证据。

推荐使用根任务新增的 [`owned-journey.mjs`](owned-journey.mjs) 复跑。它在**同一次 executor/network 中的子进程树**内启动主仓隔离宿主、映界正式候选宿主和真实浏览器；复用主仓的自建 PG、数据库身份校验及监听 IPC 守卫，不接受外部数据库 URL。这里需要预先构建好上述精确工作树，以及本机可运行的 PostgreSQL 原生工具和 Chromium：

```sh
NODE_ENV=test \
JIUXIAO_TEST_PG_BIN=/path/to/postgresql/bin \
PLAYWRIGHT_BROWSER_EXECUTABLE=/path/to/chromium \
node packages/playable-loop/companion-r03/owned-journey.mjs \
  /path/to/Nine-cloud-r03-code /path/to/new-r03-journey-output
```

Chromium 如需既有启动参数，另设 `PLAYWRIGHT_CHROMIUM_ARGS` 为该机器已核验的 JSON 数组。输出目录必须不存在，避免覆盖已有红绿证据。运行器记录实际源身份、选定构建产物摘要、子进程结果和 PG 清理结果；浏览器结果在 `browser/browser-result.json`，总结果在 `owned-result.json`。本执行环境的首次尝试把三个已启动进程分散在不同执行调用中，回环访问失败，停在 **0 检查 / 0 行动**；该次保留为 `SETUP_FAILURE`，不算产品红例。不要在同类环境中用分散的执行调用重现这个网络问题。

仅在已经确认共享同一执行网络、且主仓 API `127.0.0.1:18745`、界面 `127.0.0.1:15175` 均为本次拥有的已构建宿主时，才可单独启动伴随入口：

```sh
NODE_ENV=test node packages/playable-loop/companion-r03/host.mjs /path/to/Nine-cloud-r03-code
```

浏览器在同一个上下文访问 `http://127.0.0.1:15275/`，填入真实 `game-` 加 64 位小写十六进制的存档 ID。也可以打开 `/?saveId=<该存档ID>`。成功核验并切换存档后，地址栏同步该 ID；失败输入与过期响应不改写地址栏，因此刷新仍接续最近成功选择的档。原生动作继续在九霄界面执行。伴随页每 2.5 秒刷新一次，可手动刷新、选择已读历史、返回当前。

会话 Cookie 的名称是 `jx_session`，由浏览器在同一个 `127.0.0.1` host 的不同端口自动携带，无须复制凭据。本宿主仅取一个同名 Cookie，通过固定的两个 GET 路径送往固定 API origin；不接受任意 URL、外部端点、写请求或通用请求头转发，不跟随重定向，不写入或打印 Cookie。HTTP Host、Origin 和跨站 fetch 均有边界检查。每次读取均经过上游授权；被当前会话接受的读取失败会清除页面可见的当前与历史内容；较旧失败不会抹去更新的成功读取。

## 并发与身份

完整身份包含 `saveId / branchId / ruleVersion / canonVersion / canonArtifactHash / upstreamTree`；会话通过宿主随机密钥产生的不透明 scope 区分，Cookie 不出现在 JSON 中。`readView` 同时校验外层投影与 SceneSpec.stand。切换存档或 scope 清除选择与捕获缓存。

同 scope 的当前修订不得下降，顺序依据是响应携带的权威修订。先发请求如果后读到更高修订，仍能推进；低修订迟到响应不能回填旧场景。相同修订的较早请求可以补齐后来保存的正文，但不置换已经展示的较新场景；非空正文和原回执身份冲突则拒绝呈现。持续轮询不会仅因又发了新请求而饿死慢响应。新的读取失败会使当时全部在途请求失效，较旧失败不能抹去更新的成功读取。当前继续前进时，显式历史选择保持原位置；数字修订相同不会导致跨档复用。

## 定向验证

需要本机 Node 支持 TypeScript 类型擦除；本环境为 Node 24.22.3。测试使用实际主仓 `director.ts` 的 `readView`，只调用这一导出，不调用依赖 `import.meta.env` 的 `sceneEnabled`。

```sh
R03_UPSTREAM_CHECKOUT=/path/to/Nine-cloud-r03 \
  node --test packages/playable-loop/companion-r03/test/*.test.mjs \
    packages/playable-loop/companion-r03/independent.test.mjs
```

修后组件结果为 **31/31**：26 项实现者测试、5 组独立对抗探针。包含协议形状夹具、真实客户端代码的最小 DOM 与延迟 fetch、随机 loopback 端口上的真实 HTTP 宿主负例。独立审查曾先得到 **2 FAIL / 3 PASS**：先发请求后读到更高修订，以及同修订晚取得已保存正文，均被旧发起序号门错误拒绝。修后原字节五组重跑通过，再在同五组中扩充失败水位与全部在途失效断言，也通过；重复运行不累加成新的独立案例。

拒绝边界另有直接覆盖：外层/内层 scope 错配、旧或不匹配的规则身份、超前或重复历史修订、缺失/重复会话 Cookie、跨站 Origin、非固定目的路径、写请求和非 loopback 配置。旧低修订响应不能补造历史场景；退休身份不能回流；新授权失败后的旧成功不能复活视图。入口曾在 `PENDING` 状态实际拒绝启动；现在仍要求 `NODE_ENV=test`、固定且干净的代码检查点。旧 P05/B2 没有被迁移或重新批准，H3B2S false admission 仍按既有 FAIL 保留。

### 同一脚本的真实浏览器红绿结果

[`browser-journey.mjs`](browser-journey.mjs) 两次保持同字节，SHA256 为 `0bc2a0f8b163394ffd0521f67936c0afddad2ba45da0e1a03ee86a38f7ec96ed`。真实产品红例完成 **7 PASS / 1 FAIL、6 次 UI 合法行动**：成功切到第二档后地址栏仍指向第一档，实际刷新回了第一档 R5。根任务人工查看截图还发现历史场景仍使用“当前投影”措辞。新增三个 DOM 反例先在修前客户端得到 **2 FAIL / 1 PASS**，再仅修成功选档后的 URL 同步与历史时点文案，原正文和回执没有改写。

同脚本绿色联合旅程得到 **9/9 检查、6 次真实 UI 合法行动、8 张截图、0 页面错误**。仓库各保留红、绿五张精选截图，原始结果 JSON 仍记录当次生成的全部截图名称。覆盖观察渡船、合法清障与重新观察、旧锚点退出当前、捕获历史保留原文、跨地点、刷新后的无快照历史仅正文、第二档切换及刷新续接。`/story?before=1` 在当前 R1 和 R4 都实际验证了包含 R1 且不泄漏更高修订。迟到响应测试延迟的是一份真实已认证 HTTP 响应，释放前后比较了原始字节摘要，没有伪造产品状态。

运行器总结果 `PASS`，自有 PG 的 finally 清理完成。1088 个选定 dist 文件在旅程前后的摘要相同：`44fa8ec6dae381db3791f85a1d7e7200ebfa1844cbf22b2c43b6dd8ea63e7098`；实际主仓源码身份也保持不变。根任务另行人工检视绿色历史和第二档刷新截图，确认时点措辞与刷新目标均已纠正。这一层是实际主仓 UI、认证 HTTP、隔离 PG 和映界浏览器联合验证，与上述组件探针分别计数；未调用模型或生成图片。

## 停止与回退

停止此宿主只关闭它拥有的监听进程；没有数据库或存档迁移。关闭窗口丢弃内存捕获。旧的 Play-P05 / Play-P05-Visual、旧 Pin、旧个人档和历史证据无需改变。
