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
