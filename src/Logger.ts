export class Logger {

  readonly #logs: string[] = [];

  // Example method
  public log(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `${timestamp} - ${message}`;
    console.log(logEntry);
    this.#logs.push(logEntry);
  }

  // Example method
  public getLogCount(): number {
    return this.#logs.length;
  }
}
