// path.ts
// 从 Vite 环境变量中获取，注意变量名前缀 VITE_
const isProd = import.meta.env.MODE === "development";
const prefix = import.meta.env.VITE_BASE_URL || ""; // 默认为空

export const getFullPath = (path: string): string => {
  console.log(path,'getFullPath');
  return isProd ? `${prefix}${path}` : path;
};