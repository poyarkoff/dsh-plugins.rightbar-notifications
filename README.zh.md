# dsh-plugin-rightbar-notifications

[English](README.md) · **中文**

[![GitHub release](https://img.shields.io/github/v/release/poyarkoff/dsh-plugins.rightbar-notifications?style=flat-square)](https://github.com/poyarkoff/dsh-plugins.rightbar-notifications/releases/latest)
[![npm](https://img.shields.io/npm/v/dsh-plugin-rightbar-notifications?style=flat-square)](https://www.npmjs.com/package/dsh-plugin-rightbar-notifications)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.2--rc.5-4d6bfe.svg?style=flat-square)](https://github.com/deepseek-ai/deepseek-harness)
[![DSH Market](https://raw.githubusercontent.com/2BingLing/dsh-market/master/assets/readme/badge-listed-zh.svg)](https://dsh.market/)

![DeepSeek Harness 右侧栏中的通知面板](https://raw.githubusercontent.com/poyarkoff/dsh-plugins.rightbar-notifications/main/assets/preview.png)

DeepSeek Harness 的右侧栏通知面板。把所有“在等你”的会话集中到一处：待审批的工具调用、待回答的问题、待确认的计划，以及你不在时已经跑完的会话。点一下就能跳到对应会话。

审批可以直接在面板里处理（`允许一次` / `拒绝`），走的是 DSH 自己的审批链路，与输入框上的审批卡片完全一致。待处理事项同时会显示为会话标题栏和左侧栏底部的铃铛（带数量），不会只藏在右侧面板里。

当另一个会话开始等待时，面板会自动展开（除非你正在看那个会话，或窗口处于聚焦状态）。

## 安装

插件管理器：**设置 → 插件 → 添加插件**，粘贴
`git+https://github.com/poyarkoff/dsh-plugins.rightbar-notifications.git`
（或本地绝对路径）。安装后刷新页面。

CLI（npm）：

```sh
dsh plugin --profile <profile> add dsh-plugin-rightbar-notifications
```

CLI（Git 源）：

```sh
dsh plugin --profile <profile> add github:poyarkoff/dsh-plugins.rightbar-notifications
```

bundle 会插入 `rightbar-notifications` 这一行，其余 profile 无需改动。

## 语言

面板文案跟随 DSH 界面语言：英语、俄语、中文、日语、西班牙语、法语、德语、葡萄牙语；其他语言回退到英语。

## 使用

从会话标题栏打开右侧栏并选择 **通知**，点击标题栏或左侧栏底部的铃铛，或者等它因待处理请求自动展开。点击一条记录即可聚焦对应会话；点击已完成的会话会清除未读标记。

面板标题栏可以调整行文字大小（`A−`/`A+`）和行内边距（`S`/`M`/`L`），也可以把标签页固定住。所有控件都会写入插件配置，刷新后依然生效，也可以直接用 YAML 设置。

## 配置

在 profile 的 `cordis.patch.yml` 中覆盖：

```yaml
- id: rightbar-notifications
  config:
    autoOpen: true        # 另一个会话开始等待时展开右侧栏
    showCompleted: true   # 列出未读的已完成会话
    pinOpen: false        # 让当前会话的通知标签页保持打开
    fontSize: 14          # 行文字大小（px，10-20）
    rowPadding: 10        # 行内边距（px，4-16）
```

## 工作原理

| 文件 | 作用 |
| --- | --- |
| `lib/client.js` | 浏览器端：注册 `rightbar-notifications` 标签页类型和左侧栏铃铛，通过标准 `useSessionStatus` / `useSessions` hook 读取会话状态，通过待处理交互完成审批，通过 `ctx.uiWorkspace.openSession` 打开会话。 |
| `lib/index.js` | 宿主端：空的 `apply`，以及浏览器端读取的 `Config` schema。 |
| `cordis.patch.yml` | bundle patch：插入 `rightbar-notifications` 行。 |

待处理交互来自 DSH 自己的会话状态投影，因此插件不替你做决定，也从不改变审批结果。

## 限制

- 右侧栏只在会话打开时存在，并由 DSH 固定在右列；常驻入口是左侧栏铃铛和角标，而不是移动面板。
- 内联审批的作用域与输入框审批卡片相同，都是单个请求；“始终允许”仍然归权限预设 UI 管理。
- 子代理会话也会被列出，标题取自会话目录。
- 底层待处理请求被回答或会话被打开后，记录即消失；待处理事项没有单独的已读状态。

## 许可证

MIT
