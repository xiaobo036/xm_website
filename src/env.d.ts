declare module "*.vue" {
  import { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

declare module "*.css" {}

declare module "*.scss" {}

declare module "three/examples/jsm/controls/OrbitControls" {
  import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
  export { OrbitControls };
}

declare module "three/examples/jsm/loaders/GLTFLoader" {
  import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
  export { GLTFLoader };
}

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_CAR_MUSIC: string
  // 这里可以添加其他环境变量的类型声明
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
