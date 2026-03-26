import { pipe, compose } from "ts-functional-pipe";

// Define some simple unary functions
const addOne = (n: number): number => n + 1;
const double = (n: number): number => n * 2;
const subtractThree = (n: number): number => n - 3;
const toString = (n: number): string => `Result: ${n}`;

// Use pipe to chain operations
const result = pipe(
    addOne,        // 5 + 1 = 6
    double,        // 6 * 2 = 12
    subtractThree, // 12 - 3 = 9
    toString,      // "Result: 9"
);

console.log(result(5)); // Output: "Result: 9"

// Use compose to create a new function
const composedFunction = compose(
    toString,      // 4. Final function to run (takes number, returns string)
    subtractThree, // 3. Takes number, returns number
    double,        // 2. Takes number, returns number
    addOne         // 1. First function to run (takes number, returns number)
);

// Call the composed function with an initial value
const compResult = composedFunction(5);

console.log(compResult); // Output: "Result: 9"
