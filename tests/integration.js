// Executes the application against a minimal element adapter, not a browser.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const read=p=>fs.readFileSync(p,'utf8'),base='docs/'
let src=read('TB_Step4_Release_Preview.html')
assert.equal(src,read('docs/index.html').replace(/<script src="([^"]+)"><\/script>/g,(_,p)=>'<script>'+read(base+p)+'</script>').replace(/<link rel="stylesheet" href="([^"]+)">/,(_,p)=>'<style>'+read(base+p)+'</style>'))
let results=[],markup={},now=()=>performance.now(),elems={},fire=null
function element(id){return elems[id]??={id,innerHTML:'',querySelectorAll:()=>[],focus(){},scrollIntoView(){},querySelector:()=>element('empty')}}
const ctx=vm.createContext({location:{hash:'#home'},scrollTo(){},document:{getElementById:element,querySelector:s=>element(s),querySelectorAll:()=>[]},setInterval(fn){fire=fn;return 1},clearInterval(){fire=null}})
const run=s=>vm.runInContext(s,ctx),view=element('view')
for(let m of src.matchAll(/<script>([\s\S]*?)<\/script>/g))run(m[1])
const test=(s,n)=>{assert(run(s),n||s);results.push(n||s)}
function snap(id){let text=['head','sub','view'].map(k=>element(k).innerHTML).join('');assert(!text.includes('undefined'),id+' '+text.match(/.{0,45}undefined.{0,55}/)?.[0]);markup[id]=text}
function nav(p){ctx.location.hash='#'+p;run('render()');snap(p)}
let times={}
for(let p of run('Object.keys(pages)')){let t=now();nav(p);times[p]=+(now()-t).toFixed(2)}
nav('power')
test("plot().includes('8.5')&&plot().includes('29.5')&&!plot().includes('data-y=\"2026\"')")
run("vSet('metric',2)");test("plot().includes('41.2%')&&plot().includes('5.3%')")
run("vSet('raw',1)");test("plot().includes('52.4%')")
run("vSet('spec',2);vSet('raw',0)");test("plot().includes('10.7%')")
run("resetPower();play()");fire();test('year===1989');run('play()');assert(!fire)
run('provisional=true;toYear(2026)');test("more().includes('156 / 664')&&more().includes('17,747')")
run('omit=true;refresh()');test("more().includes('15 / 563')")
run('vSet("kind",2);setDir(1);render()');snap('citations');test("more().includes('89 / 1448')&&more().includes('33 / 180')")
run('resetPower();toYear(1988);render()');snap('empty')
for(let i=0;i<5;i++){run('readStory('+i+');render()');snap('story'+i)}
nav('rounds')
for(let i=0;i<3;i++){
 run('selectRound('+i+');advance(4)');test('st===0&&picks[ri]===null')
 for(let j=0;j<4;j++){run('advance('+j+')');snap('R'+i+'s'+j);test("!view.innerHTML.includes(D.round[ri].result)")}
 test("view.innerHTML.includes('disabled')");run('predict(0);advance(4)');test("view.innerHTML.includes(D.round[ri].result)&&view.innerHTML.includes(answer(D.round[ri]))")
 snap('result'+i)
 if(i!==1)run("method='MEG';resultMatrix();method=''")
 run('advance(5)');snap('cards'+i);run('advance(6)');snap('next'+i);run("updates[ri]='保留';predict(null);advance(4)");test('st===3&&updates[ri]===""&&picks[ri]===null')
}
nav('evidence')
test("board().split('<details').length===51")
run("filters={round:'R03',method:'MEG',feature:'Connectivity',theory:'G'}");test("board().includes('E12')&&!board().includes('E13')")
run("filters.status='Not Tested'");test("board().includes('一致する条件')");run("filters={}")
nav('history');run("hy=1988");test("historyList().includes('Baars')&&!historyList().includes('H25')")
nav('network');for(let j=-7;j<7;j++){run('connect('+j+')');test('mapView().length>500')}
nav('lab');for(let j=0;j<5;j++){run('pickLab('+j+')');snap('L0'+(j+1))}
run("pickLab(1);runCircuit()");fire();test('tick===4&&circuit().includes("1000")');run("runCircuit();cut=true;redraw()");test('stream(initial,loop,cut)[tick]===0')
run("pickLab(2);direction(1)");test("calculator().includes('0.5')&&calculator().includes('2 ibits')")
run("pickLab(3,'E06');revealed=true;render()");snap('opened');run("saveJudgment()");test('logbook.length===0');run("memo='<x>';saveJudgment();setTarget('E27');revealed=true");test("notebook().includes('同じデータを再び')&&notebook().includes('&lt;x&gt;')")
run("memo='注意';saveJudgment();reverseLog(false)");test("logbook.length===1&&target==='E06'");run("reverseLog(true)");test("logbook.length===0")
run("pickLab(4);preset(2)");test("pci().includes('8 行　 /　2 列型')")
fs.writeFileSync('validation/integration.json',JSON.stringify({kind:'Node VM / no layout',results,times,states:Object.keys(markup)},null,2))
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(markup))
console.log(results.length,'assertions',Object.keys(markup).length,'states',times)
