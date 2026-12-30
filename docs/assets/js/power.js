function controls(){return `<div class="row wide"><div>${tab(specs,spec,'spec')}</div><small>${['正式語を題名に限定','文脈・指定原典も採用','単発の言及候補まで拡張'][spec]}　/　OpenAlex 英語誌</small></div><div class=row>${tab(['年別','累積','伸び率','刊行群の引用','著者数','機関数','共通文献'],metric,'metric')}</div><div class=row>${tab(['実数','構成比'],metric<2?share:-1,'share',metric>=2)}${tab(['Fractional','Raw'],metric<=2?raw:-1,'raw',metric>2)}${btn('研究イベント','events=!events;refresh()',events)}</div>`}
function centerPlot(){let c=$('chartscroll');if(c)c.scrollLeft=(68+23*(year-1988))/970*c.scrollWidth-c.clientWidth/2}
function plot(){
let L=all.filter(rel),prop=metric<2&&share
let data=years().map(y=>{let l=L.filter(w=>W[w].y==y),r=series(y,spec,raw),a=T.map((t,j)=>{let z=group(l,t);if(metric==2)return r[j].mom==null?null:r[j].mom*100
return metric===0?r[j].annual:metric===1?r[j].cum:metric===3?sum(z,w=>W[w].c):ids(z,metric===4?'a':'i').size})
if(metric==6)return [l.filter(w=>rel(w)=='GI').length]
return prop?a.map(v=>a[0]+a[1]?100*v/(a[0]+a[1]):null):a})
let values=data.flat().filter(x=>x!=null),hi=prop?100:Math.max(1,...values),lo=Math.min(0,...values),x=j=>68+23*j,y=v=>248-204*(v-lo)/(hi-lo),s=''
for(let i=0;i<=4;i++){let v=lo+(hi-lo)*i/4;s+=`<path d="M68 ${y(v)}H942" stroke="#d8dfe4"/><text x="61" text-anchor="end" y="${y(v)+5}">${fmt(v)}</text>`}
s+=`<path d="M68 ${y(0)}H942" stroke="#a0acb5"/><rect opacity="${+provisional}" x="931" width="22" y="33" height="219" fill="#f5d89266"/><path stroke="#192936" d="M${x(year-1988)} 31V255"/>`
if(events)[2001,2004,2014,2023,2025].forEach((v,i)=>s+=`<path stroke="#8997a5" stroke-dasharray="2 5" d="M${x(v-1988)} 26V247"/><text text-anchor="end" x="${x(v-1988)}" y="${i==4?35:16}">${['GNWT','IIT','3.0','計画 / 4.0','Nature'][i]}</text>`)
let legend=data[year-1988].map((v,k)=>{let col=metric==6?'#54457b':k?'#b53813':'#1056b6',path='',prev=false
data.forEach((a,j)=>{let u=a[k];if(u!=null){path+=(prev?'L':'M')+x(j)+' '+y(u);let r=year==j+1988?6:2.6;s+=k?`<path d="M${x(j)} ${y(u)-r}l${r} ${r} -${r} ${r} -${r} -${r}Z" fill="${col}"/>`:`<circle cx="${x(j)}" cy="${y(u)}" r="${r}" fill="${col}"/>`}prev=u!=null})
s+=`<path d="${path}" stroke="${col}" stroke-width="2.8" stroke-dasharray="${k?'7 4':'none'}" fill="none"/>`
return `<b style="color:${col}">${metric==6?'共通':k?'◆ IIT':'● GNWT'}　<span style="font-size:26px">${fmt(v)}${v!=null&&(prop||metric==2)?'%':''}</span></b>`}).join('')
years().forEach((v,j)=>s+=`${j%4==0||v==2026?'<text text-anchor="middle" y="273" x="'+x(j)+'">'+v+'</text>':''}<rect data-y="${v}" x="${x(j)-11}" y="0" width="23" height="275" fill="transparent" onclick="toYear(${v})"><title>${v}年　${['年別件数','累積件数','3年比','刊行群の被引用数','著者ID','機関ID','共通文献'][metric]}　${metric===6?'共通':'GNWT / IIT'}　${data[j].map(z=>fmt(z)+(z!=null&&(prop||metric===2)?'%':'')).join(' / ')}</title></rect>`)
return score(data)+`<div class=panel><div class="row wide"><span class=big>${year}${year==2026?'*':''}</span>${legend}</div><div class=scroll id=chartscroll><div class=chart>${svg(970,285,s,'1988年から選択範囲の推移。年スライダーで数値を確認')}</div></div><small>${[prop?'刊行年別 %':'刊行年別 件',prop?'選択年まで %':'選択年まで 件','直近3年平均の前3年比。前期ゼロ・暫定年は —','その年に刊行された文献の取得時点の累積被引用数。受取年別ではない','年内の著者ID数','年内の機関ID数','両理論に関連する固有文献数'][metric]}　${metric<=2?(raw?'共通は各1':'共通は各0.5'):'共通文献は各側に含む'}${prop?' ／ 分母は両系列の合計。0なら —':''}　${provisional?"* 2026 暫定":"2025年まで"}　｜　年を押すと選択。狭い画面では横スクロール</small>${events?D.history.filter(e=>e.year==year).map(e=>'<div>◇ '+(e.title+" "+ref(e.source))+'</div>').join(''):''}</div>`}
function net(L){
if(kind==2){
if(spec!=1)return '引用網は Balanced 限定です。検索仕様を Balanced に戻すと表示されます。'
let e=D.edges.filter(([a,b])=>W[a].y<=year&&W[b].y<=year),f=(t,u)=>e.filter(([a,b])=>rel(a)==t&&(!u||rel(b)==u)).length
return directions(f)+citeSelector(e)+`<p>標本内の引用 ${e.length} 本。矢印は引用元から引用先へ。分母は各単独群が標本内に向けた引用全体。</p>${table(['単独間','横断 / 全体','割合'],T.map((t,j)=>[names[j]+' → '+names[1-j],f(t,T[1-j])+' / '+f(t),f(t)?fmt(100*f(t,T[1-j])/f(t))+'%':'—']))}`}
let k=kind?'i':'a',l=L.filter(w=>!omit||rel(w)!='GI'),[a,b]=T.map(t=>ids(group(l,t),k)),both=[...a].filter(v=>b.has(v)).length,edges=new Map()
l.forEach(w=>{let z=[...new Set(W[w][k])].sort();z.forEach((u,j)=>z.slice(j+1).forEach(v=>{let key=u+' '+v;edges.set(key,(edges.get(key)||0)+1)}))})
let top=[...edges].sort((a,b)=>b[1]-a[1]).slice(0,6),nodes=[...new Set(top.flatMap(([s])=>s.split(' ')))],pt=u=>[75+(nodes.indexOf(u)%4)*145,32+Math.floor(nodes.indexOf(u)/4)*72]
return `<p><b class=g>GNWT ${a.size}</b>　∩　<b class=i>IIT ${b.size}</b>　共通 ${both} / ${a.size+b.size-both} ID。研究対象の重なりであり、信奉者数には換算できません。</p>${top.length?svg(600,Math.ceil(nodes.length/4)*72,top.map(([s,n])=>{let [a,b]=s.split(' '),[x,y]=pt(a),[u,v]=pt(b);return `<path d="M${x} ${y} Q${(x+u)/2} ${(y+v)/2-45} ${u} ${v}" fill="none" stroke="#90a4b2" stroke-width="${1+3*n/top[0][1]}"><title>${n} 報</title></path>`}).join('')+nodes.map(u=>{let [x,y]=pt(u);return `<circle cx="${x}" cy="${y}" r="8" fill="#294158"/><text text-anchor="middle" x="${x}" y="${y+24}" font-size="13">${esc((kind?D.names[u]:D.names[u].split(' ').pop()).slice(0,17))}</text>`}).join('')):''}${det('共同掲載数 上位6組まで（線が太いほど多い・同数は入力順）',top.map(([s,n])=>det(s.split(' ').map(u=>esc(D.names[u])).join(' × ')+'　'+n+'報',paperList(l.filter(w=>s.split(' ').every(u=>W[w][k].includes(u)))))).join('')||'該当なし')}`}

