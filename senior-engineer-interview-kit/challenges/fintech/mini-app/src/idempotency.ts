export class IdempotencyStore<T> {
  private readonly responses = new Map<string, T>();

  get(key: string): T | undefined {
    return this.responses.get(key);
  }

  set(key: string, response: T): void {
    this.responses.set(key, response);
  }
}
