// src/app-env.d.ts

// Расширяем существующий интерфейс ImportMetaEnv
interface ImportMetaEnv {
  readonly VITE_APPWRITE_ENDPOINT: string;
  readonly VITE_APPWRITE_PROJECT_ID: string;
}
