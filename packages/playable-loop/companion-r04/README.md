# R04 · 映界「此时所见」局部视觉候选

状态：**UNAPPROVED_INTEGRATION_CANDIDATE**，未合并、未部署。这个入口实际使用九霄已有的 Three 渲染器和画板；不是生图服务，也不重新批准旧 P05 PNG 或 H3B2S。

## 能看见的内容

仅支持 **望气台的渡槽 detail 近景**。当前公开落石线索、可见目标和锚点一致时，显示堵塞地形及该线索明确描述的灰羽鸦层；公开清障任务、外层状态和 SceneSpec 一致时，显示清障后的地形。没有足够公开证据、其它地点、未审镜位或未捕获的历史，保留文字。

清障不证明鸟群不存在。旧鸟层的坐标属于原先堵塞的石面，不能直接贴到移石后的地形；页面明确说明清障后的鸟群位置尚未呈现。本候选验证的是局部地形与旧图层的时点归属，完整现场及鸟群空间连续性仍未完成。

行动在九霄原界面完成，伴随页只读同一个真实认证会话的 `/view` 和截至该修订的 `/story`。历史只显示本窗口实际捕获过的画面；刷新后没有捕获的旧回合只保留存档原文。没有新事实账本、世界重放、规则迁移或正文改写。

## 固定两个检出对象

| 对象 | 提交与树 |
|---|---|
| 主仓实际运行检查点 | `79dedeeac185d84abdf39c21a492ed048fbd87fd` |
| 主仓完整 tree | `b02395d4c4136814121cbe17f38a99df57afd04c` |
| 映界 R04 代码远端检查点 | `00ac87298502a94bc376739b57d86bd3df311e72` |
| 本轮对应本地执行提交 | `9d58084815454cc27706c539de3cd4806657252e` |
| 映界两者相同 tree | `626ecafa6f349e8ffe30e3a1aee8b17c80176c12` |

映界基线是 PR4 的 `4cd24e013b645a1396972493466111746457a08a`。主仓后来只增加报告的 head 不能替换这里的运行 pin。新视觉源摘要覆盖 21 个文件：`sha256:5957ae536048e50997108d52b4407dc1d1a87bfcfb6188c48fb4d92c70b14a12`；它与 R03 九源摘要范围不同。素材清单 SHA256 为 `9a69eeef92c896addf675ca759f39a8a7c51a11a809ef67b6ae2a74a4ec0a14b`。

在已有仓库中 fetch 相应分支，再创建独立工作树：

```sh
# Nine-cloud 仓库中
git fetch origin transcendence/r03-integrated-runtime
git worktree add --detach /absolute/Nine-cloud-r03-code 79dedeeac185d84abdf39c21a492ed048fbd87fd
cd /absolute/Nine-cloud-r03-code
pnpm install --frozen-lockfile
pnpm build

# Nine-cloud-Yingjie 仓库中
git fetch origin transcendence/r04-authoritative-visual
git worktree add --detach /absolute/Yingjie-r04-code 00ac87298502a94bc376739b57d86bd3df311e72
cd /absolute/Yingjie-r04-code
```

需要 Node 支持 TypeScript 类型擦除。本轮实际 Node 24.22.3、pnpm 11.25.0（主仓 pin 11.19.0 未改）、PG 17.12、Playwright 1.63.0、Chromium 158.0.8127.0、Vite 8.3.3。浏览器与 PG 为仓库外工具，未新增产品依赖或改变锁文件。

## 构建与真实联合旅程

输出目录必须尚不存在；构建目标必须在 pinned 主仓树外，包括经过真实父目录解析后也在树外。已有输出不会被覆盖。

```sh
NODE_ENV=test node packages/playable-loop/companion-r04/build.mjs \
  /absolute/Nine-cloud-r03-code /absolute/new-r04-renderer-build

NODE_ENV=test \
JIUXIAO_TEST_PG_BIN=/absolute/postgresql/bin \
PLAYWRIGHT_BROWSER_EXECUTABLE=/absolute/chromium \
PLAYWRIGHT_CHROMIUM_ARGS='["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--in-process-gpu","--ignore-gpu-blocklist"]' \
node packages/playable-loop/companion-r04/owned-journey.mjs \
  /absolute/Nine-cloud-r03-code /absolute/new-r04-renderer-build /absolute/new-r04-journey-output
```

