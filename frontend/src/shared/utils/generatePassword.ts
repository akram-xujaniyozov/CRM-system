const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
const DIGITS = '23456789'

const randomInt = (max: number) =>
  crypto.getRandomValues(new Uint32Array(1))[0] % max
const pick = (chars: string) => chars[randomInt(chars.length)]

export const generatePassword = (length = 12) => {
  const all = LETTERS + DIGITS
  const chars = [
    pick(LETTERS),
    pick(DIGITS),
    ...Array.from({ length: length - 2 }, () => pick(all)),
  ]
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.join('')
}
