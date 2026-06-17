export interface Logger {
  info(message: string, fields?: Record<string, unknown>): void;
  warn(message: string, fields?: Record<string, unknown>): void;
  error(message: string, fields?: Record<string, unknown>): void;
}

export class NoopLogger implements Logger {
  info(): void {}
  warn(): void {}
  error(): void {}
}

export class ConsoleLogger implements Logger {
  info(message: string, fields: Record<string, unknown> = {}): void {
    console.info(message, fields);
  }

  warn(message: string, fields: Record<string, unknown> = {}): void {
    console.warn(message, fields);
  }

  error(message: string, fields: Record<string, unknown> = {}): void {
    console.error(message, fields);
  }
}
