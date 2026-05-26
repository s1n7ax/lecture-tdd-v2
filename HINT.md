# Stuck? Here's what to do next.

## Step 1 — Write a failing test

Open `tests/palindrome.test.js` and add this:

```js
it('returns true for "racecar"', () => {
  expect(isPalindrome('racecar')).toBe(true)
})
```

Save the file. The test runner will show it **failing** (red). That's correct — this is the RED step.

---

## Step 2 — Write just enough code to pass it

Open `src/palindrome.js` and write the simplest code that makes the test green.

One approach: reverse the string and compare.

```js
export function isPalindrome(str) {
  // hint: str.split('').reverse().join('')  gives you the reversed string
}
```

Save. Watch the test turn **green**.

---

## Step 3 — Refactor

Is your code readable? Can you name things better?  
Make changes. Save. If tests stay green — you're safe.

---

## Step 4 — Add the next test

Pick the next row from the test cases table in the README.  
Write a test for it. Go back to Step 1.