运行器在一个自有子进程树内启动主仓隔离 PG、API、Vite、映界宿主与浏览器；沿用主仓 data_directory 和监听 IPC 验证，不接受外部数据库 URL。环境不透传生产、模型或邮件凭据。结束时仅清理自己的实例。不同执行调用的 loopback 可能隔离，应使用这个联合入口。

`owned-result.json` 记录实际主仓身份、1088 项选定构建文件摘要、视觉 bundle 清单、浏览器退出状态与 PG 清理。`browser/browser-result.json`、`browser-progress.json` 和截图记录实际行为；失败、中途停止和完成不同记。源 pin、产物哈希和受控进程证据不构成完整供应链防篡改证明。

需要保留本地试玩宿主时，在相同三个路径后追加 `--serve`；停止时 Ctrl-C。`--serve` 启动后的入口是九霄 `http://127.0.0.1:15175/` 和映界 `http://127.0.0.1:15276/`。在原界面创建权威档，把该档的 `game-` ID 填入映界；共享同一浏览器上下文，不复制 Cookie。主仓原天光页面仍是旧呈现边界，本轮只收窄这个新映界消费者。

可玩路径：去望气台 → 观察渡槽落石 → 去芦花渡 → 去望气台 → 再次观察渡槽落石。现有规则在取得线索后返回渡口时执行 `move.bypassed` 并完成任务；不用再战斗，也不直接改存档。选择历史 R2 可回看最初的堵塞画面，返回当前可见 R5 的清后地形。

## 组件复现

```sh
R03_UPSTREAM_CHECKOUT=/absolute/Nine-cloud-r03-code \
R04_UPSTREAM_CHECKOUT=/absolute/Nine-cloud-r03-code \
R04_YINGJIE_CHECKOUT=/absolute/Yingjie-r04-code \
R04_POLICY_DIRECTORY=/absolute/Yingjie-r04-code/packages/playable-loop/companion-r04 \
R04_RENDERER_BUILD=/absolute/new-r04-renderer-build \
node --test packages/playable-loop/companion-r03/test/*.test.mjs \
  packages/playable-loop/companion-r03/independent.test.mjs \
  packages/playable-loop/companion-r04/test/*.test.mjs \
  packages/playable-loop/companion-r04/independent/*.test.mjs
```

67 项为 R03 保留 31 + R04 实现者 25 + R04 独立 11。组件、真实本地 HTTP、控制 DOM/GPU 边界与真实联合浏览器分层报告；重复复跑不累加。独立测试原样归档，红对象、未覆盖的初版 PASS 和后续收窄均保留。

## 源码与权限边界

`policy.mjs` 只决定既有公开视图适用的画面，不读取私有 DB 或从正文推断新事实。`visual-controller.mjs` 把 scope、规则、Canon、artifact、修订、当前/历史选择和镜位绑定在一次挂载生命周期；切换先隐藏、取消和销毁，GPU 与必要鸟层都完成且选择仍有效后才显示。同修订原文补齐不重新挂载同一画面。

宿主仅服务 25 个已逐字节核对的媒体文件、实际构建的三个 JS 模块与固定页面路径。认证读取保留固定 origin、单 Cookie、Host/Origin、GET、响应大小与超时边界。旧 R03 只增加默认无操作的公开视图校验回调和自动挂载根节点检查，原 pin 与输出契约不变。

H3B2S 仍为离线语义 FAIL；不因本入口通过而变绿。外部模型、新图生成、完整场景艺术验收、真实玩家体验、生产、再堵塞、晚知早事、非 root 世界分支以及真实跨账户登录/退出矩阵未由本入口验证。关闭本宿主或撤销本分支即可回退，无数据库迁移。
