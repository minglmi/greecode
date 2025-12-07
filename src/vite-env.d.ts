/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AFFINDA_API_KEY: string
  readonly VITE_AFFINDA_WORKSPACE: string
  readonly VITE_AFFINDA_DOCUMENT_TYPE: string
  readonly VITE_GROQ_API_KEY: string
  readonly VITE_GROQ_MODEL: string
  readonly VITE_GROQ_ENDPOINT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
