/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MAPS_QUERY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
