// Run with: node tests/encoder-attention.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('main.html', 'utf8');
const start = html.indexOf('$("#shb").onclick=()=>');
const end = html.indexOf('$("#sh").onkeydown=', start);
assert(start >= 0 && end > start);
const elements = new Map();
const $ = id => { if (!elements.has(id)) elements.set(id, {value: 'header'}); return elements.get(id); };
let result, event = "RMT";
const context = {
  $, shParse: () => ({m: {raw: 'ZCZC-EAS-RMT-000000+0015-0010000-TEST-', id: 'TEST', evt: event}}),
  csRaw: x => x, ensure() {}, mk: m => ({m}), playingA: false, cur: null, playQ: [], holdOn: false,
  genSame: () => new Float32Array(4800).fill(0.1),
  alertMsg: null, fxOn: false, fxNoise: false, easyFx: x => x,
  addPops: x => x, lead: x => x, AUD_LEAD: 0, wav: channels => channels[0],
  render() {}, enqueuePlay(a, audio) {result = {a, audio};}, setNote() {}, shLive() {}
};
vm.createContext(context);
vm.runInContext(html.slice(html.indexOf("const EAS_SR="), html.indexOf("function attSpans(")), context);
vm.runInContext(html.slice(start, end), context);
for (const message of [null, new Float32Array(48000).fill(0.2)]) {
  context.alertMsg = message;
  $('#shb').onclick();
  assert.equal(result.a.snd.A.length, 1, 'RMT includes attention tone');
  const [from, to] = result.a.snd.A[0];
  assert.equal(to - from, 8);
  const samples = result.audio.slice(Math.round((from + 1) * 48000), Math.round((from + 1.1) * 48000));
  assert(Math.sqrt(samples.reduce((n, x) => n + x * x, 0) / samples.length) > 0.25, 'attention audio is in the output');
}
event = 'RWT';
for (const enabled of [true, false]) {
  $('#rwtAttention').checked = enabled;
  for (const message of [null, new Float32Array(48000).fill(0.2)]) {
    context.alertMsg = message; $('#shb').onclick();
    assert.equal(result.a.snd.A.length, enabled ? 1 : 0, 'RWT tone follows the setting');
    if (enabled) {
      const from = result.a.snd.A[0][0];
      const samples = result.audio.slice(Math.round((from + 1) * 48000), Math.round((from + 1.1) * 48000));
      assert(Math.sqrt(samples.reduce((n,x)=>n+x*x,0)/samples.length)>0.25, 'RWT contains audible tone');
    }
  }
}
console.log('Header encoder: RMT and optional RWT attention tones verified');
