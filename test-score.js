const { scoreRole } = require('./lib/scoring')

function assertEqual(a, b, msg) {
  if (a === b) console.log('PASS:', msg)
  else { console.error('FAIL:', msg, 'got', a, 'expected', b); process.exitCode = 1 }
}

const role = { id: 'data', keywords: ['data','python','ml'], coreSkills: [] }
let input = { skills: ['python'], interests: 'data,ai', marks: '88', location: 'Bangalore' }
let s = scoreRole(input, role)
console.log('score', s)
assertEqual(typeof s, 'number', 'score is number')
assertEqual(s > 0, true, 'score positive')

input = { skills: [], interests: '', marks: '50', location: '' }
s = scoreRole(input, role)
console.log('score', s)
assertEqual(s, 0, 'low input gives zero score')

console.log('All tests completed')
