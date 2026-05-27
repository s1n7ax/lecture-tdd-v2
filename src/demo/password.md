# Password Validator — Instructor Demo Checklist

Live-code this in `demo/password.test.js` and `demo/password.js`.

---

## Setup

- Explain the Red-Green-Refactor loop before typing anything
- Emphasize that the test fails first — intentionally
- Show the empty `password.js` — no implementation yet

---

## Cycle 1 — Minimum length

- Write a test: short password (e.g. `'abc'`) returns `{ valid: false }`
- Write a test: 8-char password returns `{ valid: true }`
- Run tests — show RED
- Write minimum code: check `password.length >= 8`
- Run tests — show GREEN

---

## Cycle 2 — Requires uppercase letter

- Write a test: no uppercase returns `{ valid: false }`
- Run tests — show RED
- Add the uppercase check (`/[A-Z]/`)
- Run tests — show GREEN

---

## Cycle 3 — Requires a digit

- Write a test: no digit returns `{ valid: false }`
- Run tests — show RED
- Add the digit check (`/[0-9]/`)
- Run tests — show GREEN

---

## Cycle 4 — Requires a special character

- Write a test: no special char returns `{ valid: false }`
- Run tests — show RED
- Add the special character check (`/[^a-zA-Z0-9]/`)
- Run tests — show GREEN
- Point out the smell: `{ valid: false, message }` repeated four times

---

## Refactor 1 — `fail()` helper

- Extract `const fail = message => ({ valid: false, message })`
- Replace all four return sites with `fail('...')`
- Run tests — still green
- Point out: one line changed the shape of every error response

---

## Refactor 2 — Extract `getViolations()`

- Point out: the function does two things — finds errors AND builds the result
- Extract `getViolations(password)` that pushes strings into an array and returns it
- `validatePassword` calls it and wraps the result: `{ valid: true }` or `fail(violations[0])`
- Run tests — still green
- Point out: `getViolations` is now independently testable and has one job

---

## Refactor 3 — Collect all errors (KEY MOMENT)

- Introduce the requirement: UI needs to show all errors at once, not just the first
- Update the tests first — change expected shape to `{ valid: false, errors: [...] }`
- Run tests — RED (tests drive the change)
- Update `validatePassword` to return all violations: `{ valid: false, errors: violations }`
- Run tests — GREEN
- Point out: the test changed before the implementation — this is TDD handling a requirement change, not just new code

---

## Timing guide

| Section | Target time |
|---|---|
| Setup + Cycle 1 | 5 min |
| Cycles 2–4 | 7 min |
| Refactor 1 | 3 min |
| Refactor 2 | 4 min |
| Refactor 3 | 6 min |
| **Total** | **~25 min** |
