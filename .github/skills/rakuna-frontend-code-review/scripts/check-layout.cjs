// Run manually from a trusted installation. Read metadata without executing it.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '..')
const files = new Set()
function inventory(dir) {
  for (const item of fs.readdirSync(path.join(root,dir),{withFileTypes:true})) {
    const key = path.posix.join(dir,item.name)
    assert(!item.isSymbolicLink(), 'Unexpected link: '+key)
    if (item.isDirectory()) inventory(key)
    else if (item.isFile()) files.add(key)
  }
}
inventory('')
function read(key) {
  assert(files.has(key),'Missing resource: '+key)
  return fs.readFileSync(path.join(root,key),'utf8')
}
assert.equal(path.basename(root),'rakuna-frontend-code-review')
assert.match(read('SKILL.md'),/^---\r?\nname: rakuna-frontend-code-review\r?\n/)
for (const key of ['README.md','assets/configure.html']) {
  assert(read(key).includes('/rakuna-frontend-code-review configure'))
}
const rows = read('configuration/catalog.md').split('\n')
  .filter(line => /^\| \d+ \|/.test(line))
  .map(line => line.split('|').slice(1,-1).map(x=>x.trim()))
assert.equal(rows.length,29)
for (const [i,row] of rows.entries()) {
  assert.equal(row.length,5)
  assert.equal(row[0],String(i+1))
  assert(row[4].startsWith('reviewers/'))
  read(row[4])
}
for (const col of [1,4]) assert.equal(new Set(rows.map(r=>r[col])).size,rows.length)
const ownership = read('orchestration/dispatch.md').split('### Assign work under host limits')[1]
assert(ownership,'Missing reviewer assignment table')
const roles = ownership.split('\n')
  .filter(line => /^\| [^|]+ \| [0-9]/.test(line))
  .map(line => {
    const [, name, ids] = line.split('|')
    return [name.trim(), ids.split(',').map(Number)]
  })
assert.equal(roles.length, 18)
const byRole = new Map(roles)
assert.equal(byRole.size, roles.length, 'Duplicate role')
const assigned = roles.flatMap(([, ids]) => ids)
assert.deepEqual(assigned.sort((a,b)=>a-b),rows.map(r=>Number(r[0])),'Every check needs one owner')
const idsFor = name => byRole.get(name).map(n => rows[n-1][1])
assert.equal(roles[0][0], 'Critical UI', 'Critical UI gets first priority when applicable')
assert.deepEqual(idsFor('Critical UI'), ['critical-ui'])
assert(!byRole.has('Frontend'))
assert.deepEqual(idsFor('JavaScript & TypeScript'), ['javascript','readability','typescript'])
assert.deepEqual(idsFor('React & Components'), ['react','component-api','nextjs'])
assert.deepEqual(idsFor('Async UI & Performance'), ['async-ui','performance'])
assert.deepEqual(idsFor('Testing'), ['coverage','testing'])
const order = roles.map(([name]) => name)
for (const name of ['JavaScript & TypeScript','React & Components','Async UI & Performance','Design System']) {
  assert(byRole.has(name) && order.indexOf(name) < order.indexOf('Testing'), name+' must precede Testing')
}
const pickerRoles = read('assets/configure.html').match(/^const reviewRoles=(.*)$/m)
assert(pickerRoles, 'Missing role groups in picker')
assert.deepEqual(JSON.parse(pickerRoles[1]), roles, 'Picker and review roles differ')
const sample=JSON.parse(read('configuration/configure.md').split('Use this JSON shape')[1].split('```json')[1].split('```')[0])
for(const reviewer of sample.reviewers) assert(!rows.some(r=>r[1]===reviewer.id),'Built-in ID collision')
const picker = read('assets/configure.html').match(/^const catalog=(\[.*?\]\])/m)
assert(picker,'Missing offline catalog')
assert.deepEqual(JSON.parse(picker[1]),rows.map(row=>row.slice(1,4)))
const visited = new Set()
function walk(key) {
  if (visited.has(key)) return
  visited.add(key)
  const text = read(key)
  for (const [,ref] of text.matchAll(/(?:^|[^A-Za-z0-9_./-])([a-zA-Z0-9_/-]+\.(?:md|html|cjs))\b/gm)) {
    if (ref.endsWith("/SKILL.md")) continue
    const target = ref.includes('/') ? ref : path.posix.join(path.posix.dirname(key),ref)
    assert(files.has(target),key+' points to missing '+target)
    if (target.endsWith('.md')) walk(target)
  }
}
walk('SKILL.md')
for (const key of files) {
  if (key.endsWith('.md') && key!=='README.md') assert(visited.has(key),'Unreachable: '+key)
}
console.log('Validated',roles.length,'roles,',rows.length,'checks and',visited.size,'reachable Markdown files.')

const version = read('SKILL.md').match(/^  version: "([^"]+)"$/m)?.[1]
assert(version, 'Missing metadata version')
const report = read('reporting/report.md')
assert(!/rakuna|version footer/i.test(report) && !report.includes(version), 'Report branding detected')
assert(report.includes('unbranded') && report.includes('**1)**'))

