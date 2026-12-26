/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_HOTEL_PHONE?: string;
  readonly VITE_HOTEL_WHATSAPP?: string;
  readonly VITE_HOTEL_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
