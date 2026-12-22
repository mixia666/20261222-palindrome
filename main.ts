import * as fs from 'fs'

// Longest palindromic substring length per line, Manacher's algorithm.
// Odd radii d1[i]: palindromes centered at i have radius d1[i]
// (length 2*d1[i]-1). Even radii d2[i]: palindromes centered between
// i-1 and i have radius d2[i] (length 2*d2[i]). No marker characters
// are inserted, so lines may contain any printable ASCII.
function longest(s: string): number {
  const n = s.length
  if (n === 0) return 0
  let best = 1
  const d1 = new Int32Array(n)
  let l = 0, r = -1
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1)
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++
    d1[i] = k--
    if (i + k > r) { l = i - k; r = i + k }
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1
  }
  if (best === n) return best
  const d2 = new Int32Array(n)
  l = 0; r = -1
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1)
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++
    d2[i] = k--
    if (i + k > r) { l = i - k - 1; r = i + k }
    if (2 * d2[i] > best) best = 2 * d2[i]
  }
  return best
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input'
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const name = fs.readdirSync(inputDir)[0]
const text = fs.readFileSync(inputDir + '/' + name, 'utf8')
const lines = text.split('\n')
if (lines.length && lines[lines.length - 1] === '') lines.pop()
const answers = lines.map(line => String(longest(line)))
fs.writeFileSync(outputDir + '/' + name.slice(0, -2) + 'out', answers.join('\n') + '\n')