// Check that the concrete rules are uniquely addressable and that their modules are routed.
// These assertions validate the installation and trace contract, not model compliance.
const rules = new Map()
for (const key of visited) {
  const source = read(key)
  for (const [,id] of source.matchAll(/^\s*- \*\*([A-Z][A-Z0-9]*-\d{2})\s+—/gm)) {
    assert(!rules.has(id),'Duplicate rule ID: '+id)
    rules.set(id,key)
  }
}
for (const [prefix,key,min] of [
  ['IMP','reviewers/core/impact.md',5],
  ['REQ','reviewers/core/requirements.md',6],
  ['SRC','knowledge/sources.md',6],
  ['ERR','reviewers/core/errors.md',4],
  ['CON','reviewers/core/concurrency.md',4],
  ['ASYNC','reviewers/frontend/async-ui.md',6],
  ['DS','reviewers/frontend/design-system.md',7],
  ['COV','reviewers/core/coverage.md',3],
  ['TEST','reviewers/frontend/testing.md',12],
  ['STORY','reviewers/frontend/testing.md',7],
  ['CSS','reviewers/css/cascade.md',4],
  ['A11Y','reviewers/accessibility/index.md',3],
  ['DEAD','reviewers/dead-code/index.md',6],
  ['NAME','reviewers/naming/index.md',4],
  ['API','reviewers/public-api/index.md',4],
  ['COMMENT','reviewers/comments/index.md',2],
  ['DOC','reviewers/documentation/index.md',7],
  ['DEP','reviewers/dependencies/index.md',7],
]) {
  for (let i = 1; i <= min; ++i) {
    const id = prefix+'-'+String(i).padStart(2,'0')
    assert.equal(rules.get(id),key,'Missing or misrouted rule: '+id)
  }
}
for (const [id,file] of [['coverage','reviewers/core/coverage.md'], ['testing','reviewers/frontend/testing.md']]) {
  assert(rows.some(row=>row[1]===id && row[4]===file), 'Missing test reviewer binding: '+id)
}
assert(read('configuration/options.md').includes('only=coverage,testing'))
const design = 'reviewers/frontend/design-system.md'
assert.equal(rows[14][1], 'design-system')
assert.equal(rows[14][4], design)
assert(read('configuration/options.md').includes('only=design-system'))
assert(read('configuration/catalog.md').includes('only=design-system'))
for (const [lo,hi,path] of [
  [8,10,'reviewers/style-reuse.md'],
  [11,11,design],
  [12,18,'reviewers/frontend/responsive.md'],
  [19,30,'reviewers/frontend/viewport.md'],
  [31,32,'reviewers/frontend/type-controls.md']
]) {
  if (path !== design) assert(read(design).includes(path),'Missing focused guide '+path)
  for (let num=lo; num<=hi; num++) {
    const id = 'DS-'+String(num).padStart(2,'0')
    assert.equal(rules.get(id),path,'Missing or misrouted rule: '+id)
  }
}
const telemetry = 'reviewers/telemetry/index.md'
assert(rows.some(r=>r[1]==='telemetry'&&r[4]===telemetry))
assert(read(telemetry).includes('knowledge/sources.md'), 'Telemetry reviewer must reference source resolution')
assert(![...rules.values()].includes(telemetry), 'Telemetry criteria must come from the applicable sources')
assert(rows.some(r=>r[1]==='dependencies'&&r[4]==='reviewers/dependencies/index.md'))
assert.deepEqual(rows[28].slice(1,3),['documentation','Documentation Integrity'])
assert.equal(rows[28][4],'reviewers/documentation/index.md')
const options = read('configuration/options.md')
for (const name of ['subagent','solo','parallel','sequential','trace']) {
  assert(options.includes('| `'+name+'` |'),'Missing option: '+name)
}
assert(read('SKILL.md').includes('default to subagent'))
// Each shared rule has one owner. Duplicates drift apart and cost context on every call.
for (const [owner, phrase] of [
  ['SKILL.md', 'default to subagent'],
  ['configuration/catalog.md', '## Auto rules'],
  ['orchestration/dispatch.md', '### Order of work'],
  ['orchestration/evidence.md', '## Read by symbol and range'],
  ['orchestration/validation.md', '### Reconcile coverage before deciding the verdict']
]) {
  const found = [...visited].filter(key => !key.startsWith('evaluation/') && read(key).includes(phrase))
  assert.deepEqual(found, [owner], 'Expected one owner for: '+phrase)
}
for (const name of ['worker','evidence','parallel']) assert(visited.has('orchestration/'+name+'.md'))
assert(visited.has('orchestration/subagent.md'))
assert(!/^context:\s*fork/m.test(read('SKILL.md')), 'Automatic forking would add a worker to solo')
assert(read('orchestration/trace.md').includes('Disposition matrix'))
assert(report.includes('👺')&&report.includes('🚨'))
console.log('Validated',rules.size,'unique concrete rule IDs, source and naming markers, and trace routing.')
