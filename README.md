# 小米汽车官网

## 项目简介

该项目是基于 Vue 3、TypeScript 和 Vite 构建的小米汽车官网。官网包含多个页面模块，如首页、汽车展示、Hyperos 系统介绍、商城、用户认证等。项目采用模块化开发方式，结构清晰，易于维护和扩展。

## 技术栈

- Vue 3（使用 `<script setup>` 语法）
- TypeScript
- Vite
- Vue Router
- SCSS（用于样式管理）
- Three.js（用于 3D 模型展示）

## 项目结构

- `src/App.vue`：项目的根组件。
- `src/main.ts`：入口文件，创建 Vue 应用实例。
- `src/router/`：路由配置，包含页面路由定义。
- `src/views/`：页面视图组件，按功能模块划分。
- `src/components/`：通用组件，如页脚、回到顶部按钮等。
- `src/hooks/`：自定义 Hook，用于逻辑复用。
- `src/types/`：TypeScript 类型定义。
- `src/utils/`：工具函数，如 HTTP 请求封装、路径处理等。
- `src/styles/`：全局样式和 SCSS 变量、混入定义。
- `public/`：静态资源文件，如图片、3D 模型等。

## 功能模块

- **首页（Home）**：包含顶部导航、海报、轮播图等。
- **汽车展示（Car）**：展示小米汽车的详细信息。
- **Hyperos 系统（Hyperos）**：介绍小米 Hyperos 系统，包含核心功能、视频展示、壁纸下载等。
- **商城（Shop）**：商品展示、购物车、推荐商品等功能。
- **用户认证（Auth）**：登录和注册页面。
- **可视化（Visual）**：可能用于数据可视化展示。
- **404 页面（Notfound）**：处理未找到页面的情况。

## 依赖管理

- 使用 `package.json` 管理项目依赖。
- 使用 `pnpm` 作为包管理工具。
- 包含 ESLint 配置，确保代码规范。

## 构建与部署

- 使用 `vite.config.ts` 配置 Vite 构建流程。
- 使用 `xiaomi_build.sh` 脚本进行项目构建。

## 开发环境搭建

1. 安装 Node.js 和 pnpm。
2. 克隆项目到本地。
3. 进入项目目录，运行 `pnpm install` 安装依赖。
4. 运行 `pnpm run dev` 启动开发服务器。
5. 打开浏览器访问 `http://localhost:3000` 查看项目。

## 部署

1. 运行 `pnpm run build` 构建生产环境代码。
2. 将 `dist` 目录部署到服务器。

## 其他说明

- 使用 `Three.js` 展示 3D 模型，如小米汽车模型。
- 使用 `TypeScript` 进行类型定义，提高代码可维护性。
- 使用 `SCSS` 编写样式，支持变量和混入，提高样式复用性。
- 使用 `Vue Router` 进行页面路由管理。
- 使用 `Axios` 或自定义 `HTTP` 请求工具进行数据请求。

该项目是一个完整的小米汽车官网实现，具备良好的代码结构和可扩展性，适合用于学习和实际项目开发。