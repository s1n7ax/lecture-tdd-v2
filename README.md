# TDD Workshop — Palindrome Exercise

## Setup

```bash
git clone <repo-url>
cd tdd-workshop
npm install
npm test
```

The test runner watches for changes. Every time you save a file, it re-runs your tests automatically.

---

## Your task: `isPalindrome(str)`

A **palindrome** is a word that reads the same forwards and backwards.

```
"racecar" → true   (r-a-c-e-c-a-r reversed is still r-a-c-e-c-a-r)
"hello"   → false  (h-e-l-l-o reversed is o-l-l-e-h)
"madam"   → true
"world"   → false
```

Your function is in `src/palindrome.js`. Your tests go in `tests/palindrome.test.js`.

---

## The TDD rules

Follow this loop for **every new behaviour** you add:

1. **RED** — write a test that fails (the function doesn't do this yet)
2. **GREEN** — write the minimum code to make it pass (no more, no less)
3. **REFACTOR** — clean up the code; run tests to confirm nothing broke

Do not write code before you have a failing test.

---

## Test cases to work through

Start simple. Add one test at a time.

| Input | Expected |
|---|---|
| `"a"` | `true` |
| `"racecar"` | `true` |
| `"hello"` | `false` |
| `"madam"` | `true` |
| `"world"` | `false` |

Once those pass, try these edge cases if you have time:

| Input | Expected |
|---|---|
| `""` (empty string) | `true` |
| `"A"` | `true` |

---

## How to write a test

```js
it('returns true for a single character', () => {
  expect(isPalindrome('a')).toBe(true)
})
```

---

## Want to keep practising after the session?

Try the **Leap Year** kata:

Write `isLeapYear(year)` — returns `true` if the year is a leap year.

Rules:
- Divisible by 4 → leap year
- **But** divisible by 100 → NOT a leap year
- **But** divisible by 400 → IS a leap year

Example: 2000 ✓, 1900 ✗, 2024 ✓, 2023 ✗
