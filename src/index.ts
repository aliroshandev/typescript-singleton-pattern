import {Logger} from './Logger';
import {ApplicationContext} from './ApplicationContext';

console.log("--- STARTING SINGLETON DEMO ---");

// The application code gets its dependencies from the context.
const logger1: Logger = ApplicationContext.getLogger();
const logger2: Logger = ApplicationContext.getLogger();

// Check if they are the exact same instance.
if (logger1 === logger2) {
  console.log("✅ logger1 and logger2 are the same instance. Singleton works!");
} else {
  console.log("❌ Singleton failed. Instances are different.");
}

// Use the logger from different parts of the "application"
logger1.log("First message from logger1.");
logger2.log("Second message from logger2.");
logger1.log("Third message from logger1.");

console.log(`\nTotal logs recorded: ${logger1.getLogCount()}`);
console.log(`Total logs should be the same for logger2: ${logger2.getLogCount()}`);

console.log("--- ENDING SINGLETON DEMO ---");
