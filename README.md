# primo-world-sort-unit-test

TypeScript project scaffold for a merge function kata.

The implementation is intentionally left unfinished. Only the function signature and unit tests are provided so you can solve the logic yourself.

## Problem

Implement:

```ts
merge(collection1: number[], collection2: number[], collection3: number[]): number[]
```

Requirements:

- Return one array sorted in ascending order.
- `collection1` is already sorted from max to min.
- `collection2` and `collection3` are already sorted from min to max.
- Do not use any sort function.

## Setup

```bash
npm install
```

## Run the implementation entry

```bash
npm run dev
```

This command currently throws until you implement `merge`.

## Run unit tests

```bash
npm test
```

## Project structure

- `src/merge.ts`: function signature and placeholder implementation.
- `src/index.ts`: small runnable entry file.
- `test/merge.test.ts`: unit tests for the kata.
