# cool-unix-base

基于 uni-app x 和 Cool UI 的基础项目。首页包含昵称本地保存、计数器、开关、滑块、进度条、消息提示和重置确认。

## 运行

1. 执行 `pnpm install` 安装依赖。
2. 使用 HBuilderX 打开本目录，运行到 Web 或设备。

首页源码：`pages/index/index.uvue`。昵称保存在本机的 `cool-unix-base.nickname` 中；重置体验会清除此项数据。

## 状态管理

Web / 小程序端使用 Pinia 2.3，在 `main.ts` 中注册。首页状态集中在 `stores/home.ts` 的 `useHomeStore`，包含昵称、计数、开关、进度及相关操作。

Web / 小程序页面通过 `storeToRefs(home)` 解构响应式状态，通过 `home.saveNickname()`、`home.addFive()`、`home.reset()` 等 action 修改状态。其他页面可调用同一个 `useHomeStore()` 共享数据。

当前 uni-app x 的原生 App 编译器不支持 npm Pinia，因此 App 端通过条件编译复用同一份状态和 action，使用 Vue 响应式单例；`useHomeStore()` 的调用方式一致，App 页面直接解构其中的 ref。

昵称使用 `uni.getStorageSync` / `uni.setStorageSync` 持久保存；计数、开关和进度在应用内共享，重新启动后恢复初始值。

`uni_modules/` 是组件库，`.cool/`、`config/`、主题和 Vite 配置提供它所需的运行支持。演示页没有配置业务接口，也不会请求用户信息。

原始项目文件保存在 `backups/2026-11-29_113144/original/`，备份目录已被 Git 忽略，请单独妥善保存。
