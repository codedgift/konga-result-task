export class ProviderClient {
  async acknowledge(_providerEventId: string): Promise<void> {
    return Promise.resolve();
  }
}
