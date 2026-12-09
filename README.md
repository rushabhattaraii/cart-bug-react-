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

> "I changed Bread to 4 and removed Milk. Now Bread says 1 and Eggs says 4, and the total doesn't match
> those boxes. Also, prices show as $3.1 and $4.2, and after removing Milk the total once said
> **$7.300000000000001**."

**Bug 1: quantities move to the wrong row**

1. Start the app (total $9.79).
2. Set **Bread** quantity to **4** (total $19.09).
3. Click **Remove** on **Milk**.
4. Expected: Bread 4, Eggs 1, total $16.60.
   Actual: the boxes show **Bread 1, Eggs 4**, while the total says **$16.6** (it still counts Bread 4, Eggs 1).

**Bug 2: money is shown wrong**

1. Reload the page. Bread and Eggs prices show **$3.1** and **$4.2**.
2. Click **Remove** on **Milk**.
3. Expected: total $7.30. Actual: **$7.300000000000001**.

## Your goal

- Make `npm test` pass (3/3) without changing the tests.
- Check the fix by hand in the browser with the steps above.
- Hints, if you need them: look at the `key` on each list row, where the input gets its value from, and
  how prices are stored and formatted in `src/cart.ts`.

The `solution` branch has one possible fix. Try it yourself first.
