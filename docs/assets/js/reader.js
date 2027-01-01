const $=s=>document.getElementById(s),view=$('view'),W=D.works,all=Object.keys(W),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),link=(url,t)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url).replaceAll('"','&quot;')}">${esc(t)} ↗</a>`,doi=(d,t)=>link('https://doi.org/'+encodeURI(d).replaceAll('#','%23').replaceAll('?','%3F'),t),paper=(id,t)=>W[id].doi?doi(W[id].doi,t||W[id].title):link('https://openalex.org/'+id,t||W[id].title),N='10.1038/s41586-025-08888-1',P='10.1371/journal.pone.0268577',refs=()=>doi(P,'2023 Protocol')+'　'+doi(N,'2025 Nature')+'　'+link('https://pubmed.ncbi.nlm.nih.gov/40307561/','図説明'),btn=(t,c,a=false,d=false)=>`<button onclick="${c}" class="${a?'on':''}" aria-pressed="${!!a}" ${d?'disabled':''}>${t}</button>`,go=(p,t,cl='solid')=>`<a class="btn ${cl}" href="#${p}">${t} →</a>`,tag=t=>`<div class=tag>${t}</div>`,title=(t,h,p='')=>tag(t)+`<h1>${h}</h1><p class=lead>${p}</p>`,table=(h,rows)=>`<div class=scroll><table><thead><tr>${h.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`,det=(t,h)=>`<details><summary>${t}</summary>${h}</details>`,svg=(w,h,s,l='模式図')=>`<svg role="img" aria-label="${l}" viewBox="0 0 ${w} ${h}">${s}</svg>`
const pages={home:'Home',arena:'Arena',overview:'概要',tape:'理論比較',power:'研究勢力',rounds:'3つの対決',evidence:'証拠',history:'論争史',network:'理論地図',math:'数理',lab:'Lab',next:'次の問い',library:'資料・方法',about:'About',news:"What’s New"}
let page,timer
function render(){
clearInterval(timer);timer=null;page=location.hash.slice(1);if(!Object.hasOwn(pages,page))page='home'
let nav=(p,t)=>`<a class="${page==p?'active':''}" ${page===p?'aria-current="page"':''} href="#${p}">${t||pages[p]}</a>`
$('head').innerHTML=`<div class=wrap><a href="#home" class=logo aria-label="Theory Battle Home">${svg(40,38,'<path fill="#76baff" d="M0 3H25L7 35H0Z"/><path fill="#ff815b" d="M40 35H15L33 3H40Z"/>','TB')}THEORY BATTLE</a><a href="https://aokikenichi.github.io/" class="portal-home" style="font-size:13px;font-weight:600;white-space:nowrap">← 個人サイト TOP</a><nav>${nav('arena','Battle Arena')+nav('overview','TB-001 意識研究')+nav('news')+nav('about')}</nav></div>`
$('sub').innerHTML=['home','arena','news','about'].includes(page)?'':`<div class="wrap tabs" role="navigation" aria-label="対決の各章">${Object.keys(pages).slice(2,13).map(p=>nav(p)).join('')}</div>`
document.querySelector('.tabs .active')?.scrollIntoView({block:'nearest',inline:'center'})
document.title=(page==='home'?'Where Great Ideas Clash. 学問を遊び直す。':pages[page])+' | THEORY BATTLE'
view.innerHTML=({home,arena,overview,tape,power,rounds,evidence,history:chronicle,network,math,lab,next,library,about,news})[page]() + supplement(page)
centerPlot();scrollTo(0,0);afterView()
}
onhashchange=()=>{render();if(page!=='rounds'&&!(page==='evidence'&&spot))view.focus({preventScroll:true})}
function faces(){
let seed=111,rand=()=>((seed=seed*16807%2147483647)/2147483647)
function face(color,flip){
let d='M62 410 Q116 336 82 283 C-42 100 118 -12 236 66 Q284 96 275 159 Q266 173 294 211 Q302 223 275 225 L279 240 L266 246 L277 254 L269 265 Q280 297 251 300 L208 298 Q191 320 236 410'
let s='',pts=[]
for(let i=0;i<60;i++){let t=i/60;s+=`<path d="${d}" transform="translate(${(flip?57:99)*t} ${191*t}) scale(${1-t} ${1-t})" stroke-width="${i%6?1:2}" opacity="${0.94-.75*t}"/>`}
for(let j=0;j<85;j++){let a=rand()*6.28,r=Math.sqrt(rand()),x=157+106*r*Math.cos(a),y=143+84*r*Math.sin(a);pts.push([x,y])}
pts.forEach(([x,y],i)=>{pts.slice(i+1).forEach(([a,b])=>{if(Math.hypot(x-a,y-b)<(flip?39:27)||(!flip&&i==1))s+=`<path d="M${x} ${y}L${a} ${b}" opacity=".7"/>`});s+=`<circle cx="${x}" cy="${y}" r="${i%8?1.7:4}" fill="${i%8?color:'white'}"/>`})
return `<g transform="${flip?'translate(640 0) scale(-1 1)':''}" stroke="${color}" fill="none"><path d="${d}" fill="${color}" fill-opacity=".09" stroke-width="2"/>${s}</g>`}
return svg(640,440,`<circle cx="320" cy="220" r="211" stroke="#486178" stroke-dasharray="2 6" fill="none"/><path d="M320 10V430M0 210H640" stroke="#8091a5" stroke-dasharray="4 8"/>${face('#62afff',0)+face('#ff865c',1)}<circle cx="320" cy="211" r="6" fill="#ffca60"/>`,'意識に向き合う二つの視点。放射状の共有と相互結合を描いた表紙イラスト')
}
const duel='<div class=duel><span class=g>GNWT</span> <i>vs.</i> <span class=i>IIT</span></div>'
const battles=D.arena.cards.map(c=>location.protocol==='file:'&&c.route.endsWith('/')?
 {...c,route:c.route+'index.html'}:c)
