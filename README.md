# 美味河开 · 点餐小程序用户端

> 🚧 **开发中（Work in Progress）**
>
> 项目仍在持续开发，数据与流程尚未完全打通，当前代码仅供学习与交流。

「美味河开」是面向河南开放大学师生的食堂点餐小程序。本仓库是基于 uni-app（Vue 3）的用户端：用户进入小程序后选择餐厅 / 窗口，切换堂食或打包，浏览菜单、加入购物车并结算，同时可以查看订单、余额、优惠券和个人资料。

## 页面结构

- `pages/home/home`：首页，选择餐厅、堂食/打包、查看菜单
- `pages/order/order`：订单列表
- `pages/my/my`：个人中心
- `pages/login/login`：登录
- `subpackageHome/`：选择餐厅、点单、结算支付、订单备注
- `subpackageOrder/`：订单详情、优惠券详情
- `subpackageMy/`：个人资料、余额充值、优惠券、我的订单

## 技术栈

- uni-app（Vue 3）
- Vuex
- vk-uview-ui
- z-paging、dayjs

## 运行方式

1. 使用 HBuilderX 导入本目录
2. 安装依赖：`npm install`（或由 HBuilderX 自动安装）
3. 在 `manifest.json` 中填写自己的微信小程序 `appid`
4. 运行 → 运行到小程序模拟器 → 微信开发者工具
5. 如需使用窗口小程序码云函数，在 `uniCloud-aliyun/cloudfunctions/chuangkohao/index.obj.js` 中填写自己的 AppID / AppSecret，并在 HBuilderX 中关联 uniCloud 服务空间

## 当前状态与限制

- 菜品、订单数据来自 `common/request` 中的本地 mock，尚未请求真实后端
- 登录使用 `common/mock/user.js` 的测试账号（微信端会调用 `uni.login`，但未接入完整用户体系）
- 支付按钮为占位，未接入微信支付
- 与后台面板的数据模型尚未统一（集合名、字段名不一致）
- 本项目基于第三方 uni-app 点餐模板改造，相关素材与代码版权归原作者所有

## 安全说明

- 仓库中的微信 AppID / AppSecret 已移除，仅保留空占位
- 如果你曾在本地使用过真实密钥，建议到微信公众平台重置

## 关联仓库

- 主项目（React 原型 + uni-app 版）：https://github.com/hua2912/meiwei-hekai
- 后台面板：https://github.com/hua2912/canteen-admin
