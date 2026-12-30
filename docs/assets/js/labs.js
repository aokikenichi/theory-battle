let labID=0,loop=true,cut=false,initial=1,tick=3,cur=3,fut=3,past=3,dir=0
let logbook=[],target='E06',pre=1,post=1,memo='',notice='',columns=pattern(8,8),saved=pattern(8,8),spanRows=8,periodLen=8
const labGo=(j,t,id='')=>`<a class=btn href="#lab" onclick="pickLab(${j},'${id}')">${t} →</a>`
function pickLab(j,id=''){
 if(timer){clearInterval(timer);timer=null}
 labID=ints(j,4);if(id)setTarget(id,false)
 if(page==='lab'){
  render()
  document.querySelector('.labnav button.on')?.focus({preventScroll:true})
 }
}
function lab(){
 let l=D.lab[labID]
 return title('Interactive Lab','予想する。切る。もう一度見る。')+
 '<div class="row labnav">'+switches(D.lab.map(l=>l.id+' '+l.title),labID,'pickLab')+'</div>'+
 `<div class="panel labpanel">${tag(l.id+'　/　'+l.title)}<h2>${['どこで、いつ、何が変わる？','その信号は、元の場所に戻るか。','一つの未来が、二つに割れる。','同じ記録を、もう一度読む。','同じ16点で、どこまで違う？'][labID]}</h2><p>${l.guide}</p><div id=bench>${experiment()}</div><div class=note>${l.limitations}</div><small>${l.basis}　${doi(l.references,'原典')}　${go('math','数式と定義','')}</small></div>`
}
function experiment(){return [()=>`<div class="panel night">${roundLinks()}<p>問い → 予測 → 実験 → 自分の予想 → 結果 → 証拠 → 次の検証。各ラウンドは前回の段階から再開します。</p></div>`,circuit,calculator,notebook,pci][labID]()}
function redraw(){
 const x=document.querySelector('.labpanel .scroll')?.scrollLeft||0
 replaceAt('bench',experiment())
 const s=document.querySelector('.labpanel .scroll');if(s)s.scrollLeft=x
}
const bits=x=>x.toString(2).padStart(4,'0').split('').reverse().join('')
function runCircuit(){
 if(timer){clearInterval(timer);timer=null}
 else{if(tick>=6)tick=0;timer=setInterval(()=>{if(++tick===6){clearInterval(timer);timer=null}redraw()},800)}
 redraw()
}
function circuit(){
 let a=stream(initial,loop,cut),b=stream(initial,loop,!cut),on=a[tick]
 let wires=seq(3).map(j=>`<path d="M${77+115*j} 61h54" class="${j===1&&cut?'missing':on>>j&1?'live':''}"/>`).join('')+`<path d="M395 88V124H50V89" class="${cut||!loop?'missing':on&8?'live':''}"/>`
 let nodes=seq(4).map(j=>`<circle cx="${50+j*115}" cy="61" r="25" fill="${on>>j&1?'#ffcd62':'#263d50'}" stroke="#93b2cd"/><text y="68" x="${50+j*115}" text-anchor="middle" fill="${on>>j&1?'#122435':'white'}" font-size="20">${'ABCD'[j]}</text>`).join('')
 return `<div class=row>${btn('再帰 D→A '+(loop?'あり':'なし'),'loop=!loop;redraw()',loop)}${btn('群間を切断','cut=!cut;redraw()',cut)}${choose('初期状態 ABCD',seq(16),initial,'initial=+this.value;tick=0;redraw()',bits)}</div>
 <div class=two><div><div class="night scope">${tag('V09　/　t = '+tick+'　 '+bits(on))}${svg(445,155,`<defs><marker id=arrow markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="#9fc4eb" d="M0 0L6 3L0 6Z"/></marker></defs><g class=wires>${wires}</g>${nodes}`,'A B C D の活動 '+bits(on))}<small>黄は活動、破線は切断。矢印は次の伝播方向。</small></div>
 <div class=row>${btn(timer?'停止':'▷ 再生','runCircuit()')}${btn('1手進む','tick++;redraw()',false,tick>=6||!!timer)}${btn('初期化','if(timer)runCircuit();tick=3;initial=1;loop=true;cut=false;redraw()')}</div>
 <div class=row>時刻 ${switches(seq(7),tick,'gotoTick',!!timer)}</div>
 <p>t0〜${tick} で ${bits(a.slice(0,tick+1).reduce((x,y)=>x|y)).replaceAll('0','').length} 点に到達。全7時点で ${bits(a.reduce((x,y)=>x|y)).replaceAll('0','').length} 点。</p></div>
 ${table(['t','A','B','C','D',cut?'接続時':'切断時'],a.map((n,j)=>[j===tick?'▶ '+j:j,...bits(n).split('').map(v=>`<span class="bit b${v}">${v}</span>`),bits(b[j])]))}</div>
 <p>各入力の OR を同時に更新し、入力なしを0とします。切断すると B→C と D→A が外れます。再帰設定を固定して比べると、全16入力のうち <b>${mismatch(loop)} 通り</b> で次の状態が異なります。</p>
 ${det('全16通りを比べる',table(['ABCD','接続','切断','差'],seq(16).map(n=>{let x=transit(n,loop,false),y=transit(n,loop,true);return [bits(n),bits(x),bits(y),x==y?'同じ':'≠']})))}${labGo(2,'確率で切断を考える')}`
}
function gotoTick(j){tick=j;redraw()}
function calculator(){
 let {m,part,base,cause,effect,ie,ic}=intrinsic(cur,fut,past,dir)
 const mat=t=>table(['今 ＼ 次',...states],t.map((r,j)=>[(j===cur?'▶ ':'')+states[j],...r.map((x,k)=>`<b class="bit b${x?'1':'0'}">${k===fut&&j===cur?'● ':''}${x}</b>`)]))
 return `<p>IIT 4.0　/　Small-System Intrinsic Information Calculator</p>
 <div class="night scope"><div class="row wide"><strong>A′ = B　　B′ = A</strong><span>${states[cur]} → ${states[fut]}</span></div>
 ${svg(400,95,`<g stroke-width="3" fill="none"><path stroke="${dir===1?'#ffbd65':'#a9d6ff'}" stroke-dasharray="${dir===1?'4 5':'none'}" d="M72 29H321l-10 -6m10 6l-10 6"/><path stroke="${dir===2?'#ffbd65':'#a9d6ff'}" stroke-dasharray="${dir===2?'4 5':'none'}" d="M321 66H72l10 -6m-10 6l10 6"/></g><g fill="white" text-anchor="middle" font-size="17"><text x="36" y="52">A ${states[cur][0]}</text><text x="363" y="52">B ${states[cur][1]}</text><text x="198" y="20">${dir==1?'公平ビット':'A → B'}</text><text x="198" y="89">${dir==2?'公平ビット':'B → A'}</text></g>`,'2ビット相互コピーと片方向の分割')}</div>
 <div class=row>${choose('現在 s',seq(4),cur,'cur=+this.value;redraw()',i=>states[i])}${choose('候補未来 e',seq(4),fut,'fut=+this.value;redraw()',i=>states[i])}${choose('候補過去 c',seq(4),past,'past=+this.value;redraw()',i=>states[i])}${btn('初期化','cur=fut=past=3;dir=0;redraw()')}</div>
 <div class=row>${switches(['無切断','A→B を分割','B→A を分割'],dir,'direction')}</div>
 <div class=two><div><h3>介入 TPM</h3>${mat(m)}</div><div><h3>${dir?'分割後':'比較用（同じ TPM）'}</h3>${mat(part)}</div></div>
 <p>● の遷移確率　${effect[fut]} → <strong>${part[cur][fut]}</strong>。切った入力を独立な0と1で置き換え、各1/2で平均します。</p>
 <h3>元の系の分布と内在情報</h3><p>4状態に各1/4で介入。基準 p(e) は列の平均、p(c|s) は p(s|do(c)) × ¼ / p(s)。</p>
 ${table(['候補',...states],[['基準',...base],['効果',...effect],['原因',...cause]])}
 <div class="two dueltext"><div>効果側 iiₑ　<b>${ie} ibits</b><p>${effect[fut]?effect[fut]+' × log₂('+effect[fut]+' / '+base[fut]+')':'重み0の極限は0'}</p></div><div>原因側 ii꜀　<b>${ic} ibits</b><p>${cause[past]?cause[past]+' × log₂('+m[past][cur]+' / '+base[cur]+')':'重み0の極限は0'}</p></div></div>
 <small>原典 式5〜9。各候補についての部分量です。原因側の対数の中は過去から現在への順方向確率。分割の切替は比較用 TPM にだけ作用します。</small>`
}
function direction(j){dir=j;redraw()}
const opinions=['強まった','保留','弱まった']
function setTarget(id,draw=true){target=id;pre=post=1;memo=notice='';revealed=false;if(draw)redraw()}
function startTheory(v){setTarget(D.evidence.find(e=>e.theory==v&&e.prediction&&e.id!=='E16').id)}
function saveJudgment(){
 try{if(!revealed)return;record(logbook,target,pre,post,memo);notice='記録しました。続けて同じ予測の別条件も読めます。';pre=post;memo='';revealed=false}
 catch{notice='理由を1〜300字で入力してください。'}redraw()
}
function reverseLog(clear){undo(logbook,clear);let last=logbook.at(-1);setTarget(last?.id||'E06',false);if(last)pre=post=last.after;notice=clear?'全記録を消去しました。':'直前の判断に戻しました。';redraw()}
function notebook(){
 let e=ev(target),l=D.evidence.filter(x=>x.theory===e.theory&&x.id!=='E16'),pid=e.prediction||'外部',key=x=>x.prediction||'外部'
 return `<small>個人の判断です。支持率や事後確率には換算せず、外部にも送信しません。このページのメモリーのみ。再読み込みでも消去されます。条件を変更すると未保存の入力を破棄します。</small>
 <div class=row>${choose('理論',T,e.theory,'startTheory(this.value)',v=>v==='G'?'GNWT':'IIT')}${choose('予測',distinct(l.map(key)),pid,'changePrediction(this.value)')}
 ${choose('条件',l.filter(x=>key(x)===pid).map(x=>x.id),target,'setTarget(this.value)',id=>id+' '+ev(id).method+' '+ev(id).feature+' '+(ev(id).roi||''))}</div>
 <h3>${D.predictions[pid]?.text||D.claims[e.claim]}</h3><p>${e.condition}</p>
 ${choose('読む前の見方',seq(3),pre,'pre=+this.value',i=>opinions[i],revealed)}
 ${revealed?`<div class=note>${e.dataset?logbook.some(x=>x.dataset===e.dataset)?'同じデータを再び見ています。独立した追試には数えません。':'データセット '+e.dataset:'データの重複・独立性は不明です。'}</div>${card(e).replace('<details ','<details open ')}
 ${choose('読んだ後',seq(3),post,'post=+this.value',i=>opinions[i])}<label>判断の理由（1〜300字）<textarea autocomplete=off spellcheck=false maxlength=300 oninput="memo=this.value">${esc(memo)}</textarea></label>
 ${btn('履歴に記録','saveJudgment()',true)}${btn('入力を戻す','revealed=false;redraw()')}`:btn('証拠を開く',"revealed=true;notice='';redraw()",true)}
 <p role=status>${notice}</p><section><h3>あなたの判断の変化</h3>${distinct(logbook.map(x=>x.dataset)).map(d=>tag(d+' ／ 同じ記録　'+logbook.filter(x=>x.dataset===d).map(x=>x.id).join('・'))).join('')}${logbook.map((x,j)=>`<article class=trail><small>STEP ${j+1}　${x.id}　${ev(x.id).prediction||ev(x.id).feature}　${x.dataset||'独立性不明'} ${x.repeat?'・同じデータ':''}</small><h3>${opinions[x.before]} → ${opinions[x.after]}</h3>${esc(x.why)}</article>`).join('')||'記録はまだありません。'}<div class=row>${btn('末尾を撤回','reverseLog(false)',false,!logbook.length)}${btn('全記録を消去','reverseLog(true)',false,!logbook.length&&!revealed&&!memo)}</div></section>${go('next','何を見たら考えが変わる？')}`
}
function changePrediction(v){setTarget(D.evidence.find(e=>e.theory===ev(target).theory&&(e.prediction||'外部')===v).id)}
function preset(j){
 columns=[Array(16).fill(1),pattern(8,8),[255,255,...Array(14).fill(0)],Array(16).fill(0),Array(16).fill(255)][j];redraw()
}
function grid(v,edit){
 return '<div class="pixels '+(edit?'edit':'mini')+'">'+seq(8).map(i=>v.map((x,j)=>{let on=!!(x>>i&1);return edit?`<button aria-label="行${i+1} 時刻${j+1}" aria-pressed="${on}" onclick="columns[${j}]^=${1<<i};redraw()">${on?'•':''}</button>`:`<i class="b${+on}"></i>`}).join('')).join('')+'</div>'
}
function pci(){
 let count=v=>v.map(x=>x.toString(2)).join('').replaceAll('0','').length
 return `${tag('人工二値配列　•　縦 8 空間 × 横 16 時刻')}<div class=row>${switches(['1行に集中','斜めに2周','全行を2回','全消灯','全点灯'],-1,'preset')}</div>
 <div class=row>${choose('使用行数',seq(8).map(i=>i+1),spanRows,'spanRows=+this.value')}${choose('反復の長さ',seq(16).map(i=>i+1),periodLen,'periodLen=+this.value')}${btn('周期配置を作る','columns=pattern(spanRows,periodLen);redraw()')}</div>
 <small>指定した長さで先頭行へ戻ります。点を押して個別に編集できます。時刻は左から右へ。</small>
 <div class=scroll>${grid(columns,true)}</div><div class=row>${btn('比較用に固定','saved=columns.slice();redraw()')}${btn('列順を反転','columns.reverse();redraw()')}${btn('初期化','saved=pattern(8,8);spanRows=periodLen=8;preset(1)')}</div>
 <div class=two>${[saved,columns].map((v,i)=>`<div>${tag(i?'編集中':'固定した配置')}${grid(v,false)}<b>${count(v)} 点　 /　活動 ${diversity(v)[0]} 行　 /　${diversity(v)[1]} 列型</b></div>`).join('')}</div>
 <p>${count(saved)===count(columns)?'同じ点数です。広がりと多様さを比べてください。':'活動点数も変わっています。'} 空の列も1種類です。全消灯なら0行・1型。列の順序だけを変えても両指標は変化しません。</p><small>実際の PCI は摂動後の時空間パターンを評価します。ここで数える2指標には時間順序の情報がありません。</small>`
}