let provisional=false,fromYear=0,citeDir=0,citePick='',distKey=0,story=0
const years=()=>yrs.slice(0,provisional?39:38),limit=()=>provisional?2026:2025
function vSet(k,j){
 if(k=='spec'){spec=j;if(spec!=1&&kind==2)kind=0}
 if(k==='metric'){metric=j;fromYear=0;if(metric>2)raw=0}
 if(k=='raw')raw=j
 if(k=='share')share=j
 if(k=='filter')filter=j
 if(k=='kind')kind=j
 refresh()
}
function toYear(y){if(!Number.isInteger(+y))return;year=Math.max(1988,Math.min(+y,limit()));if(fromYear>year)fromYear=year;refresh()}
function play(){if(timer){clearInterval(timer);timer=null}else{if(year>=limit())toYear(1988);timer=setInterval(()=>{toYear(year+1);if(year>=limit())play()},720)}
 $('play').textContent=timer?'Ⅱ 一時停止':'▷ 再生'}
function power(){return title('Power Balance　/　OpenAlex • <span style="white-space:nowrap">'+D.stamp+'</span>','研究の流れを巻き戻す。','研究活動の構成比には批判や比較も含みます。科学的な支持率は示しません。<br><small lang=en>Research Presence ≠ Empirical Evidence ≠ Truth</small>')+`<div id=controls>${controls()}</div><div class="row dock"><strong id=clock aria-live=polite>${year}${year==2026?"*":""}</strong><button id=play onclick="play()">▷ 再生</button><input type=range id=yr min=1988 max=${limit()} value=${year} aria-label="集計年" oninput="if(timer)play();toYear(this.value)"><label><input type=checkbox id=prov ${provisional?'checked':''} onchange="if(timer)play();provisional=this.checked;toYear(provisional?2026:2025)">2026 暫定</label></div><div class="row ticks">${[1988,2001,2004,2014,2023,2025].map(y=>btn(y,'toYear('+y+')')).join('')}${btn('論文へ',"$('papers').scrollIntoView()")}${btn('引用・共著',"$('community').scrollIntoView()")}</div><div id=plot>${plot()}</div><div id=more>${more()}</div>`}
function refresh(){
 if(page!='power')return
 $('clock').textContent=year+(year===2026?'*':'')
 $('yr').max=limit();$('yr').value=year;$('prov').checked=provisional
 replaceAt('controls',controls());replaceAt('plot',plot());replaceAt('more',more());centerPlot()
}
const pct=x=>x==null?'—':fmt(100*x)+'%',delta=x=>x==null?'—':(x>0?'+':'')+pct(x)
function score(data){
 const r=series(year,spec,raw),v=r.map(z=>metric===1?z.cum:z.annual),n=v[0]+v[1]
 return `<div class="night score">${tag('V02 / V03　 •　'+specs[spec]+'　'+(raw?'Raw':'Fractional')+'　/　'+(metric===1?'累積':'年別')+'件数')}<div class="row wide"><b class=g>● GNWT　${fmt(v[0])}</b><span>${metric===1?'累積':'単年'}共通 ${metric===1?all.filter(w=>rel(w)==='GI'&&W[w].y<=year).length:r[0].both} 報</span><b class=i>${fmt(v[1])}　IIT ◆</b></div><div class=balance>${n?`<i style="width:${100*v[0]/n}%"></i><i style="flex:1"></i>`:''}</div><div class="row wide"><strong>${n?pct(v[0]/n):'—'}</strong>共通文献を${raw?'各1':'各0.5'}で配分<strong>${n?pct(v[1]/n):'—'}</strong></div></div>`+det('年別データ表と計算条件',table(['年','GNWT','IIT','共通報','GNWT 累積','IIT 累積','3年比 G / I','選択中の指標'],years().map(y=>{let [g,i]=series(y,spec,raw);return [y,g.annual,i.annual,g.both,g.cum,i.cum,delta(g.mom)+' / '+delta(i.mom),data[y-1988].map(fmt).join(' / ')]}))+'伸び率は直近3年対前3年。前期0・期間不足・暫定年は —。'+go('library','出典と定義',''))
}
function directions(f){
 const pairs=T.map((t,j)=>[f(t,T[1-j]),f(t)])
 return svg(480,142,pairs.map(([n,d],j)=>{
 let y=40+j*66,c=j?'#b53813':'#1056b6'
 return `<g fill="${c}" font-size="16" text-anchor="middle"><text x="48" y="${y+6}">${names[j]}</text><text x="432" y="${y+6}">${names[1-j]}</text><text x="240" y="${y-12}">${n} / ${d}　${d?pct(n/d):'—'}</text><path stroke="#cdd7e2" stroke-width="8" d="M94 ${y}H377"/><path stroke="${c}" stroke-width="8" d="M94 ${y}h${d?283*n/d:0}"/><path d="M377 ${y-8}l14 8 -14 8Z"/></g>`
 }).join(''),'単独群間の引用割合。矢印の向きは引用元から先、正確な値は表に表示')
}
function citeSelector(e){
 let l=e.filter(([a,b])=>!citeDir||rel(a)==T[citeDir-1]&&rel(b)==T[2-citeDir]),ids=[...new Set(l.flat())].sort((a,b)=>W[b].c-W[a].c)
 let id=ids.includes(citePick)?citePick:ids[0]
 return `<div class=row>${switches(['全方向','GNWT → IIT','IIT → GNWT'],citeDir,'setDir')}</div>`+(id?`${choose('起点とする文献',ids,id,"citePick=this.value;refresh()",v=>W[v].y+' '+W[v].title)}<p>${paper(id)}</p>${[0,1].map(j=>{let near=l.filter(pair=>pair[j]==id).map(pair=>pair[1-j]);return det((j?'← この論文を引用':'→ この論文が引用')+'　'+near.length+' 報',paperList(near))}).join('')}`:'この年代・方向に標本内引用はありません。')
}
function setDir(j){citeDir=j;citePick='';refresh()}
function paperList(l){return '<div class=paperList>'+ (l.map(w=>`<div class=rule><small>${W[w].y}　${({G:'GNWT',I:'IIT',GI:'共通'})[rel(w)]||''}　引用 ${W[w].c}　FWCI ${W[w].f??'—'}</small><br>${paper(w)}</div>`).join('')||'該当する文献はありません。')+'</div>'}
function more(){
 let L=all.filter(w=>rel(w)&&W[w].y<=year),start=fromYear||[year,1988,Math.max(year-5,1988)][metric]||year
 let l=L.filter(w=>W[w].y>=start&&(metric==6?rel(w)=='GI':[true,...T.map(t=>rel(w).includes(t)),rel(w)=='GI'][filter])).sort((a,b)=>W[b].y-W[a].y||W[b].c-W[a].c)
 return `<div class="row wide">${btn('論争史でこの年を見る','goHistory(year)')}${btn('条件を初期化','resetPower()')}</div>
 <div id=stories>${stories()}</div><section id=papers><h2>${start}–${year}　関連文献　${l.length} 件</h2>
 <div class=row>${choose('開始年',[0,...years().filter(y=>y<=year)],fromYear,'fromYear=+this.value;refresh()',y=>y||'指標に合わせる')}${tab(['全件','GNWT','IIT','共通のみ'],metric==6?3:filter,'filter',metric==6)}</div>${paperList(l)}</section>
 <section id=community>${tag('V04 / V08　'+specs[spec]+'　•　'+year+' 年までの累積')}<h2>研究者はどこで交わる？</h2><div class=row>${tab(['著者','機関'],kind,'kind')}${btn('引用','vSet("kind",2)'.replaceAll('"',"'"),kind===2,spec!==1)}${btn('共通文献を除く','omit=!omit;refresh()',omit,kind===2)}</div><small>引用網はBalanced限定。共掲載・引用に賛否の意味はありません。ID欠落や名寄せの誤差があります。</small>${net(L)}</section>
 <section id=distribution>${distribution(L)}</section><section id=debate>${debate(L)}</section>
 <div class=row>${go('library','方法・欠測','')}${go('rounds','直接対決へ')}</div>`
}
function resetPower(){if(timer)play();year=2025;spec=1;raw=metric=kind=share=filter=fromYear=citeDir=distKey=story=0;omit=provisional=false;events=true;citePick='';refresh()}
function distribution(L){
 const data=T.map(t=>group(L,t)),c=data.map(l=>stats(l,'c')),f=data.map(l=>stats(l,'f')),a=distKey?f:c
 const max=Math.max(1,...a.map(d=>d.q[4])),scale=x=>55+395*Math.log1p(x)/Math.log1p(max)
 return tag('V13　/　'+year+'年まで • '+specs[spec])+'<h2>引用の印象を変える、少数の論文</h2>'+switches(['被引用数','FWCI'],distKey,'setDist')+
 svg(500,128,a.map((z,j)=>{if(!z.n)return '';let [l,b,m,e,h]=z.q.map(scale),y=30+j*59,col=j?'#b53813':'#1056b6';return `<g stroke="${col}" fill="${col}"><path d="M${l} ${y}H${h}M${l} ${y-6}v12M${h} ${y-6}v12"/><rect x="${b}" y="${y-12}" width="${e-b}" height="24" fill-opacity=".18"/><path d="M${m} ${y-14}v28" stroke-width="4"/><text x="0" y="${y+5}" stroke="none" font-size="14">${names[j]}</text><text x="${Math.min(432,m)}" text-anchor="middle" y="${y+30}" stroke="none">${dec(z.q[2])}</text></g>`}).join(''),'最小、四分位、中央値、最大。下表に値')+
 '<small>対数軸 log(1+x)　ひげは最小・最大。箱は中央50%、太線は中央値。両帰属を双方に含む。FWCIは分野・年等を補正。未収録を除外。</small>'+
 table(['取得時点の指標',...names],[['文献数',...c.map(z=>z.n)],['被引用数合計',...c.map(z=>fmt(z.total))],['平均',...c.map(z=>fmt(z.avg))],['上位3報の割合',...c.map(z=>pct(z.top==null?null:z.top/100))],['FWCI 収録数',...f.map(z=>z.n)],['FWCI 中央値',...f.map(z=>dec(z.q[2]))],['被引用数 中央値',...c.map(z=>dec(z.q[2]))],['選択指標の五数要約',...a.map(z=>z.q.map(dec).join(' / '))]])+
 det('選択指標の上位論文',paperList(L.filter(w=>!distKey||W[w].f!=null).sort((x,y)=>W[y][distKey?'f':'c']-W[x][distKey?'f':'c']).slice(0,10)))
}
const dec=v=>v==null?'—':+v.toFixed(2)
function setDist(j){distKey=j;refresh()}
function debate(L){
 let roles={application:'応用候補',develop:'理論の発展',comparison:'比較',test:'検証候補',attack:'批判語',protocol:'計画',response:'応答',support:'支持語',unclear:'不明'}
 return tag('V14　/　'+specs[spec]+'　'+year+'年まで　'+L.length+'報')+'<h2>何をめぐる論争か。</h2><p>各論文を主な役割一つに仮分類。棒の右端は選択範囲の全文献数。語の出現だけで著者の立場は決まりません。独立追試の総数は未確定です。</p>'+
 Object.entries(roles).map(([k,t])=>{let l=L.filter(w=>W[w].role===k);return `<div class=role><span>${t}</span><div class=meter><b style="width:${100*l.length/(L.length||1)}%"></b></div><strong>${l.length}</strong></div>`}).join('')+
 det('選定研究の条件と独立性（年までの別枠レビュー）',D.checks.filter(x=>x.year<=year).map(x=>`<p>${doi(x.doi,x.year+' '+x.team)}　${x.stage}　${x.condition}<br>${x.prediction} ／ ${x.note} ・ ${x.independent}</p>`).join('')||'選定研究なし')
}
function stories(){
 let a=[2022,2025].map(y=>encounter(y,spec)),end=limit(),m=series(2025,spec,raw)
 return tag('Guided stories　•　条件を選んで動かす')+`<div class=row>${switches(['01 規模と伸び','02 出会い','03 引用','04 共同研究','05 測り方'],story,'readStory')}</div>`+
 ['<p>2020–22年と2023–25年の比較。'+m.map((v,i)=>names[i]+' '+v.prior+' → '+v.recent+'（'+delta(v.mom)+'）').join(' ／ ')+'。年別と累積も見比べよう。</p>',
 `<p>${specs[spec]} の共通論文は2020–22年の ${a[0].label} 報から、2023–25年の ${a[1].label} 報へ。計画と結果は別の出版物でも同じ研究に属します。</p>${btn('前の3年','period(2022)')}${btn('後の3年','period(2025)')}`,
 '<p>平均から中央値、そして分野補正へ。両者の並びが入れ替わるか確認しよう。</p>',
 '<p>共同執筆した一報で両側に現れる著者もいる。共通文献を除いたらどうなる？</p>',
 table(['検索条件','累積 G / I（〜'+end+'）','伸び G / I（〜2025）'],specs.map((t,s)=>[btn(t,`vSet('spec',${s})`,spec==s),series(end,s,raw).map(z=>z.cum).join(' / '),series(2025,s,raw).map(z=>delta(z.mom)).join(' / ')]))][story]
}
function period(y){fromYear=y-2;filter=3;metric=6;toYear(y);$('papers').scrollIntoView()}
function readStory(j){resetPower();story=j;metric=[2,6,3,4,1][j];if(j==1){period(2025);$('stories').scrollIntoView();return}
 if(j===2||j===3){provisional=true;year=2026}refresh();$(['plot','papers','distribution','community','stories'][j]).scrollIntoView()}

