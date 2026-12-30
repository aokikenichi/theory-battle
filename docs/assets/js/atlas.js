let hy=0,ht='',hot=1,focusNode='',params=[6,.6,0,3]
function goHistory(y){hy=y;ht='';location.hash='history'}
function goPower(y){year=y;provisional=y===2026;metric=share=fromYear=filter=0;events=true;location.hash='power'}
function chronicle(){return title('Battle Chronicle　/　V06','二つの系譜が、同じ実験に出会う。','年を押すと研究活動に移ります。同時期の変化の原因は特定できません。書籍など、集計外の背景資料もあります。')+intro(12)+'<div id=events>'+historyList()+'</div>'}
function historyList(){
 let l=D.history.filter(h=>(!hy||h.year===hy)&&(!ht||h.type===ht))
 return `<div class=row>${choose('年',[0,...yrs],hy,"hy=+this.value;replaceAt('events',historyList())",v=>v||'全年')}${choose('種類',['',...distinct(D.history.map(h=>h.type))],ht,"ht=this.value;replaceAt('events',historyList())",v=>v||'すべて')}${btn('全期間',"hy=0;ht='';replaceAt('events',historyList())")}</div>`+
 (l.map(h=>`<article class="trail t${h.theory}"><div class=row>${btn(h.year,'goPower('+h.year+')')}${tag(h.eventId+' ／ '+h.type+' ／ '+({G:'GNWT系',I:'IIT',GI:'両理論'})[h.theory])}</div><h3>${h.title}</h3><p>${h.story}</p>${ref(h.source)}　<small>${h.publication?'オンライン '+h.date+' ｜ 巻号 '+h.publication:''}</small></article>`).join('')||'<p>該当するイベントは未収録です。</p>')
}
function network(){return title('Theory Network　/　V07','同じ「意識」を問うのか。','理論名や線を選ぶと、関係と原典を読めます。配置や距離は定量的な差を表しません。')+'<div id=concept>'+mapView()+'</div>'+paper('W4225414052','理論比較総説')+'　'+go('power','実測の引用・共著へ')}
function connect(i){focusNode=i<0?D.nodes[-i-1].id:'';if(i>=0)hot=i;replaceAt('concept',mapView())}
function mapView(){
 const pos={GWT:[66,30],GNWT:[109,145],IIT:[311,145],HOT:[54,270],RPT:[210,270],'Predictive Processing':[342,30],'Attention Schema':[368,270]},rel=D.relations[hot]
 const style={継承:['#1256ae','0'],競合:['#a13018','6 3'],区別:['#566479','2 5'],部分重複:['#12604b','10 4'],相補候補:['#663d93','10 3 2 3']}
 let shape=D.relations.map((e,i)=>{let [x,y]=pos[e.start],[u,v]=pos[e.end],[color,dash]=style[e.type],on=focusNode?[e.start,e.end].includes(focusNode):i===hot
 return `<g onclick="connect(${i})" style="cursor:pointer"><path d="M${x} ${y}L${u} ${v}" stroke="${color}" stroke-dasharray="${dash}" stroke-width="${on?6:3}"/><path stroke="transparent" stroke-width="20" d="M${x} ${y}L${u} ${v}"/><rect x="${(x+u)/2-33}" y="${(y+v)/2-12}" width="66" height="24" rx="6" fill="${on?color:'#fff'}"/><text x="${(x+u)/2}" y="${(y+v)/2+5}" font-size="13" text-anchor="middle" fill="${on?'white':color}">${e.type}</text></g>`}).join('')+
 D.nodes.map((n,i)=>{let [x,y]=pos[n.id];return `<g onclick="connect(${-i-1})" style="cursor:pointer"><rect x="${x-43}" y="${y-21}" width="86" height="42" rx="5" fill="${i===1?'#1056b6':i===2?'#b53813':'#233749'}" stroke="${focusNode===n.id?'#f0ae29':'none'}" stroke-width="4"/><text fill="white" x="${x}" y="${y+6}" font-size="18" text-anchor="middle">${['GWT','GNWT','IIT','RPT','HOT','PP','AST'][i]}</text></g>`}).join('')
 let info=n=>`<h3>${n.id}</h3><p>${n.body}</p>${ref(n.source)}`
 return `<div class="two panel"><div>${svg(425,310,shape,'7理論の概念的な関係。下のボタンから選択可能。')}</div><div>${tag('概念の比較　/　編集判断')}${focusNode?info(D.nodes.find(n=>n.id===focusNode)):`<h2>${rel.start} ${hot===0?'→':'×'} ${rel.end}</h2><h3>${rel.type}　${rel.reason}</h3>${rel.sources.map(ref).join(' ')}${D.nodes.filter(n=>[rel.start,rel.end].includes(n.id)).map(n=>det(n.id,info(n))).join('')}`}</div></div><div class=row>${D.nodes.map((n,j)=>btn(n.id,'connect('+(-j-1)+')',focusNode===n.id)).join('')}</div><div class=row>${D.relations.map((e,j)=>btn(e.start+' / '+e.end+'　'+e.type,'connect('+j+')',!focusNode&&j===hot)).join('')}</div>`
}
function wave(){
 let [w,x,u,h]=params,ys=[x];while(ys.length<=20)ys.push(sig(w,ys.at(-1),u,h))
 let graph=(label,l,diag)=>`<div><b>${label}</b>${svg(320,190,`<path d="M26 14V162H300M26 88H300" fill="none" stroke="#b7c4d4"/><g font-size="13"><text x="4" y="20">1</text><text x="5" y="163">0</text><text x="26" y="181">0</text><text x="277" y="181">${diag?'1':'20'}</text></g>${diag?'<path d="M26 162L300 14" stroke-dasharray="5 3" stroke="#ad3616"/>':''}<polyline points="${l.map((v,j)=>[26+j*274/(l.length-1),162-148*v].join(',')).join(' ')}" fill="none" stroke="#1056b6" stroke-width="3"/>`,label)}</div>`
 return `<div class=two>${graph('時刻 t → 活動 x',ys,false)}${graph('現在 x → 次の x′',seq(101).map(i=>sig(w,i/100,u,h)),true)}</div><p>1手後 ${ys[1].toFixed(3)}　20手後 ${ys[20].toFixed(3)}　最大傾き w/4 = ${dec(w/4)}。破線 x′ = x と交わる位置が固定点です。</p>${det('21時点の値',ys.map((v,i)=>i+'　'+v.toFixed(4)).join(' ／ '))}`
}
function formulaLab(){return `<div class=panel><h3>初期値を 0.49 と 0.51 で比べよう</h3><p>局所処理 → 順方向の入力 → フィードバックで再帰増幅 → 大域的点火 → 放送。この式で追えるのは増幅の段階だけです。原著の複数の神経集団や発火時刻は含みません。</p>
 ${['再帰 w','初期 x','入力 u','閾値 θ'].map((l,j)=>`<label class=row>${l}<input type=range min=${[0,0,-4,0][j]} max=${[10,1,4,8][j]} step=${j===1?.01:.1} value=${params[j]} oninput="params[${j}]=+this.value;this.nextElementSibling.textContent=this.value;$('wave').innerHTML=wave()"><output>${params[j]}</output></label>`).join('')}${btn('初期値に戻す','params=[6,.6,0,3];replaceAt("fLab",formulaLab())'.replaceAll('"',"'"))}<div id=wave>${wave()}</div>${labGo(1,'信号を追う')}</div>`}
function math(){return mathReading().replace('<section>',`<div id=fLab>${formulaLab()}</div><section>`).replace("回路を切ってみる","Lab 一覧へ")+
 '<section><h2>どこまで計算したか。</h2>'+['現在状態から一様介入で TPM を作る','過去・未来の分布を絞り、内在情報を得る','方向分割で確率の変化を見る','全分割の正規化と最小分割から系の統合情報を評価','候補系を比較して Complex を選ぶ','因果的区別と関係を展開し、Φ 構造へ'].map((v,i)=>`<div class="trail ${i<3?'tG':''}">${tag((i+1)+' ／ '+(i<3?'L03 で計算':'概念のみ'))}${v}</div>`).join('')+labGo(2,'小さな系で計算する')+'</section>'}
function next(){return nextReading()+'<section><h2>意識レベルと、見えた内容を分ける</h2><p>どんな顔が見えたかを問う実験と、刺激に対して多様な活動が広がるかを調べる研究では、測るものが異なります。</p>'+labGo(4,'PCI Explorer')+labGo(3,'判断を記録する')+go('evidence','条件別に証拠を確認','')+'</section>'}

