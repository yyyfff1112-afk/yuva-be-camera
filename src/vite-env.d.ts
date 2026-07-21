/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_SHORT_NAME: string;
  readonly VITE_APP_ORG: string;
  readonly VITE_CLOUD_PROVIDER: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
