// Run with: node tests/rwt-attention.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html=fs.readFileSync('main.html','utf8');
const start=html.indexOf('const sendRwt='), end=html.indexOf('$("#rwt").onclick=',start);
assert(start>=0&&end>start);
const elements={'#rwo':{value:'EAS'},'#rwid':{value:'TEST'},'#rwtAttention':{checked:true},'#customTextEnabled':{checked:false},'#customAlertText':{value:''},'#customCrawlText':{value:''}};
let result;
const ctx={ $:id=>elements[id], eanBad:()=>false,playingA:false,cur:null,playQ:[],holdOn:false,
 rwFips:()=>({ok:['051059'],bad:[],over:false}),rwSaved:null,arUi(){},ensure(){},
 mkIp:m=>({m}),customTextMatches:()=>false,esOn:()=>false,alertHead:()=> 'test',genSame:()=>new Float32Array(4800).fill(.1),
 addPops:x=>x,wav:c=>c[0],render(){},enqueuePlay(a,audio){result={a,audio}},setNote(){} };
vm.createContext(ctx);
vm.runInContext(html.slice(html.indexOf('const EAS_SR='),html.indexOf('function attSpans(')),ctx);
vm.runInContext(html.slice(start,end),ctx);
for(const short of [false,true]) for(const enabled of [false,true]){
 elements['#rwtAttention'].checked=enabled;vm.runInContext(`sendRwt(${short})`,ctx);
 assert.equal(result.a.snd.A.length,enabled?1:0);
 if(enabled){const t=result.a.snd.A[0][0],samples=result.audio.slice(Math.round((t+1)*48000),Math.round((t+1.1)*48000));assert(Math.sqrt(samples.reduce((n,x)=>n+x*x,0)/samples.length)>.25)}
}
elements['#rwtAttention'].checked=true;
vm.runInContext('sendRwt(false,{locs:["051059"],sid:"TEST"})',ctx);
assert.equal(result.a.snd.A.length,0,'automatic RWT remains tone-free');
console.log('Manual RWT buttons honor tone setting; automatic RWT remains unchanged');
