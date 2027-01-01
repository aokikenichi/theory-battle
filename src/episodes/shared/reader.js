
const $=s=>document.getElementById(s),view=$('view'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),link=(url,t)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url).replaceAll('"','&quot;')}">${esc(t)} ↗</a>`
const colors=['#1056b6','#b53813','#007365','#8550ad','#755611'],sign=['●','◆','▲','■','✦'],pages={overview:'対戦カード',rounds:'ラウンド',lab:'実験室',evidence:'証拠',history:'論争史',math:'数理',future:'再考',library:'原典'}
const symbol=i=>`<span style="color:${colors[i]}">${sign[i]}</span>`,tag=s=>`<div class=tag>${s}</div>`,panel=s=>`<div class=panel>${s}</div>`,note=s=>`<p class=note>${s}</p>`,call=s=>`<div class=call>${s}</div>`
const keys=Object.keys(DATA),state={},f=(v,n=2)=>Number(v).toFixed(n),pct=x=>f(100*x,2)+'%',sum=a=>a.reduce((b,c)=>b+c,0)
let D,S,page,i
function url(p,j=0){return '#'+D.id.toLowerCase()+'/'+p+'/'+(j+1)}
const btn=(p,t,j=0,cl='')=>`<a class="btn ${cl}" href="${url(p,j)}">${t}</a>`
const refs=a=>a.map(k=>`<a class=ref title="${D.sources.find(s=>s.id===k).by}" href="${url('library',Number(k.slice(-2))-1)}">[${k.slice(-3)}]</a>`).join('')
const heading=(a,b,c='')=>`<div class=intro>${tag(D.id+'　/　'+a)}<h1>${b}</h1>${c?'<p>'+c+'</p>':''}</div>`
const tabs=(a,k)=>`<div class=tabs>${a.map((r,j)=>btn(k,('0'+(j+1)).slice(-2)+'　'+(r.name||r.title),j,j===i?'sel':'')).join('')}</div>`
const logo=`<svg viewBox="0 0 40 38" aria-hidden="true"><path fill="#78baff" d="M0 3H25L7 35H0Z"/><path fill="#ff815b" d="M40 35H15L33 3H40Z"/></svg>THEORY BATTLE`
function overview(){
 return `<div class="hero night"><div class=text>${tag(D.id+'　 /　'+D.field+'　 /　'+D.subtitle)}<h1>${D.question}</h1><p>${D.lead}</p><div class=row>${btn('rounds','予想して観戦する →',0,'gold')}${btn('lab',D.id==='TB-023'?'1980年から始める':'実験室へ',0,'ghost')}${''}</div></div><div class=art style="background-image:url(${D.img})"></div></div>
 ${tag('Tale of the Tape')}<h2>${D.title}</h2><div class=grid>${D.theories.map((t,j)=>`<article class="panel team" style="--tone:${colors[j]}"><h3>${symbol(j)} ${t.name}</h3><p>${t.principle}</p>${tag('着眼点')}<p>${t.expect}</p>${tag('難所')}<p>${t.limit}</p>${refs(t.sources)}</article>`).join('')}</div>
 <div class=grid>${panel(tag('The Rounds')+'<h3>争点を選ぶ</h3><div class=list>'+D.rounds.map((r,j)=>`<a href="${url('rounds',j)}">0${j+1}　${r.name}　→</a>`).join('')+'</div>')}${panel(tag('Interactive Lab')+'<h3>手を動かす</h3><div class=list>'+D.labs.map((r,j)=>`<a href="${url('lab',j)}">0${j+1}　${r.title}　→</a>`).join('')+'</div>')}</div>`
}
function evidenceCard(e){
 return `<article class="panel"><div class="row spread"><small>${e.id}　/　${e.claimId.slice(-3)}</small><span class=pill>${e.status}</span></div><h3>${e.claim}</h3>${note(e.theory.map(k=>D.theories.find(t=>t.id===k).name).join(' × '))}<b>論点</b>　${e.argument}<br><b>条件</b>　${e.condition}<div class=call>${e.result}</div><b>読み方</b>　${e.interpretation}<p class=note>限界　${e.limit}</p>${refs(e.sources)} <small>${e.dataset}</small></article>`
}
function pick(j){S.pick[i]=j;redraw('answer')}
function rounds(){
 let r=D.rounds[i],p=S.pick[i],ev=D.ev.filter(e=>e.round===r.id)
 return heading('The Rounds','先に、あなたの予想を。')+tabs(D.rounds,'rounds')+panel(tag('ROUND 0'+(i+1)+'　 /　'+r.kind+'　 /　編集部の設問')+'<h2>'+r.question+'</h2>'+note(D.theories.map(t=>t.name).join('　 /　'))+'<p>'+r.context+'</p><div class="row choices">'+r.choices.map((c,j)=>`<button class="${p===j?'on':''}" onclick="pick(${j})">${String.fromCharCode(65+j)}　${c}</button>`).join('')+'</div>')+
 `<div id=answer tabindex="-1">${p==null?note('選ぶと資料を開きます。共同の対決実験や事前登録された問いではありません。'):`<div class="row spread"><h3>あなたの予想　${r.choices[p]}</h3><button onclick="pick(null)">選び直す</button></div>${call(r.feedback[p])}${illustrate(i)}<div class=grid>${ev.map(evidenceCard).join('')}</div>${call('<b>次の問い</b>　'+r.next)}${i===3?btn('lab','実験室で試す →',0,'solid'):btn('rounds','次のラウンド →',i+1,'solid')}`}</div>`
}
function evidence(){
 let a=D.ev.filter(e=>(!S.filter||e.theory.includes(S.filter))&&(!S.dataset||e.dataset===S.dataset))
 return heading('Evidence Board','何を、どこまで言えるか','同じデータや論証には同じ末尾の識別子を付けています。行数は独立した支持の票数を表しません。')+`<div class=tabs>${[['filter',D.theories.map(t=>[t.id,t.name]),'全ての立場'],['dataset',[...new Set(D.ev.map(e=>e.dataset))].map(k=>[k,k.slice(7)]),'全ての資料']].map(([k,l,b])=>`<select aria-label="${b}" onchange="S.${k}=this.value;redraw()"><option value="">${b}</option>${l.map(([v,t])=>`<option value="${v}" ${S[k]===v?'selected':''}>${t}</option>`).join('')}</select>`).join('')}<b>${a.length} 件</b></div>`+(a.length?'<div class=grid>'+a.map(evidenceCard).join('')+'</div>':call('この組み合わせの記録はありません。別の資料を選んでください。'))
}
function historyPage(){
 let a=D.events,j=S.year??a.length-1,e=a[j]
 return heading('Power Balance　 /　 Battle Chronicle','何が論争を動かしたか',D.method)+panel(tag('年を選ぶ　 /　収録した節目のみ・等間隔')+'<div class=track>'+a.map((r,v)=>`<button class="${j===v?'on':''}" onclick="S.year=${v};redraw()">${r.year}</button>`).join('')+'</div><span class=year>'+e.year+'</span><h2>'+e.name+'</h2><p>'+e.change+'</p>'+refs(e.sources))+
 '<div class=grid>'+panel(tag('Theory Network　 /　編集模式図')+D.edges.map(([a,b,c])=>`<div class=flow><b>${a}</b><span>${b} →</span><b>${c}</b></div>`).join(''))+panel(tag('研究の流れ　 /　'+e.year+'年まで')+a.slice(0,j+1).reverse().map(e=>`<div class=line><b>${e.year}　${e.name}</b><br>${e.change} ${refs(e.sources)}</div>`).join(''))+'</div>'
}
function foundation(l){return `<div class=formula>${l.formula}</div><p>${l.algorithm}</p>${call('<b>検算</b>　'+l.check)}${note('適用限界　'+l.limit)}${refs(l.sources)}`}
function math(){return heading('Mathematical Foundations','式から実験へ','式と計算例は教材用に再構成。図の入力を変えるには各実験室へ。')+D.labs.map((l,j)=>panel(tag(l.id)+'<h2>'+l.question+'</h2>'+foundation(l)+mini(j)+btn('lab','図を操作する →',j))).join('')}
function future(){return heading('What Would Change Your Mind?','判断を更新する条件は？')+panel(tag('現在の見取り図　 /　編集判断')+'<h2>'+D.consensus+'</h2>'+D.theories.map(t=>refs(t.sources)).join(' ')+call(D.future)+'<label>あなたの判断と、それを変える証拠<textarea rows=4 style="width:100%;font:inherit" oninput="S.memo=this.value">'+esc(S.memo||'')+'</textarea></label>'+note('送信・永続保存なし。再読み込みで消去。')+'<button onclick="S.memo=\'\';redraw()">消去</button>')+D.rounds.map((r,j)=>`<div class=line>${btn('rounds',r.name,j)}　${r.choices[S.pick[j]]||'未回答'}</div>`).join('')}
function library(){
 return heading('Library & Methods','原典とデータの読み方','2026年12月31日確認。資料名は要約を含みます。書誌のみの場合は本文未確認。')+panel(D.method+call(D.notes)+(D.credits||'')+note('観測・原著報告と教材計算を分け、解釈は編集部の整理として掲載。予想やメモは送信しません。表紙はAI生成のイメージです。'))+D.sources.map((s,j)=>`<div id="source${j}" class="line lit ${i===j?'highlight':''}"><b>${s.id}　${s.by}</b>　${s.title}<br>${link(s.url,s.doi||s.url)}<br>${note(s.verification+'　 /　'+D.ev.filter(e=>e.sources.includes(s.id)).map(e=>e.id.slice(-3)).join(' '))}</div>`).join('')
}
function redraw(target){
 view.innerHTML=({overview,rounds,lab,evidence,history:historyPage,math,future,library})[page]()+`<div class="row spread next">${btn('overview','↑ '+D.id)}${btn('library','出典・方法 ↗')}${page==='library'?'':btn(Object.keys(pages)[Object.keys(pages).indexOf(page)+1],'次へ　'+Object.values(pages)[Object.keys(pages).indexOf(page)+1]+' →',0,'solid')}</div>`
 if(D&&page==='lab')refresh()
 if(target&&$(target)){let node=$(target);node.focus({preventScroll:true});if(node.getBoundingClientRect().top>innerHeight*.52)node.scrollIntoView({block:'start'})}
}
function route(){
 let [key,p,j]=location.hash.slice(1).split('/')
 D=DATA[keys[0]];page=key===keys[0]&&Object.hasOwn(pages,p)?p:'overview'
 if(D){S=state[D.id]??={pick:[],controls:{},judges:[]};i=Math.min((page==='library'?D.sources:page==='lab'?D.labs:D.rounds).length-1,Math.max(0,parseInt(j)||1)-1);i=Math.max(i,0)}
 document.body.className=D?'':'home'
 document.title=D?D.jp+' | '+pages[page]+' • THEORY BATTLE':'THEORY BATTLE • Multi-Episode'
 $('head').innerHTML=`<div class=wrap><a class=logo aria-label="Theory Battle Home" href="../../">${logo}</a><a class=portal-home href="https://aokikenichi.github.io/">← 個人サイト TOP</a><nav><a class=active href="../../#arena">← Battle Arena</a><a href="${url('overview')}">${D.id}</a><a href="${url('lab')}">Lab ↗</a></nav></div>`
 $('sub').innerHTML=D?'<div class=wrap>'+Object.entries(pages).map(([p,n])=>`<a ${p===page?'aria-current="page"':''} class="${p===page?'sel':''}" href="${url(p)}">${n}</a>`).join('')+'</div>':''
 if(location.protocol==='file:'){
  for(const a of document.querySelectorAll('header a,footer a')){
   const path=a.getAttribute('href')
   if(path.startsWith('../../')&&(path.endsWith('/')||path.includes('/#')))
    a.setAttribute('href',path.replace(/\/(?=#|$)/,'/index.html'))
  }
 }
 redraw();window.scrollTo(0,0);view.focus({preventScroll:true})
 if(D&&page==='library'&&j&&+j>0&&(S.jump||+j>1)){$('source'+i).scrollIntoView({block:'center'})}
}
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&D){S.jump=a.classList.contains('ref');if(a.getAttribute('href').startsWith('#')&&a.hash&&a.hash===location.hash){e.preventDefault();route()}}})
window.onhashchange=route

