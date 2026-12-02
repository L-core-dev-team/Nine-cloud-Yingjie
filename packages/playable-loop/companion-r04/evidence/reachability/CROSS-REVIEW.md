# R04 最终局部视觉候选：只读交叉复核

复核者：`/root/r04_reachability`。本人先做 H3B2S 可达性和底片研究，再审阅本轮产品；没有修改 R04 产品源码，亦不是 `/root/r04_independent` 的竞争性反例作者。此报告不声称人类盲审、正式批准或独立浏览器/PG 验收。

## 复核对象

源工作树 `Nine-cloud-Yingjie-r04`，当时 HEAD 仍为基线 `4cd24e013b645a1396972493466111746457a08a`，两处 R03 修改及 R04 新目录尚未提交。精确复核对象以 `crossreview-source-identity.json` 所列逐文件 SHA-256 为准，不能把基线 HEAD 冒称已含候选。最终归档时需将这些文件与候选树比较。

已逐段读取：R04 `policy.mjs`、`host.mjs`、`build.mjs`、`visual-controller.mjs`、`client.mjs`、`page.css`、candidate、root 的 `owned-journey.mjs`，以及改动的 R03 adapter/client。主仓对应源码未改。

最终范围是一个镜位：望气台 `detail`，25 个固定资源 = 两种地形状态各 12 张渲染输入 + 唯一未清障 `detail.flock.webp`。最早只含 24 资源的版本不当作最终范围。实际浏览器/图文审阅后才补鸟层，并明确清障后鸟群位置尚未呈现；初版组件 PASS 没有取代这个图像内容审查。

## 找到并纠正的具体问题

最初 `buildRenderer` 以 `rel.startsWith('..')` 判断输出在上游树外，会错误放行名为 `..render-output` 的树内普通子目录；仅 `resolve` 也不解父目录 symlink。本代理在源码审阅中指出这一问题。实现者改为现存父目录 `realpath` + `basename`，再按完整 `..` 路径段判断，并保留 exclusive mkdir。

本代理直接调用修后真实 `resolveBuildOutput`：普通树内目录、`..render-output`、上游根本身、指向上游的父目录 symlink 共 4 个拒绝，以及 1 个合法外部新目录正控制，全部符合预期；没有创建产品目录或重跑 build。输出保存于 `build-path-crossreview.json`。这是修后 5 个实际路径检查；最初缺陷是源码判定，不冒称先前完整 build 红例。

## 实际执行的最小核验

```sh
NODE_ENV=test \
R03_UPSTREAM_CHECKOUT=/absolute/Nine-cloud-r03-pinned \
R04_RENDERER_BUILD=/absolute/r04-visual-build \
node --test packages/playable-loop/companion-r04/test/host.test.mjs
```

本代理实际运行上述实现者所写的 4 组宿主测试，4 PASS、0 FAIL、0 SKIP，原输出在 `final-host-crossreview.log`：

- 真正启动本地 HTTP，读取两个状态的真实底片和真实编译 renderer bytes，对摘要及 Content-Type 核对；未允许路径返回 404。
- 真正发出异源、foreign Host、POST 和转发 query，服务器拒绝且未调用注入的 reader；合法请求才到达该 reader。
- 在临时副本真实修改 renderer bytes，或变更 build 的上游 tree，启动资源载入时拒绝。
- 在临时副本真实改动已选择底片的一字节，凭固定 manifest 拒绝。

这里的 HTTP 是实际服务，但上游 snapshot 是该测试的合成注入；不声称实际认证 PG、可玩旅程或新独立覆盖。这 4 项是实现者测试的交叉复跑，不能与其原结果累加。

另外实际调用 `inspectVisualUpstream` 与 `visualFiles`：上游为 `79dedeeac185d84abdf39c21a492ed048fbd87fd`、完整 tree `b02395d4c4136814121cbe17f38a99df57afd04c`、21 源摘要 `sha256:5957ae536048e50997108d52b4407dc1d1a87bfcfb6188c48fb4d92c70b14a12`、manifest SHA `9a69eeef92c896addf675ca759f39a8a7c51a11a809ef67b6ae2a74a4ec0a14b`。实际载入 25 媒体文件与 3 个编译模块，各字节摘要已复核。三编译模块未含 H3B2S 入口名或方法标识；这一静态搜索只补强可达性证据，不是形式化依赖证明。见 `final-identity-crossreview.json`。

## 关键行为的源码判断

- 原始 `/view` 在 `readView` 丢掉外层属性前执行 raw hook，要求 public quest、`obstacleCleared`、SceneSpec `clearance` 的版本语义一致。false 不自动当作堵塞；堵塞需要当前 `clue_rockslide`、对应可见目标和 fact anchor。其他地点、镜位、未知、错误 scope/revision/rule/Canon/artifact 均回退。
- 不解析自由正文来更新事实，不把 H3B2S 的语义事件接进视觉状态，不从当前 view 补造从未捕获的历史。R03 会话/水位/历史原文逻辑复用，旧调用的 raw hook 默认 no-op。
- `visual-controller` 在新的 selection、scope、失败或关闭时，先 abort/dispose 旧对象并隐藏、移除旧 canvas。每个异步完成处检查自身实例、serial 和 AbortSignal；即使底片相同，token 的 scope/identity/revision/mode 变化也换生命周期。GPU 与必要的鸟层 decode 都完成以后才同次显示。GPU 成功而鸟层缺失时不显示缺鸟的裸底片。
- 宿主只服务固定 25 媒体路径及 build metadata 的固定模块；白名单没有旧 P05 三 PNG、其他镜位、岑九、其他 flock 或任意文件路径。资产先 realpath、bytes/hash 校验，再入内存，之后 HTTP 不从用户输入拼目录。
- root owned runner 复用主仓自有 PG 与 IPC 宿主，sanitized 环境，不接收外部 DB URL；结束只停止自建子进程，并记录主宿主 cleanup 的真实结果。前后 dist/manifest 哈希证明运行期间稳定；需要另列 root 实际 fresh-build 命令，它本身不证明任意供应链或混装二进制真实性。

以上是针对当前源码的复核判断，不替代尚由 root 执行的最终真实浏览器。

## 图像与能力边界

本人实际目视 28 个不同既有文件，逐文件长度与 SHA、内容/限制见 `plate-visual-review.json` 与 `flock-visual-review.json`。未清障图加鸟层有固定 clue 原文正证；清障后没有可复用的鸟层位置证据。最终 client 明示“清障后的鸟群位置尚未呈现”，没有宣称鸟不存在。

通过的是明确局部范围的视觉候选审阅。完整鸟群连续性、完整场景所有物件的事实授权、图像生成、真实审美/文学优越性、跨账号真人体验及生产部署仍不在本代理的通过结论内。原 H3B2S FAIL 完整保留。

本代理未运行：最终 Chromium/WebGL 旅程、任何 PG 集成、完整单元/typecheck/build、外部模型/图片 API、生产操作。root 或其它代理的结果按其作者和原日志引用，不转称本人另跑。
