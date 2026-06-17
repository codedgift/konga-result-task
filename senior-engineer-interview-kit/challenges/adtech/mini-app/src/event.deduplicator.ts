export class EventDeduplicator<T> {
  private readonly results = new Map<string, T>();

  getResult(eventId: string): T | undefined {
    return this.results.get(eventId);
  }

  remember(eventId: string, result: T): void {
    this.results.set(eventId, result);
  }
}
