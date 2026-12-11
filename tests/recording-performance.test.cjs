// Run with: node tests/recording-performance.test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('main.html','utf8');
const extract=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j)};
const ctx={};vm.createContext(ctx);
vm.runInContext(extract('function lowFrameDue(', 'function raf('),ctx);
vm.runInContext(extract('function recordingDimensions(', '// recording: the CGEN'),ctx);
const size=(w,h)=>vm.runInContext(`recordingDimensions(${w},${h})`,ctx);
assert.deepEqual(JSON.parse(JSON.stringify(size(1440,1080))),{width:640,height:480});
assert.deepEqual(JSON.parse(JSON.stringify(size(1920,1080))),{width:640,height:360});
assert.deepEqual(JSON.parse(JSON.stringify(size(320,240))),{width:320,height:240});
for(const displayHz of [60,120,144]){
 let next=0,drawn=0;for(let i=0;i<displayHz*10;i++){const r=ctx.lowFrameDue(i*1000/displayHz,next);next=r.next;if(r.draw)drawn++}
 assert(drawn>=299&&drawn<=301,`${displayHz}Hz display should produce ~30 fps, got ${drawn/10}`);
}
let streamRates=[],trackStops=0, audioStops=0, lastRecorder,lowCanvas;
const videoTrack=()=>({applyConstraints:()=>Promise.resolve(),stop:()=>trackStops++});
const audio={stop:()=>audioStops++};
const audioDest={stream:{getAudioTracks:()=>[audio]}};
function canvas(){return {width:0,height:0,getContext:()=>({drawImage(){}}),captureStream(fps){streamRates.push(fps);const track=videoTrack();return {getVideoTracks:()=>[track]}}}}
const el={'#recProfile':{value:'light',disabled:false},'#rec':{textContent:'',classList:{add(){},remove(){}}}};
function Recorder(stream,options){this.stream=stream;this.options=options;lastRecorder=this;this.start=()=>{};this.stop=()=>this.onstop()}
Recorder.isTypeSupported=()=>true;
Object.assign(ctx,{$:id=>el[id],rec:null,recHide:false,autoRecOn:false,rdest:audioDest,ctx:{resume(){}},
 ensure(){},mons:[],bgVid:null,tapEl(){},frame(){},performance:{now:()=>100},RW:1440,RH:1080,
 cv:canvas(),document:{createElement(tag){if(tag==='canvas')return lowCanvas=canvas();return {click(){},remove(){}}},body:{appendChild(){}}},
 window:{MediaRecorder:Recorder},MediaRecorder:Recorder,MediaStream:function(tracks){this.tracks=tracks},
 URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},Blob,Date,lowRecNext:0,
 setInterval:()=>1,clearInterval(){},setTimeout(){},setNote(){} });
vm.runInContext(extract('function recStart()', '// LCD\n'),ctx);
vm.runInContext('recStart()',ctx);assert.equal(streamRates.at(-1),30);assert.equal(lowCanvas.width,640);assert.equal(lowCanvas.height,480);assert.equal(lastRecorder.options.videoBitsPerSecond,2500000);assert.equal(el['#recProfile'].disabled,true);
vm.runInContext('recStop()',ctx);assert.equal(trackStops,1);assert.equal(audioStops,0);assert.equal(el['#recProfile'].disabled,false);
el['#recProfile'].value='standard';vm.runInContext('recStart()',ctx);assert.equal(streamRates.at(-1),60);assert.equal(lastRecorder.options.videoBitsPerSecond,12000000);vm.runInContext('recStop()',ctx);assert.equal(trackStops,2);assert.equal(audioStops,0);
console.log('Light recording dimensions, frame cadence, audio preservation and cleanup verified');
