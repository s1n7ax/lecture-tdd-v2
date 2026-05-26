function isDivisibleBy(n, divisor) {
  return n % divisor === 0
}

export function fizzbuzz(n) {
  if (isDivisibleBy(n, 3) && isDivisibleBy(n, 5)) return 'FizzBuzz'
  if (isDivisibleBy(n, 3)) return 'Fizz'
  if (isDivisibleBy(n, 5)) return 'Buzz'
  return String(n)
}
