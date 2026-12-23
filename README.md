# Day 2 Assignment — JavaScript & TypeScript Milestone

A collection of JavaScript and TypeScript practice exercises, a browser-based **Expense Tracker** web app, and a strict-mode **Library Manager** CLI program.

---

## Folder Structure

```text
Day - 2/
├── Expense_Tracker/
│   ├── expense.js         # Core expense logic module
│   ├── index.html         # Expense Tracker UI
│   ├── script.js          # DOM & localStorage handling
│   └── style.css          # Page styling
├── Library_Manager/
│   ├── library.ts         # Strict-mode TypeScript CLI program
│   └── library.js         # Compiled JavaScript output
├── Set_1/                 # JS Practice Set 1 (basics & closures)
│   ├── Even-odd.js
│   ├── FizzBuzz.js
│   └── Wallet.js
├── Set_1_TS/              # TS Practice Set 1 (typed functions, interfaces, errors)
│   ├── Break.d.ts / .d.ts.map / .js
│   └── Max.d.ts / .d.ts.map / .js / .js.map
├── Set_2/                 # JS Practice Set 2 (array methods & immutability)
│   └── Objects.js
├── Set_2_TS/              # TS Practice Set 2 (unions, generics, type guards)
│   ├── Generic.ts
│   ├── Type.ts
│   └── Union.ts
├── Set_3/                 # JS Practice Set 3 (async/await, fetch, Promise.all)
│   ├── Async.js
│   ├── Crash.js
│   ├── Proall.js
│   └── Wait.js
├── node_modules/
├── package.json
└── tsconfig.json
```

---

## How to Open or Run Locally

### 1. JavaScript Practice Sets (`Set_1`, `Set_2`, `Set_3`)
Run any file using Node.js from the terminal:
```bash
node Set_1/Even-odd.js
node Set_1/FizzBuzz.js
node Set_1/Wallet.js

node Set_2/Objects.js

node Set_3/Wait.js
node Set_3/Async.js
node Set_3/Proall.js
node Set_3/Crash.js
```

### 2. Expense Tracker (`Expense_Tracker/`)
* Open `Expense_Tracker/index.html` in a browser using **Live Server** in VS Code (or a local server so ES modules work properly).
* Add expenses with description, amount, and category, filter by category, delete items, and refresh to verify `localStorage` persistence.

### 3. TypeScript Practice Sets (`Set_1_TS`, `Set_2_TS`)
Compile and run any `.ts` file with Node.js:
```bash
node Set_2_TS/Union.ts
node Set_2_TS/Generic.ts
node Set_2_TS/Type.ts
```

### 4. Library Manager (`Library_Manager/`)
Type-check with `strict` mode, compile, and run:
```bash
cd Library_Manager
npx tsc --strict --noEmit library.ts --ignoreConfig
npx tsc --strict library.ts --ignoreConfig
node library.js
```

---

## Git & npm Commands Used

### Git
```bash
git init
git add .
git commit -m "Add Day 2 JavaScript and TypeScript assignments"
git remote add origin https://github.com/Anonymousss007/M2_Assignment_2
git push -u origin main
```

### npm
```bash
npm install
npm run <script-name>
```

*(Note: `npx tsc` was also used to type-check and compile TypeScript files.)*

---

## What I Learned

### JavaScript
* **Functions & Control Flow (`Set_1`)**: Writing conditional logic with ternary operators (`% 2 === 0`), handling multiples in `FizzBuzz`, and validating inputs.
* **Closures & Private State (`Wallet.js`)**: Using `makeWallet(start)` to keep the balance variable private so it can only be updated safely through `add(x)`, `spend(x)`, and `balance()`.
* **Array Methods & Immutability (`Set_2/Objects.js`)**: Using `.filter()`, `.map()`, `.reduce()`, and `.toSorted()` to process and sort student records without mutating the original array or objects.
* **Async JavaScript (`Set_3`)**:
  * Creating a Promise-based `wait(ms)` helper with `setTimeout` and `async`/`await`.
  * Fetching remote API data with `fetch()` and parsing JSON.
  * Running multiple requests concurrently with `Promise.all()`.
  * Handling missing users and runtime errors gracefully using `try`/`catch`.
* **DOM, Modules & Persistence (`Expense_Tracker`)**: Splitting logic into a separate JS module (`expense.js`), manipulating the DOM in `script.js`, validating empty/non-positive inputs, filtering by category, and saving state in `localStorage`.

### TypeScript
* **Typed Functions & Interfaces (`Set_1_TS`)**: Annotating parameter/return types (`number | undefined`), defining `Student` interfaces with optional properties (`email?: string`), and reading strict compiler errors (wrong types, missing required properties, and `strictNullChecks`).
* **Unions & Type Narrowing (`Set_2_TS/Union.ts`)**: Building literal unions (`"open" | "closed"`), discriminated unions (`Payment` and `BookStatus`), and narrowing types with `typeof` and `switch`.
* **Generics & Utility Types (`Set_2_TS/Generic.ts`)**: Writing reusable generic functions like `groupBy<T, K extends PropertyKey>` and transforming types with built-in utilities (`Partial`, `Pick`, `Omit`, `Required`, `Readonly`, `Record`).
* **Runtime Validation with Type Guards (`Set_2_TS/Type.ts`)**: Understanding why `as Book` is only a compile-time assertion, and writing custom type guards (`v is Student`, `v is Book`) on `unknown` JSON data to safely reject bad records at runtime.
* **Strict-Mode CLI Design (`Library_Manager/library.ts`)**: Combining discriminated unions, intersection types, generics (`Result<T>`), immutable array updates (`.some()`, `.find()`, `.map()`, `.filter()`), and zero `any` under `strict: true`.
