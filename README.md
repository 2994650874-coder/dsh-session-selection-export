# DSH 会话导出选择面板

打开 DSH 会话标题栏右上角的「…」，点击「导出所选」。在面板里按轮、按类别或按单条勾选，再保存为 Markdown 或 HTML。读取、选择和导出均在本地完成。

## 安装

从本仓库检出源码，在仓库目录执行：

```sh
npm ci
npm run build
npm test
npm pack
dsh plugin --profile desktop add ./dsh-session-selection-export-1.0.0.tgz
```

安装包带有已构建的 `client.js`。只安装 tarball 时不需要 Node 构建依赖。当前以 DSH Desktop 0.2.2-rc.5 的客户端和宿主接口为验收基线。改用 Web profile 时，将 `desktop` 替换为对应的 profile 名。

## 模块详解

| 想调整 | 对应文件 |
| --- | --- |
| 标题栏菜单、应用内弹窗、DSH 扩展点 | [客户端入口](src/client/index.js) |
| 表头、工具栏顺序、加载和选择状态 | [面板](src/client/panel.js)、[分类规则](src/client/selection.js) |
| 回合树、系统分支、空心或实心节点 | [回合组件](src/client/turn-picker.js)、[样式](src/client/styles.js) |
| 界面中英文及详情页说明 | [界面文案](src/client/locale.js)、[插件元数据](locale/) |
| Markdown 或 HTML 内容、附件怎么嵌入 | [格式化](src/client/format.js) |
| 前端请求、读取已选附件、保存文件 | [导出流程](src/client/export.js) |
| DSH 会话及附件路由 | [宿主入口](index.js)、[共用路由地址](src/route.js) |
| 日志事件映射、原始轮次、内容分类 | [日志提取](transcript.js) |

### 数据流

1. DSH 原生 `sessionHeader` 菜单提供当前会话 ID，`shell.overlay` 打开本插件的对话框。
2. 宿主通过 DSH 的认证 Fetch 通道和 `sessionQuery` 读取该会话的已提交事件。日志提取器输出标题、回合及可选条目。附件引用留在宿主，客户端只得到条目编号和名称。
3. 勾选状态仅在面板内保存。开始导出时，再从选中的会话和条目读取附件字节。生成的 Markdown 或 HTML 交给 DSH 文件服务保存，浏览器环境也可下载。

系统分支包含实际记录的提示词、注入上下文、思考文本、工具调用及结果、附件和选定的运行记录字段。请求头内容、未由 DSH 保存的推理和子会话完整日志不会出现在选择面板。建议用 HTML 查看嵌入附件，部分 Markdown 阅读器会屏蔽内嵌资源。

## 维护与验证

- 编辑 `src/client/` 后运行 `npm run build`，同步提交生成的 `client.js`。DSH 运行时只加载此构建产物和宿主文件。
- `npm test` 验证分类、认证路由输出形状、附件读取与客户端注册。 `npm run check:client` 确认生成包与源码一致。
- 发布前检查 `npm pack --dry-run` 的文件清单。测试使用合成会话，源代码和发布包不包含真实会话或导出样本。
