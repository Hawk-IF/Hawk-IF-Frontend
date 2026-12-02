export class Settings {
  static readonly NODE_ENV: string = import.meta.env.MODE;
  static readonly isDEV: boolean = import.meta.env.DEV;
  static readonly isPROD: boolean = import.meta.env.PROD;
  static readonly API_URL: string = import.meta.env.VITE_API_URL;
  static readonly API_TIMEOUT: number = Number(
    import.meta.env.VITE_API_TIMEOUT,
  );
}
