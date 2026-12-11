// Run with: node tests/custom-alerts.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('main.html','utf8');
const ctx = {D:{SAME:{'51059':'Fairfax','00000':'All of The United States'}, ORGS:{EAS:'EAS'}},ENC:{RMT:'test'}};
vm.createContext(ctx);
const read=(start,end)=>{const i=html.indexOf(start),j=html.indexOf(end,i);assert(i>=0&&j>i);vm.runInContext(html.slice(i,j),ctx)};
read('const EANBLK=', '// Guided builder uses');
const parse=(raw,override)=>vm.runInContext(`shParse(${JSON.stringify(raw)},${JSON.stringify(override)})`,ctx);
const raw='ZCZC-EAS-RMT-099999+0030-0011200-TEST-';
assert.match(parse(raw,null).err,/UNKNOWN LOCATION/);
assert.equal(parse(raw,{code:'099999',label:'Example City'}).m.customLocationLabels['099999'],'Example City');
assert.match(parse(raw.replace('EAS-RMT','PEP-RMT'),{code:'099999',label:'Example'}).err,/EAN ENCODING BLOCKED/);
read('function spLayout(', '// 34-column grid');
read('const MAXC=26;', 'let rafP=false;');
for(let pos=1;pos<=11;pos++){
  ctx.pos=pos;
  const page=vm.runInContext(`fitAlertPage(spLayout(true,pos),pos>=10?1:0, 'A very long custom originator '.repeat(5), 'has announced a very long line '.repeat(4), 'A custom event name '.repeat(6))`,ctx);
  const occupied=new Set();
  for(const group of page.groups){
    const first=page.layout[group.key];
    for(let i=0;i<group.lines.length;i++){
      const row=first+i;assert(row>(pos>=10?1:0)&&row<=11,`position ${pos}: row ${row}`);
      assert(!occupied.has(row),`position ${pos}: overlap at row ${row}`);occupied.add(row);
    }
  }
}
console.log('Custom locations validate safely and long page fields do not overlap the crawl');
Object.assign(ctx,{orgPh:()=> 'The Civil Authorities',evPh:()=> 'a Required Monthly Test',
  ES_ORG:{},customOrigins:{},esEvName:()=> 'Prueba',esArt:()=> 'una',
  locName:(loc,m)=>m.customLocationLabels&&m.customLocationLabels[loc]||loc,
  capOn:false,dts:()=> '12/10/26 12:00:00',tzn:()=> 'UTC',fw:'8'});
read('function alertHead(', 'function capCrawl(');
read('function e2t1(', '// EAN test message');
ctx.sample={org:'CIV',evt:'RMT',id:'TEST',locs:['000000'],customLocationLabels:{'000000':'Example City'},customPageOrg:'Custom Authority',customPageIssued:'announces',customPageEvent:'a custom test'};
const output=vm.runInContext('e2t1(sample,{exp:new Date()},"")',ctx);
assert.match(output,/Custom Authority announces a custom test for Example City/);
assert.doesNotMatch(output,/United States/);
console.log('Generated crawl uses custom page fields and custom location consistently');