const planned=D.catalog.filter(([id])=>!battles.some(c=>c.id===id))
const total=k=>battles.reduce((a,c)=>a+c[k],0)
function cards(){
 return '<div class="matches">'+battles.map(c=>`
 <a class="match" href="${c.route}" data-id="${c.id}">
  <div class="poster">${c.id==='TB-001'?faces():`<img alt="${c.alt}" src="${c.image}" loading="lazy">`}</div>
  <div class="synopsis"><div class="serial">${c.id}　/　${c.subject}</div>
   <h3>${c.ja}</h3><div class="en" lang="en">${c.title}</div>
   <p>${c.match}</p><div class="hook">${c.description}</div>
   <div class="card-end">${c.rounds} Rounds　${c.labs} Labs <span aria-hidden="true">→</span></div>
  </div>
 </a>`).join('')+'</div>'
}
function home(){
 $('sub').innerHTML=`<div class="night hall"><div class="wrap hero">
 <div class="pitch"><div class="signature">KENICHI AOKI　 /　 THEORY BATTLE</div>
 <h1 lang="en">Where Great <br>Ideas <em>Clash.</em></h1>
 <h2>学問を遊び直す。</h2>
 <p>実験や観測の結果を予想し、証拠を読む。<br>数理モデルを動かすと、考えは変わるだろうか。</p>
 <div class=row>${go('arena','Battle Arena へ','gold')}${go('overview','意識の対決から始める','')}</div></div>
 <div class=panorama>${battles.filter(c=>c.id!=='TB-001').map(c=>`<a href="${c.route}" aria-label="${c.ja}"><img alt="" src="${c.image}"><span>${c.subject}</span></a>`).join('')}</div></div>
 <div class="wrap numbers">${[[battles.length,'Battles'],[total('rounds'),'Rounds'],[total('visualizations'),'Visualizations'],[total('labs'),'Interactive Labs']].map(([n,t])=>`<div><b>${n}</b> ${t}</div>`).join('')}</div></div>`
 return `<div class="row wide lineup"><h2>どの問いに挑む？</h2><a href="#arena">論争の形式から選ぶ →</a></div>`+cards()+
 '<section class=classic>'+tag('Spotlight　 /　TB-001　意識研究')+classic()+'</section>'
}
function arena(){
 return title('Battle Arena','次は、どの問いへ？','6分野の論争を、予想と検証でたどろう。対戦カードから各分野の概要へ進めます。')+
 '<h2 class="tag">公開中　 /　'+battles.length+' Battles</h2>'+cards()+
 '<section><h2>体験から選ぶ</h2><div class=paths>'+battles.map(c=>`<a href="${c.route}"><b>${c.kind} ↗</b><br>${c.subject}　${c.description}</a>`).join('')+'</div></section>'+
 `<section class=future-list><div class=tag>Future Battles　 /　${planned.length}</div><h2>これからの対決候補</h2>
 <p>すべて未制作です。掲載順は制作順を示しません。</p>${planned.map(([id,t,f,p,k])=>`<article class="rule"><div class="tag">${id}　/　${f}</div><h3 lang="en">${t}</h3>${p}<br><small>未制作　/　${k}</small></article>`).join('')}</section>`
}
function classic(){
return `<div class=two><a class=feature href="#rounds" onclick="selectRound(1,false)">${tag('01　 /　 The Rounds　科学的な直接対決　↗')}<h2>二つの理論が、同じ実験に挑んだ。</h2><p>提唱者たちが結果を見る前に予測を決めた。あなたなら、顔が消えた瞬間にも脳は反応すると予想する？</p>${timeline()}<small>COGITATE　 •　 256 人　 /　 3 手法　 /　 Nature 2025</small></a><a class=feature href="#power">${tag('02　 /　 Power Balance　研究勢力の対決　↗')}<h2>両説を扱う文献が、8報から16報へ。</h2><p>全体では3報増。年を動かして、二つの理論が交わる研究を探そう。</p>${bars([[`2020–22　${encounter(2022).label}`,encounter(2022).ratio],[`2023–25　${encounter(2025).label}`,encounter(2025).ratio]],.2)}<small>横軸 0–20%　 /　 Balanced・共通文献の割合</small></a></div><section>${go('arena','26の問いを見る','')}</section>`}
function bars(l,max){return l.map(([t,v])=>`<b>${t}</b><div class=meter><b style="width:${v/max*100}%"></b></div>`).join('')}
function overview(){return title('TB-001　 /　 Where Does Consciousness Happen?','意識はどのように生まれるのか？')+duel+`<div class=two><div><h2 class=g>共有できること。</h2>顔の情報が記憶や判断、行動へ広く届く。GNWTが問うのは、その情報を意識して使えるようになる仕組みだ。</div><div><h2 class=i>切り離せないこと。</h2>目と鼻と口が、一つの顔として経験される。IITはその経験のあり方を、系自身の分割できない因果構造に求める。</div></div><div class="panel night">${tag('The main event　/　COGITATE')}<h2>顔が消えたとき、もう一度「点火」するか。</h2><p>複数の研究室が組み、見ているものの中身を脳活動から読み取った。実験の三つの問いを、あなたも追ってみよう。</p>${roundLinks()}</div><div class=row>${go('tape','まず理論を比べる')}${go('power','研究史をたどる','')}${go('lab','モデルを動かす','')}</div>`}
function diagram(i){
let nodes=[[58,55],[206,55],[58,166],[206,166],[132,110]]
return svg(265,219,`<defs><marker id="a${i}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#263744"/></marker></defs>`+(i?[[0,1],[0,2],[1,3],[2,3],[0,3]]:[[0,4],[1,4],[2,4],[3,4]]).map(([a,b])=>{let [x,y]=nodes[a],[u,v]=nodes[b],l=Math.hypot(u-x,v-y);return `<path d="M${x+22*(u-x)/l} ${y+22*(v-y)/l} L${u-22*(u-x)/l} ${v-22*(v-y)/l}" stroke="#263744" stroke-width="2" marker-start="url(#a${i})" marker-end="url(#a${i})"/>`}).join('')+nodes.slice(0,i?4:5).map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="21" fill="${i?'#b53813':'#1056b6'}"/><text x="${x}" y="${y+5}" fill="white" text-anchor="middle" font-size="13">${i?'ABCD'[j]:['視覚','記憶','判断','行動','共有'][j]}</text>`).join('')+(i?'<path d="M132 10V206" stroke="#172737" stroke-width="3" stroke-dasharray="5 5"/>':''))}
function tape(){return title('Tale of the Tape　/　V01','見えるとは、どういうことか。','意識へのアクセスと、経験そのものの構造。説明の出発点から違う。')+`<div class=two><div class=panel><h3 class=g>GNWT　/　Global Neuronal Workspace</h3>${diagram(0)}局所の信号が再帰的な増幅で閾値を超えると、一気に複数の系で使えるようになる。これが大域的点火のイメージ。</div><div class=panel><h3 class=i>IIT　/　Integrated Information Theory</h3>${diagram(1)}互いに影響する系を点線で分けてみる。部分の集まりにすると、全体が過去と未来に持つ因果の力をどこまで失うか。</div></div><small>教育用の模式図。矢印は相互作用。実際の脳配線や Φ の計算結果ではありません。</small>`+table(['争点','● GNWT','◆ IIT'],[
['提唱・展開','Dehaene、Changeux、Naccache ら','Tononi、Oizumi、Albantakis ら'],['系譜','GWT（1988）から神経実装へ。2001 枠組み、2003 回路','2004 情報統合、2014 3.0、2023 4.0'],['成立条件','長距離再帰結合による大域的な利用可能性','最大の不可還元性を持つ複合体の因果構造'],['機構','高次感覚野と前頭・頭頂系を含むネットワーク','後部皮質が有力な生物学的候補'],['数理','回路の非線形ダイナミクス','状態遷移と分割、φₛ、Φ構造'],['実験予測','前頭前野での内容表現・更新時の点火','後部での内容表現の持続'],['手掛かり',paper('W2144655282','視覚マスキング')+'、'+paper('W2051185859','頭蓋内記録'),paper('W2339840868','後部皮質の議論')+'、PCI は間接的'],['強み','アクセスの時間経過を実装できる','経験の質と構造を形式化する'],['批判と次の問い','報告や注意と分離しても前頭前野は必要か','実脳で厳密量を測れるか。機能が同じ回路をどう識別するか']])+labGo(0,'実験を予想する')+go('math','数式で比べる')+labGo(1,'信号を追う')+labGo(2,'分割を試す')+go('power','研究勢力を見る','')}

let year=2025,spec=1,metric=0,raw=0,share=0,filter=0,events=true,kind=0,omit=false
const specs=['Strict','Balanced','Broad'],yrs=Array.from({length:39},(_,i)=>1988+i),T=['G','I'],names=['GNWT','IIT'],fmt=x=>x==null?'—':x.toLocaleString('en-US',{maximumFractionDigits:1}),rel=w=>W[w].tags[spec],group=(l,t)=>l.filter(w=>rel(w).includes(t)),sum=(l,f)=>l.reduce((v,x)=>v+f(x),0),cnt=l=>sum(l,w=>raw?1:1/rel(w).length),ids=(l,k)=>new Set(l.flatMap(w=>W[w][k])),switches=(opts,v,fn,disabled=false)=>opts.map((x,j)=>btn(x,fn+'('+j+')',v===j,disabled)).join(''),tab=(a,v,k,disabled)=>switches(a,v,'vSet.bind(null,\''+k+'\')',disabled)
let ri=0,st=0,picks=[null,null,null],updates=['','',''],filters={},duration=1.5
const stages=['問い','競合予測','実験','あなたの予想','観測結果','証拠を読む','次の実験'],labels={Support:'＋ 支持',Challenge:'△ 予測に反する',Mixed:'◐ 混合',Inconclusive:'？ 判定不能','Not Tested':'－ 未検証'},badge=e=>`<span class="badge ${e.status}">${labels[e.status]}</span>`
function roundLinks(){return D.round.map((r,j)=>`<a class=btn href="#rounds" onclick="selectRound(${j},false);if(page=='rounds')render()">0${j+1}　${r.title} ↗</a>`).join(' ')}
function timeline(pred=false){return svg(520,pred?158:83,`<rect x="92" y="25" width="${duration*200}" height="24" fill="#a5cbee"/><path d="M32 49H492 M92 17V65 M${92+duration*200} 17V65" fill="none" stroke="#192f43"/><g font-size="14" fill="#182c41"><text x="92" y="14">出現</text><text x="${92+duration*200}" y="14">消失</text><text x="98" y="43">顔　${duration} 秒</text><text x="79" y="79">0 s</text><text x="380" y="79">1.5 s</text><text x="473" y="79">2 s</text></g>${pred?`<text x="14" y="105">GNWT</text><text x="14" y="138">IIT</text><path d="M152 100h40 M${152+duration*200} 100h40" stroke="#1056b6" stroke-width="11"/><path d="M92 132h${duration*200}" stroke="#b53813" stroke-width="11"/>`:''}`,'提示の時間軸')}
function mathReading(){return title('Mathematical Foundations','同じ「情報」に、二つの計算。')+`${intro(14)}<h2 class=g>信号が自分を強めるとき</h2><p>再帰入力が小さな差を増幅する様子を、一つの集団活動 x で考える。</p><div class=formula>x(t+1) = 1 / (1 + exp[−(w x(t) + u − θ)])</div><p>x は0〜1の活動、w は再帰の強さ、u は刺激、θ は閾値。w=6、u=0、θ=3 なら x=0.5 は次も0.5。0.6なら約0.646に広がる。中心での傾きは1.5。</p><p>こうした非線形な状態遷移は点火を考える手掛かり。局所の増幅だけでは大域共有を説明しきれない。</p><small>教育用の離散式。GNWT共通の定義式ではありません。${paper('W1978983866','2003 神経回路モデル')}</small><section>${intro(15)}<h2 class=i>系の中から見た違い　/　IIT 4.0</h2><p>二つのビットが互いをコピーする。今が 01 なら次は 10。遷移確率表（TPM）の各行は、今の状態を固定したときの未来の分布になる。</p>${table(['現在 ＼ 未来','00','01','10','11'],['00','01','10','11'].map((x,j)=>[x,...[0,2,1,3].map(k=>+(j==k))]))}<div class=formula>iiₑ(s,e) = p(e | do(s)) log₂ [ p(e | do(s)) / p(e) ]</div><p>この系で s=11 を設定したとき、未来 e=11 の確率は1。全入力を一様に介入した基準では1/4。したがって効果側の内在情報は 1 × log₂ 4 = 2 ibits。片方の入力を公平な乱数に置き換えると、11になる確率は1/2に下がる。</p>${det('ここから Φ までに何が必要か','未来への効果と、過去の原因に対する制約を各分布で調べる。方向を区別した分割（Partition）を比べ、規定の正規化で最小分割を選ぶ。系の統合情報 φₛ を候補系間で比較し、複合体（Complex）を特定。その内部の区別（Distinctions）と関係（Relations）を展開したものが Φ 構造。上の2 ibits はその値ではない。')}${paper('W4387700987','IIT 4.0 原典')}　${paper('W1969469858','旧版 3.0 は別定義')}</section>${go('lab','回路を切ってみる')}`}
function nextReading(){return title('What Would Change Your Mind?','次に、何を見たら考えが変わる？','以下は編集部による追試の提案です。提唱者の事前合意は研究計画で確認できます。') +intro(17)+D.round.map((r,j)=>`<section>${tag(r.title+'　/　あなたの予想　'+(r.choices.split('／')[picks[j]]||'未選択')+'　'+updates[j])}<h3>${r.next}</h3>${['課題をそろえても後部だけに細部が残るなら、あらゆる内容が前頭部で読めるという仮説は狭める必要がある。','更新が必要な場合だけ点火するなら、刺激の消失とワークスペース更新を分けて考える。','陽性対照で感度を確保しても後部の持続同期が出なければ、統合をその同期で測る根拠を再検討する。'][j]}</section>`).join('')+`<p>経験を形づくることと、経験を使えること。二つの理論が違う段階を説明する可能性も残る。両者をつなぐなら、どちらか一方では出せない予測が欲しい。</p><h3>編集企画　/　事前登録の3問とは別の比較</h3><p>Core Question　→　<a href='#tape'>経験とアクセス</a>　｜　Levels of Consciousness　→　<a href='#lab' onclick='labID=4'>PCI Explorer</a>　｜　Falsifiability　→　<a href='#history'>反証可能性をめぐる論争史</a></p>${refs()}<div class=row>${go('arena','別の問いを探す')}${go('rounds','予想を見直す','')}</div>`}
function library(){return title('Library & Methods','数字と予測の出どころ')+`<h2>COGITATE Consortium et al.</h2><p>Adversarial testing of global neuronal workspace and integrated information theories of consciousness. Nature, 2025-04-30.</p>${refs()}<p>${link('https://osf.io/92tbg/','事前登録')}　${link('https://cogitate-consortium.github.io/cogitate-data/02_overview/','公開データ')}　${paper('W4415008435','GNW側の応答')}</p><div class=note>検証したのは、はっきり見える刺激について両陣営が合意した神経活動の予測です。意識そのものの同定や理論全体の勝敗には踏み込みません。</div><h2>実験データの範囲</h2>${table(['区分','このサイトでの扱い'],[['A　原著の定量値','図説明・本文の記述値27件を抜粋、翻訳・再構成'],['B　解析済み配列','未取得'],['C　公開生データの再解析','未実施'],['D　模式図','独自作図。波形や脳座標の再現ではありません']])}<p>原著の報告に沿った整理です。登録時点の版と変更履歴、補足資料全体の照合、第三者による二重抽出は未完了です。全候補の本文精査、独立検証の網羅、提唱者の全条件への見解の確認もできていません。</p><section><h2>Research Presence ≠ Empirical Evidence ≠ Truth</h2><p>書誌データ取得　/　${link('https://openalex.org','OpenAlex')}　1988–2026年12月29日。英語、学術誌、article / review、非撤回。8経路・延べ2,164件をID、同年同題で整理し1,094件。2026年は暫定。</p><p>題名中心の Strict 101件、原典・文脈込みの Balanced 324件、言及候補まで広げた Broad 408件。機械的な候補判定と個別確認を併用。主標本で抄録なし31、DOIなし6。所属や名寄せの欠落もある。</p><p>共通文献はRawで双方に1、Fractionalで0.5ずつ。構成比は配分後合計で割る。伸びは直近3年平均÷直前3年平均−1。2026年と分母0は欠測。引用は取得時点のDB値。受取年系列には欠落と刊行前の行があり、図では使用しない。</p><p>図は独自作成。電極数は原著図説明、他の結果表は定性的要約。波形の再解析は行っていません。</p></section>${go('history','主要原典を年順に読む')}`}
function about(){
 return title('About Theory Battle　 /　 KENICHI AOKI','学問を遊び直す。','Where Great Ideas Clash.　Fun is All You Need.')+
 '<p>顔が消えるときの脳の反応と、銀河の端を回る星の速度。分野が違っても、理論が違えば、同じ場所に目を向けても見えるはずのものが違う。ラウンドで自分の予想を選び、証拠と照らし合わせよう。</p>'+
 '<h2>Research Presence ≠ Empirical Evidence ≠ Truth</h2><p>研究活動の規模、実証的な根拠、理論の妥当性を区別します。意識研究の書誌集計以外の5分野では、論争を動かした出来事をたどります。年表の項目数は支持率を表しません。</p><p>原典とモデルの限界は各対決の資料欄へ。予想やメモはページ内でのみ扱い、外部送信しません。再読み込みで消去されます。</p>'+go('arena','対決を選ぶ')
}
function news(){
 return title('What’s New','更新情報')+tag(D.arena.date+'　/　v2.0.0')+
 `<h2>Theory Battle v2.0を公開</h2><p>意識研究に加え、宇宙物理学、生命の起源、言語学、統計学、地球科学の5件を追加。全${battles.length}件、${total('rounds')}ラウンド、${total('visualizations')}種類の可視化、${total('labs')}種類のInteractive Labを収録しました。</p>`+
 battles.filter(c=>c.id!=='TB-001').map(c=>`<p><a href="${c.route}">${c.id}　${c.ja} →</a></p>`).join('')+
 '<section>'+tag(D.arena.first+'　/　Theory Battle v1.0.0　/　TB-001')+'<h2>意識研究の対決を公開</h2><p>年代を再生し、実験を予想して、証拠を手に自分の見方を更新できるようになりました。</p>'+intro(20)+go('overview','TB-001')+'</section>'
}
function ref(k){let a=D.src[k];return link(a.url,k+' '+(a.year||''))}
function intro(n){
 let a=D.copy[n-1]
 return '<div class=reading data-c="'+a.id+'">'+tag(a.id)+'<h3>'+a.title+'</h3>'+a.paragraphs.map(x=>'<p>'+x+'</p>').join('')+'<small>'+a.sources.slice(0,6).map(ref).join(' ')+'</small></div>'
}
function supplement(p){
 if(p==='rounds'||p==='news'||p==='history')return ''
 let s=({home:[1],arena:[2],overview:[3,7],tape:[4,5],power:[6],evidence:[11],network:[13],math:[],lab:[16],next:[],library:[18],about:[19]})[p].map(intro).join('')
 if(p==='tape')s+=go('rounds','事前予測を読む')
 if(p==='power')s=tag("固定解説　/　Balanced・Fractional　2026-12-29 時点")+s+paper('W4319825978','共同研究計画')+'　'+paper('W4410019332','実験結果')+'　'+paper('W4415008435','GNW側の応答')+'　'+paper('W3035420228','IWMTの統合案')+'　'+go('rounds','実験で対決を追う')
 if(p==='evidence')s+='<h2>結果をめぐる三つの読み方</h2><p>原著は登録した位相同期で両説に難点を認めた。GNW側は消失への注意を、IIT側は電極の偏りや周波数を問い直す。いずれも事後の応答だ。</p>'+ref('N25')+'　'+ref('W4415008435')+'　'+ref('Iwiki')+'<p>編集上の判断　どの条件なら失敗と認めるかを、次のデータを見る前にもう一度決めたい。別のモデルを同じ記録に当てた結果は、独立の一票に足さない。</p>'+ref('DCM')+'　'+ref('Owen')+''
 if(p==='network')s+=D.nodes.map(n=>det(n.id+'　'+n.authors,n.body+' '+ref(n.source))).join('')
 if(p==='math')s+='<h2>式を一つずつ追う</h2>'+D.math.map((a,i)=>'<article class=reading>'+tag(['電流を足す','点火の境目','未来を作る','未来を絞る','過去を絞る','切り方を選ぶ','構造を数える'][i])+'<div class=formula>'+a.web+'</div><p>'+a.meaning+'</p><small>'+a.locator+' '+ref(a.source)+'</small></article>').join('')+go('lab','回路に戻る')
 if(p==='next')s+='<h2>次の実験ノート</h2>'+D.future.map(f=>det(f.question,'<b>現在</b>　'+f.current+'<p><b>編集提案</b>　'+f.test+'</p>')).join('')+ref('N25')+'　'+ref('DCM')
 if(p==='library')s+=det('表示の読み方とクレジット','OpenAlex（CC0）の書誌情報を抽出・分類。独自の文章・図・コードに一括利用許諾は設定していません。A は Cogitate Consortium et al. (Nature 2025) から記述値を抽出し、独自に再構成。'+link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'。B（解析済み配列）・C（生データ再解析）は未使用。D は模式図。教育用回路の数値は実測値と区別しています。登録履歴・補遺全体は未照合です。')+'<h2>原典を開く</h2>'+Object.values(D.src).map(a=>det(a.id+'　'+a.author+'　'+(a.year||''),link(a.url,a.title)+'<p>'+a.venue+' ｜ '+a.scope+'</p><small>'+a.evidence.join(' ')+'</small>')).join('')
 return '<div class=reading>'+s+'</div>'
}
