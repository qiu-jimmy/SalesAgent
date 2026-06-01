# 求是研学 AI 智能体小程序端 Demo

本项目是基于已确认的第一期 MVP 范围实现的**微信小程序原生前端 TypeScript Demo**。项目采用蓝白科技教育风，主色为 `#1457D9`，辅助色为 `#4DA3FF`、`#17C9A3`、`#FFB020`，并接入了用户提供的品牌 Logo、机器人主视觉和脱敏产品方向主题图。

## 一、运行方式

请使用微信开发者工具打开项目根目录：

```text
/home/ubuntu/qiushi-ai-miniprogram-demo
```

在微信开发者工具中选择「导入项目」，目录选择解压后的 `qiushi-ai-miniprogram-demo` 文件夹即可。AppID 可选择测试号或继续使用项目内的 `touristappid`。当前项目为前端 Demo，使用本地 mock 数据运行，不依赖真实后端服务。

## 二、页面范围

| 页面 | 路径 | 说明 |
|---|---|---|
| 首页 | `pages/home/index` | 展示品牌主视觉、AI 咨询入口、研学亮点和受控展示提示。 |
| AI 咨询 | `pages/chat/index` | 模拟多轮对话，逐步收集年级、天数、预算与兴趣方向。 |
| 推荐方向 | `pages/recommend/index` | 展示科技、自然、历史文化三类脱敏研学方向卡片。 |
| 留资页 | `pages/lead/index` | 收集联系人、手机号、地区、年级和咨询时间，并展示隐私提示。 |
| 我的方案 | `pages/plan/index` | 展示审批通过后的脱敏方案摘要与价格区间；未审批方案仅显示“顾问审核中”。 |
| 我的 | `pages/profile/index` | 展示用户概览、咨询记录入口、方案入口和服务保障说明。 |

## 三、组件与工具方法

| 类型 | 路径 | 说明 |
|---|---|---|
| 自定义底部导航 | `components/custom-tabbar/` | 使用自定义 tabbar，还原圆角、阴影与蓝色选中态。 |
| 推荐卡片 | `components/recommend-card/` | 展示方向图片、标签、匹配度、推荐理由和安全提示。 |
| 状态提示卡 | `components/status-card/` | 统一成功、审批、锁定、警告等提示样式。 |
| Mock 数据 | `utils/mock.ts` | 存放推荐方向、聊天问题、方案摘要和业务敏感词。 |
| API 预留方法 | `utils/api.ts` | 预留 `getRecommendList`、`submitLeadForm`、`getPlanDetail`、`sendChatMessage` 等后端接口方法。 |
| 请求封装 | `utils/request.ts` | 预留统一请求入口，便于后续切换真实后端。 |
| 表单校验 | `utils/validators.ts` | 提供手机号、必填项等轻量校验逻辑。 |

## 四、业务边界说明

小程序端已按要求保留受控展示边界：

> 未审批方案只能显示“顾问审核中”；审批通过后只展示脱敏方案摘要和价格区间。

项目中不会展示完整行程、供应商资源、住宿车辆导师明细、成本、毛利率和报价计算明细。涉及完整行程、资源或报价明细的问题会在模拟 AI 回复中提示转接人工顾问。

## 五、已完成检查

本项目已完成以下本地检查：

| 检查项 | 结果 |
|---|---|
| TypeScript 静态检查 | 通过：`tsc --noEmit --project tsconfig.json` |
| 关键文件完整性检查 | 通过 |
| 资源引用路径检查 | 通过 |
| 预留后端接口方法检查 | 通过 |
| 业务边界关键文案检查 | 通过 |

## 六、后续接入建议

后续接入真实后端时，建议优先替换 `utils/api.ts` 中的 mock Promise 逻辑，并通过 `utils/request.ts` 统一接入真实 API。产品方向图片、Logo 和机器人插画已集中放置在 `miniprogram/assets/` 目录，后续可以直接替换同名文件以完成视觉升级。
