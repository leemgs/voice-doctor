const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { execFileSync } = require('node:child_process');
const { runInNewContext } = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = readFileSync(path.join(root, 'tinnitus-research-lab.html'), 'utf8');
const scripts = [
  html.match(/<script>([\s\S]*?)<\/script>/)[1],
  execFileSync('unzip', ['-p', path.join(root, 'tinnitus-research-lab.zip'), 'tinnitus-research-lab/js/main.js'], {encoding:'utf8'})
];
for (const script of scripts) {
  for (const supported of [false, true]) {
    const visible = new Set(), observed = new Set();
    const el = { classList: { add: c => visible.add(c), remove() {} } };
    const panel = { ...el, querySelectorAll: () => [el] };
    const context = {
      window: {location: {pathname: '/index.html'}, addEventListener() {}},
      document: {querySelectorAll: sel => sel === '.reveal' ? [el] : [], getElementById: () => panel},
      setTimeout: fn => fn()
    };
    if (supported) context.IntersectionObserver = class {
      observe(target) { observed.add(target); }
      unobserve() {}
    };
    runInNewContext(script, context);
    assert.equal(visible.has('visible'), !supported);
    assert.equal(observed.has(el), supported);
    context.switchTab({currentTarget: el}, 'fixture');
  }
}
console.log('4 offline reveal compatibility cases passed');
