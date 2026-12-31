# 开发与测试

从本仓库检出源码，在仓库目录用 PowerShell 执行以下命令。

```powershell
npm ci
npm run build
npm test
$archive = npm pack --silent
dsh plugin --profile desktop add "./$archive"
```

安装包带有已构建的 `client.js`。只安装 tarball 时不需要 Node 构建依赖。改用 Web profile 时，将 `desktop` 替换为对应的 profile 名。

## 版本管理

以 package.json 的「主版本.次版本.修订版本」为准。每批交付按影响最大的改动升一次，右侧各位归零。

| 改动 | 命令 | 示例 |
| --- | --- | --- |
| 大功能、核心流程重构或不兼容变更 | npm version major --no-git-tag-version | 1.3.2 → 2.0.0 |
| 新增常规功能或明显的交互升级 | npm version minor --no-git-tag-version | 1.0.0 → 1.1.0 |
| 修复缺陷、微调样式或其他小改动 | npm version patch --no-git-tag-version | 1.1.0 → 1.1.1 |

用户附件独立开关、HTML 锁定、格式菜单和面板动画一起交付，合并计为一次次版本更新（1.1.0）。同批调试期间的修复不重复升版。仅修改仓库文档或展示图时默认跳过。

提交前核对 package.json 和 package-lock.json 的根版本，运行 npm test、npm run check:client 和 npm pack --dry-run，确认安装包文件名匹配新版本。

## 模块详解

| 想调整 | 对应文件 |
| --- | --- |
| 标题栏菜单、应用内弹窗、DSH 扩展点 | [客户端入口](../src/client/index.js) |
| 表头、工具栏顺序、加载和选择状态 | [面板](../src/client/panel.js)、[分类规则](../src/client/selection.js) |
| 回合树、系统分支、空心或实心节点 | [回合组件](../src/client/turn-picker.js)、[样式](../src/client/styles.js) |
| 界面中英文及详情页说明 | [界面文案](../src/client/locale.js)、[插件元数据](../locale/) |
| 格式菜单、键盘操作与收起动画 | [格式选择器](../src/client/format-picker.js) |
| Markdown 或 HTML 内容、附件怎么嵌入 | [格式化](../src/client/format.js) |
| 前端请求、读取已选附件、保存文件 | [导出流程](../src/client/export.js) |
| DSH 会话及附件路由 | [宿主入口](../index.js)、[共用路由地址](../src/route.js) |
| 日志事件映射、原始轮次、内容分类 | [日志提取](../transcript.js) |

### 数据流

1. DSH 原生 `sessionHeader` 菜单提供当前会话 ID，`shell.overlay` 打开本插件的对话框。
2. 宿主通过 DSH 的认证 Fetch 通道和 `sessionQuery` 读取该会话的已提交事件。日志提取器输出标题、回合及可选条目。附件引用留在宿主，客户端通过 `userEntryId` 将上传原件关联到用户消息。
3. 勾选状态仅在面板内保存。开始导出时，再从选中的会话和条目读取附件字节。生成的 Markdown 或 HTML 交给 DSH 文件服务保存，浏览器环境也可下载。

系统分支包含实际记录的提示词、注入上下文、思考文本、工具调用及结果、非用户附件和选定的运行记录字段。请求头内容、未由 DSH 保存的推理和子会话完整日志不会出现在选择面板。建议用 HTML 查看嵌入附件，部分 Markdown 阅读器会屏蔽内嵌资源。

## 面板交互验证

- 先打开附件开关，再跨轮勾选用户消息。取消其中一轮，检查 HTML 仅嵌入剩余消息的原件。关闭开关后确认格式恢复。全选或系统全选均不能单独带出用户上传原件。
- 格式菜单与按钮等宽，向上展开，选定后收回。整个面板从上方 12px 处淡入，历时 240ms。用关闭按钮和 Esc 分别验证反向收起，系统开启减少动态效果时直接切换。

## 维护与验证

- 编辑 `src/client/` 后运行 `npm run build`，同步提交生成的 `client.js`。DSH 运行时只加载此构建产物和宿主文件。
- `npm test` 验证分类、认证路由输出形状、附件读取与客户端注册。 `npm run check:client` 确认生成包与源码一致。
- 发布前检查 `npm pack --dry-run` 的文件清单。测试使用合成会话，源代码和发布包不包含真实会话或导出样本。

### 兼容性验证记录

- DSH Desktop 0.3.0-rc.1（Windows）已通过真实会话导出和文件读回。Markdown 验证了问答筛选，HTML 验证了跨轮选择和内嵌 PNG 解码。
- DSH 0.4.0-rc.2 已核对官方翻译写入逻辑，并用合成会话验证导出接口。在轮次中间和结束后插入 `plugin:translator/request` 与 `plugin:translator/result`，导出条目与原样本一致。该版本的验证范围限于代码和接口样本。

升级后可重复上述检查。对照原始轮次、条目类别、正文和附件，确认未勾选的内容没有混入文件。
