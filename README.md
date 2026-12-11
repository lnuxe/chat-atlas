# Chat Atlas · 聊天量化

单页静态站点：把微信导出的聊天记录变成可视化画像（每日消息量、星期 × 小时热力、投入结构、响应时延、逐日明细、会话切片、双人画像）。

- 只统计**时间戳与消息类型**，页面不含任何聊天正文。
- 图表用 ECharts 5（本地 vendor，无 CDN 依赖）。
- 拖入新的 `data.json` 或 `chat.jsonl` 即可重算，无需构建。

## 在线访问

https://lnuxe.github.io/chat-atlas/

## 文件

```
index.html            页面（样式 + 统计 + ECharts 配置内联）
data.json             数据集（时间戳 + 发送方 + 类型，无正文）
vendor/echarts.min.js 图表库（本地化，避免 CDN 受限）
tools/to-data.js      chat.jsonl → data.json
```

## 数据格式

```json
{
  "meta": { "title": "小猪猪 × 小棉棉 · 聊天量化", "partner": "小猪猪", "owner": "小棉棉", "exportedAt": "2026-12-11T17:21:00" },
  "types": ["文字","图片","语音","视频","表情","通话","文件","链接","转账","其他","系统"],
  "messages": [[1763912794, 1, 0], [1763912794, 0, 0]]
}
```

| 位置 | 含义 | 取值 |
|---|---|---|
| 0 | Unix 秒级时间戳 | 整数 |
| 1 | 发送方 | 1 = 小棉棉，0 = 小猪猪，2 = 系统 |
| 2 | 类型 | `types` 下标，0 文字 … 10 系统 |

## 更新数据

方式一（长期生效）：

```bash
node tools/to-data.js ~/Downloads/wxecho/朱微晓/chat.jsonl data.json
git add data.json && git commit -m "update" && git push
```

方式二（临时）：打开页面 → 底部「更新数据」→ 拖入 `data.json` 或 `chat.jsonl`，立即重算，刷新后回到仓库数据。

> `chat.jsonl` 直接拖入时，页面把发言最多的一方识别为「小棉棉」。

## 说明

画像区（关系三角、表露深度、语言指纹、判读）中的词表统计是离线计算后静态写入 `index.html` 的；更新 `data.json` 后上面四张图表会自动变化，画像需重算后重新提交。


## 两个人一起维护

1. 谁导出新的聊天记录，就把 `chat.jsonl` 放到仓库的 `data/` 目录（同名覆盖）
2. 推送后 GitHub Actions 自动跑 `tools/to-data.js`，把结果写回 `data.json` 并提交
3. 页面刷新即生效；也可以开 Issue 说明想改的文案或配色

手动方式仍然可用：`node tools/to-data.js <chat.jsonl> data.json`。
