# Cart bug hunt (React + TypeScript)

A small shopping-cart page with **two real bugs** to find and fix. Good practice for debugging React state,
list keys and money maths.

## Run it

```bash
npm install
npm run dev     # open the printed localhost URL
npm test        # 2 tests fail at the start
```

## The bug report

> "I changed Bread to 4 and then removed Milk. Now Bread says 1 and Eggs says 4, but the total
> doesn't match what I see. The total also shows **$7.300000000000001**."

Steps to reproduce:

1. Start the app. The total is $9.79.
2. Set **Bread** quantity to **4**.
3. Click **Remove** on **Milk**.
4. Expected: Bread 4, Eggs 1, and a total with two decimals.
   Actual: the quantity boxes show the wrong numbers for their rows, and the total has a long tail of digits.

## Your goal

- Make `npm test` pass (3/3) without changing the tests.
- Check the fix by hand in the browser with the steps above.
- Hints, if you need them: look at the `key` on each list row, where the input gets its value from, and
  how prices are stored and formatted in `src/cart.ts`.

The `solution` branch has one possible fix. Try it yourself first.
