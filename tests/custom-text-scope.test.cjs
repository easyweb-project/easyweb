// Run with: node tests/custom-text-scope.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('main.html','utf8');
const start=html.indexOf('function customTextMatches('),end=html.indexOf('function customTextScopeStatus(',start);
assert(start>=0&&end>start);
const fields={
 '#customTextEnabled':{checked:true},'#customTextEvent':{value:'TSW'},
 '#customPageOrg':{value:'Civil authority'},'#customPageIssued':{value:'announces'},'#customPageEvent':{value:'Tsunami warning'}
};
const ctx={$:id=>fields[id]};vm.createContext(ctx);vm.runInContext(html.slice(start,end),ctx);
ctx.test={evt:'TSW'};assert.equal(vm.runInContext('applyCustomPageFields(test)',ctx),true);
assert.equal(ctx.test.customPageEvent,'Tsunami warning');
ctx.test={evt:'RWT'};assert.equal(vm.runInContext('applyCustomPageFields(test)',ctx),false);
assert.equal(ctx.test.customPageEvent,undefined,'TSW text must not be used with RWT');
ctx.test={evt:'TSW',customPageEvent:'stale'};fields['#customTextEvent'].value='RWT';
assert.equal(vm.runInContext('applyCustomPageFields(test)',ctx),false);assert.equal(ctx.test.customPageEvent,undefined,'reused messages cannot keep stale overrides');
fields['#customTextEvent'].value='';ctx.test={evt:'RWT'};assert.equal(vm.runInContext('applyCustomPageFields(test)',ctx),false);
fields['#customTextEvent'].value='EAN';ctx.test={evt:'EAN'};assert.equal(vm.runInContext('applyCustomPageFields(test)',ctx),false);
fields['#customTextEvent'].value='rwt';ctx.test={evt:'RWT'};assert.equal(vm.runInContext('applyCustomPageFields(test)',ctx),true);
fields['#customTextEnabled'].checked=false;assert.equal(vm.runInContext('applyCustomPageFields(test)',ctx),false);
console.log('Custom text is isolated by event code, including RWT and tsunami alerts');
