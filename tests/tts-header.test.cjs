// Run with: node tests/tts-header.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('main.html', 'utf8');
const start = html.indexOf('$("#ttsFromHeader").onclick=');
const end = html.indexOf('// Browser speechSynthesis', start);
assert(start >= 0 && end > start);
const elements = {'#ttsFromHeader': {}, '#sh': {value:'header'}, '#ttsStatus': {textContent:''}, '#ttsText': {value:''}};
let parsed = {m:{evt:'RMT', id:'TEST'}}, confirm = true, formatCalls = 0;
const ctx = {$: s=>elements[s], shParse:()=>parsed, times:()=>({iss:1,exp:2}),
  applyCustomPageFields:()=>{}, e2t0:(m,a)=>{formatCalls++;assert.equal(m.evt,'RMT');assert.equal(a.exp,2);return '  Example alert  ';},
  window:{confirm:()=>confirm}};
vm.createContext(ctx);vm.runInContext(html.slice(start,end),ctx);
elements['#ttsFromHeader'].onclick();
assert.equal(elements['#ttsText'].value,'Example alert');
confirm = false;elements['#ttsText'].value='Keep this';elements['#ttsFromHeader'].onclick();
assert.equal(elements['#ttsText'].value,'Keep this');assert.equal(formatCalls,1);
parsed = {err:'EAN ENCODING BLOCKED',why:'Blocked header'};elements['#ttsFromHeader'].onclick();
assert.equal(elements['#ttsText'].value,'Keep this');assert.match(elements['#ttsStatus'].textContent,/Blocked header/);
console.log('SAME-to-TTS text: valid, cancelled replacement and blocked header');
