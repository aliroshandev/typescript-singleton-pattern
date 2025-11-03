# Managed Singleton Pattern in TypeScript

This repository demonstrates a flexible and testable approach to the Singleton pattern in TypeScript using a **Service Locator** (`ApplicationContext`).

This pattern ensures a single instance of a class (like a `Logger`) is used throughout the application, without making the class itself responsible for its own singleton enforcement.

## The Approach: Managed Singleton vs. Classic Singleton

The **classic Singleton pattern** uses a `private constructor` and a static `getInstance()` method directly within the class. While it strictly enforces a single instance, it can make the class difficult to test in isolation.

This repository uses a **Managed Singleton** approach:

1.  **The `Logger` Class:** A standard, easily instantiable class. It has no special singleton logic. This makes it a "Plain Old TypeScript Object" (POTO).
2.  **The `ApplicationContext` Class:** A service locator that is responsible for creating and managing the single instance of the `Logger`. It holds a static reference and ensures that `getLogger()` always returns the same object.

### Why Use This Approach?

-   ✅ **Superior Testability:** You can easily create a new `new Logger()` in your unit tests, ensuring tests are isolated and don't share state.
-   ✅ **Better Separation of Concerns:** The `Logger` class is decoupled from its lifecycle management. Its only job is to log.
-   ✅ **Increased Flexibility:** The `ApplicationContext` can be extended to manage other services, evolving into a simple Dependency Injection container.

The main trade-off is that this pattern relies on developer **convention** (always using `ApplicationContext.getLogger()`) rather than compiler **enforcement** (a `private` constructor).

## How to Run This Example

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/aliroshandev/typescript-singleton-pattern.git
    cd typescript-singleton-pattern
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the demo:**
    ```bash
    npm start
    ```

You will see output confirming that both variables point to the exact same logger instance, managed by the `ApplicationContext`.

## Code Breakdown

#### `src/Logger.ts` (The POJO Service)
```typescript
// A standard class, easy to test and instantiate.
export class Logger {
  // ... implementation ...
}
