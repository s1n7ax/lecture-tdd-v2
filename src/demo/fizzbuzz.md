# FizzBuzz — Instructor Demo Script

Live-code this in `demo/fizzbuzz.test.js` and `demo/fizzbuzz.js`.  
Talk through every step out loud. Go slow — the rhythm matters more than the speed.

---

## Setup (say this before you start typing)

> "I'm going to write a test before I write any code.  
> The test will fail first — that's intentional.  
> Only then will I write code to make it pass.  
> This is the Red-Green-Refactor loop."

---

## Cycle 1 — Numbers that are just numbers

**Write the test first:**

```js
// demo/fizzbuzz.test.js
import { fizzbuzz } from './fizzbuzz.js'

it('returns the number as a string for 1', () => {
  expect(fizzbuzz(1)).toBe('1')
})
```

> "Run the tests. It fails — RED. Good. Now I write the minimum code."

**Write minimum code:**

```js
// demo/fizzbuzz.js
export function fizzbuzz(n) {
  return String(n)
}
```

> "Tests pass — GREEN. I haven't written more than I need."

---

## Cycle 2 — Multiples of 3

**Write the test first:**

```js
it('returns "Fizz" for 3', () => {
  expect(fizzbuzz(3)).toBe('Fizz')
})
```

> "RED again. Now make it pass."

**Minimum code:**

```js
export function fizzbuzz(n) {
  if (n % 3 === 0) return 'Fizz'
  return String(n)
}
```

> "GREEN. Add one more to be sure:"

```js
it('returns "Fizz" for 6', () => {
  expect(fizzbuzz(6)).toBe('Fizz')
})
```

> "Still green. Good."

---

## Cycle 3 — Multiples of 5

**Write the test first:**

```js
it('returns "Buzz" for 5', () => {
  expect(fizzbuzz(5)).toBe('Buzz')
})
```

**Minimum code:**

```js
export function fizzbuzz(n) {
  if (n % 3 === 0) return 'Fizz'
  if (n % 5 === 0) return 'Buzz'
  return String(n)
}
```

---

## Cycle 4 — Multiples of both (15)

**Write the test first:**

```js
it('returns "FizzBuzz" for 15', () => {
  expect(fizzbuzz(15)).toBe('FizzBuzz')
})
```

> "RED — watch it fail. Now fix it."

**Minimum code:**

```js
export function fizzbuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) return 'FizzBuzz'
  if (n % 3 === 0) return 'Fizz'
  if (n % 5 === 0) return 'Buzz'
  return String(n)
}
```

> "GREEN. All 5 tests passing."

---

## Refactor — The safety net moment (KEY MOMENT)

> "The logic works. But I don't like repeating `n % 3` and `n % 5`.  
> Let me extract a helper. Watch what happens to the tests."

**Extract the helper:**

```js
function isDivisibleBy(n, divisor) {
  return n % divisor === 0
}

export function fizzbuzz(n) {
  if (isDivisibleBy(n, 3) && isDivisibleBy(n, 5)) return 'FizzBuzz'
  if (isDivisibleBy(n, 3)) return 'Fizz'
  if (isDivisibleBy(n, 5)) return 'Buzz'
  return String(n)
}
```

> "Save. All tests still green. I changed the internals — the tests didn't care.  
> **That's the safety net.**"

**Now deliberately break it to show the net catching:**

```js
function isDivisibleBy(n, divisor) {
  return n % divisor === 1  // ← intentional bug
}
```

> "Save. Watch the tests catch it immediately."  
> "This is why we refactor with tests. The tests tell us when we break something."

**Fix it back:**

```js
  return n % divisor === 0
```

> "Green again. That's confidence."

---

## Timing guide

| Cycle | Target time |
|---|---|
| Setup + Cycle 1 | 4 min |
| Cycle 2 | 3 min |
| Cycle 3 | 3 min |
| Cycle 4 | 4 min |
| Refactor + break + fix | 6 min |
| **Total** | **~20 min** |
