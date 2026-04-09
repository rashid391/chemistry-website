declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    PUBLIC_URL: string;
    REACT_APP_CHEMISTRY_API_KEY?: string;
    [key: string]: string | undefined;
  }
}
