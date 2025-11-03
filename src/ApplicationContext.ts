import {Logger} from './Logger';

// Manages the lifecycle of our services.
export class ApplicationContext {
  private static logger: Logger;

  // Responsible for creating and returning the single instance.
  public static getLogger() {
    if (ApplicationContext.logger == null) {
      ApplicationContext.logger = new Logger();
    }
    return ApplicationContext.logger;
  }

}
