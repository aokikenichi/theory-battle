
const galaxy=['銀河',0,['NGC2403','DDO154','NGC3198','NGC6503','NGC7814']],u=['円盤 Υ',.5,.2,1,.05],acc=['a₀　10⁻¹⁰ m/s²',1.2,.3,3,.1],prior=[['事前 a',1,1,30,1],['事前 b',1,1,30,1]],sample=[['試行 n',10,1,100,1],['表 x',8,0,100,1]]
const configs={
'TB-002':[[galaxy,u,['ハロー H　km/s',125,0,300,5],['核半径 c　kpc',3,.5,25,.5]],[galaxy,u,acc,['補間関数',0,['単純形','標準形']]],[['log₁₀ 質量 / 太陽質量',10,7,12,.1],acc]],
'TB-007':[[['コピー倍率 b',1.5,1,2,.1],['誤写率 e',.05,0,.5,.01],['記号数 L',8,1,20,1]],['A → B','B → A','素材 → A','素材 → B'].map(k=>[k,1,['なし','あり']]),[['入場 p',.8,0,1,.05],['流出 q',.25,0,1,.05]]],
'TB-011':[[['音節列',0,['混在','規則的','短い例']],['しきい値',.65,0,1,.05]],[['学習例',0,['単純文のみ','判別例を追加']],['テスト',0,['関係節あり','単純文','別の関係節']]], [['事前 π',.5,.01,.99,.01],['単純例',10,0,1000,10],['判別例 k',1,0,8,1]]],
'TB-019':[[...sample,['仮の θ',.5,0,1,.01],...prior],[['試行 n',10,1,60,1],['真値 θ',.5,0,1,.01],...prior],[...sample,...prior],[...sample,...prior,['名目水準',.05,.01,.1,.01],['対立側の真値',.8,.51,1,.01]]],
'TB-023':[[['開示年',0,0,9,1]],[['仮想のずれ　千年',0,-40,50,5]],[['短期 A',4,0,8,.5],['持続 B',1,0,5,.5],['短期 τ 年',2,.5,8,.5]]]}
function controls(){
 let c=configs[D.id][i],v=S.controls[i]??=c.map(a=>a[1])
 return '<div class=ctrls>'+c.map(([k,w,min,max,step],j)=>`<label class=control>${k}${Array.isArray(min)?`<select onchange="change(${j},this.value)">${min.map((s,m)=>`<option value="${m}" ${v[j]===m?'selected':''}>${s}</option>`).join('')}</select>`:`<b id="val${j}"></b><input id="ctl${j}" type=range min="${min}" max="${max}" step="${step}" value="${v[j]}" oninput="change(${j},this.value)">`}</label>`).join('')+'</div>'
}
function change(j,value){S.controls[i][j]=+value;refresh()}
function reset(){delete S.controls[i];if(D.id==='TB-023'&&!i)S.judges=[];redraw()}
function lab(){
 let l=D.labs[i]
 return heading('Interactive Lab',l.question,l.goal)+tabs(D.labs,'lab')+`<div class=board>${panel(tag(l.id)+'<h3>'+l.title+'</h3>'+controls()+'<div class=row><button onclick="reset()">初期値</button>'+(D.id==='TB-002'&&!i?'<button class=solid onclick="fit()">格子探索で合わせる</button>':'')+'</div>')}<div class="panel lab">${tag(D.types[i])}<div id=out aria-live=polite></div></div></div><details open><summary>数理・手順・検算と限界</summary>${foundation(l)}</details>`+(i+1<D.labs.length?btn('lab','次の実験 →',i+1,'solid'):btn('future','判断を記録 →',0,'solid'))
}
function refresh(){
 let v=S.controls[i]
 if(D.id==='TB-019'&&i!==1){$('ctl1').max=v[0];v[1]=Math.min(v[0],v[1]);$('ctl1').value=v[1]}
 v.forEach((w,j)=>{if($('val'+j))$('val'+j).textContent=D.id==='TB-023'&&!i?D.events[w].year:w})
 $('out').innerHTML=({'TB-002':space,'TB-007':origin,'TB-011':speech,'TB-019':prob,'TB-023':earth})[D.id](...v)
}
function fit(){let [n,u]=S.controls[i],best=gridfit(D.data[galaxy[2][n]].rows,u);S.controls[i]=[n,u,...best.slice(1)];redraw()}
function space(n,u,h,c){
 if(i===2){
 let v=flat(10**n,u)
 return stats([['漸近速度 km/s',f(v,1)],['質量16倍なら',f(2*v,1)]])+plot('横　log₁₀(M/M☉)　 /　縦　km/s',[['深い MOND',seq(61).map(k=>[6+k/10,flat(10**(6+k/10),u)])],['選択',[ [n,v] ],'dot']])+call('質量が増えると速度はその4乗根で増える。一定速度で回る外縁から、質量の手掛かりが得られる。')}
 let name=galaxy[2][n],data=D.data[name],a=orbit(data.rows,u,i?125:h,i?3:c,i?h:1.2,i?c:0),last=a.at(-1),pairs=k=>a.map(t=>[t.r,t[k]]),obs=a.map(t=>[t.r,t.v,t.e])
 let l=`<h3>${name}　<small>${a.length} 点・${data.ref}</small></h3>`
 if(i){
 let log=Math.log10,xs=seq(81).map(j=>-3+j*.0625)
 return l+stats([['最外点 g / gN',f(last.nu)],['MOND χ²/N',f(cost(a,'mond'))]])+plot('横　log₁₀ gN　 /　縦　log₁₀ g',[['一致線',xs.map(x=>[x,x]),'dash'],['補間',xs.map(x=>{let r=h/10**x;return [x,x+log(c?Math.sqrt(.5+Math.sqrt(.25+r*r)):.5+Math.sqrt(.25+r))]})],['観測',a.map(r=>[log(r.N),log(r.acc)]),'dot']],'両軸とも 10⁻¹⁰ m/s² を単位にした対数。左ほど低加速度。',false)+plot('半径 kpc → 速度 km/s',[['観測',obs,'dot'],['MOND',pairs('mond')]])+call('小さな加速度では補正が大きくなる。a₀ を上げると、同じバリオンでも外側の予測が上がる。')}
 return l+stats(['bar','halo','mond'].map((k,j)=>[['バリオン','＋ハロー','MOND'][j]+' χ²/N',f(cost(a,k),1)]))+plot('半径 kpc → 回転速度 km/s',[['バリオン',pairs('bar'),'dash'],['＋ハロー',pairs('halo')],['MOND',pairs('mond')],['観測 ± 誤差',obs,'dot']],'MOND は単純形、a₀=1.2×10⁻¹⁰ m/s²。点は観測。')+plot('半径 kpc → 観測 − モデル km/s',['bar','halo','mond'].map((k,j)=>[['バリオン','＋ハロー','MOND'][j],a.map(t=>[t.r,t.v-t[k]]),j?'':'dash']))+plot('半径 kpc → バリオン各成分の寄与 km/s',[['ガス（符号付き）',data.rows.map(r=>[r[0],r[3]])],['円盤',data.rows.map(r=>[r[0],r[4]*Math.sqrt(u)])],['バルジ',data.rows.map(r=>[r[0],r[5]*Math.sqrt(.7)])]],'負のガス寄与は外向きの力を示す符号。')+call('最外点ではハローの予測が観測より '+f(Math.abs(last.halo-last.v),1)+' km/s '+(last.halo>last.v?'高い。':'低いか一致。')+' 格子探索は H と c のみ。自由度の異なるモデルの優劣をこの値だけでは決められない。')+`<details><summary>数値表と出典</summary>${note('左から半径 kpc、以降 km/s。成分は表の基準値。')}<div class=scroll><table><tr>${['r','観測','誤差','ガス','円盤','バルジ','＋H','MOND'].map(x=>'<th>'+x+'</th>').join('')}</tr>${data.rows.map((r,j)=>'<tr>'+[...r,a[j].halo,a[j].mond].map(x=>'<td>'+f(x)+'</td>').join('')+'</tr>').join('')}</table></div>${refs(['TB-002-S03','TB-002-S10'])}</details>`
}
function dots(n){return svg(seq(100).map(k=>`<circle cx="${30+30*(k%20)}" cy="${18+28*Math.floor(k/20)}" r="9" fill="${k<n?'#007365':'#d6dee3'}"/>`).join(''),'100個の模式図',155)}
function origin(a,b,c,d){
 if(!i){let v=copies(a,b,c),m=v[1]/100;return stats([['1世代の倍率',f(m,3)],['8世代後の期待枚数',f(v[8])]])+plot('横　世代　 /　縦　元の柄の期待枚数',[['完全な写し',v.map((y,x)=>[x,y])],['初期値',[[0,100],[8,100]],'dash']])+heat(b,c)+call(m>1?'元の柄が増えていく。誤写率を上げて、倍率が1を下回る点を探そう。':m===1?'期待枚数は一定。':'総数が増えても、同じ柄の枚数は減り得る。')}
 if(i===1){let ok=loop(a,b,c,d);return '<h3>'+(ok?'輪と供給がそろった':'まだ閉じない')+'</h3>'+flow([['素材 A',c?'供給':'× 欠ける','A'],['素材 B',d?'供給':'× 欠ける','B'],['A',a?'助ける':'× 切断','B'],['B',b?'助ける':'× 切断','A']])+stats([['有効な支援',a+b+' / 2'],['供給先',c+d+' / 2']])+call(ok?'両者がすでにあるときは支え合える。最初の一枚がどう来たかは未説明。':!a||!b?'助け合いの矢印が途切れた。':'輪だけでは外部からの素材が足りない。')}
 let n=kept(a,b);return stats([['残る点の期待数',f(n,1)],['入らない点',f(100*(1-a),1)],['入って出る点',f(100*a*b,1)]])+dots(Math.round(n))+note('緑が残る点。図のみ整数に丸めています。')+call('入口を閉じたままでは、出口をいくら絞っても中身は増えない。')
}
function speech(a,b,c){
 if(!i){let s=['mi ku pa to se na mi ku pa ri lo ga mi ku pa to se na ri lo ga','mi ku pa to se na mi ku pa to se na mi ku pa to se na','a b a c'][a],v=transitions(s)
 return '<div class=ink>'+v.map(([x,y,p])=>x+(p<b?' <mark>│</mark> ':' ')).join('')+s.split(' ').at(-1)+'</div>'+stats([['切れ目',v.filter(t=>t[2]<b).length]])+plot('横　何番目の音の後か　 /　縦　遷移確率',[['隣接頻度',v.map((t,j)=>[j+1,t[2]]),'bar'],['しきい値',[[1,b],[v.length,b]],'dash']])+call('同じ順番を繰り返すと、語をまたいでも確率が1になり得る。低い遷移だけでは切れ目を見逃す。')}
 if(i===1){let [s,j,k]=[['the cat that is sleeping can swim',3,5],['the bird can sing',2,2],['the child who can dance is laughing',3,5]][b]
 return note('訓練　The bird can sing. → Can the bird sing?')+(a?note('追加　The dog that is running can jump. → Can the dog that is running jump?'):'')+'<div class=ink>'+s+'.</div>'+syntax(s,j,k)+flow([['左端',a?'訓練で脱落':'候補',move(s,j)],['主節','候補',move(s,k)]])+stats([['残る規則',2-a],['テストでの出力',j===k?'一致':'分岐']])+call(a?'判別例は左端規則と矛盾する。':'単純文での成功だけでは規則を選べない。')}
 return stats([['単純例 '+b+' 件の後',pct(a)],['判別例 '+c+' 件の後',pct(bias(a,c))]])+plot('横　判別例の数　 /　縦　主節規則への重み',[['更新',seq(9).map(k=>[k,bias(a,k)])],['現在',[[c,bias(a,c)]],'dot']])+call('二つの仮説が同じ予測をする単純例では、何度見てもオッズが変わらない。')
}


const curve=fun=>seq(201).map(k=>[k/200,fun(k/200)])
function prob(...args){
 let [n,x,a,b,alpha,p]=args
 if(!i){
 let [n,x,t,a,b]=args,A=a+x,B=b+n-x
 return stats([['最尤値',f(x/n,3)],['事後平均',f(A/(A+B),3)],['P(θ > 0.5 ∣ x)',pct(1-cdf(A,B,.5))]])+plot('横　表の回数　 /　縦　確率',[['仮の θ = '+t,seq(n+1).map(k=>[k,mass(n,k,t)]),'bar'],['観測 x',[[x,mass(n,x,t)]],'dot']])+plot('横　θ　 /　縦　相対尤度',[['尤度',curve(w=>mass(n,x,w)/mass(n,x,x/n))],['最大',[[x/n,1]],'dot']])+plot('横　θ　 /　縦　確率密度',[['事前',curve(w=>pdf(a,b,w))],['事後',curve(w=>pdf(A,B,w))]])+intervalStrip(n,x,a,b)+call('仮の θ を変えて動くのは最初の図だけ。観測を固定した尤度と事後分布はそのまま。次の一投の表の予測確率は '+pct(A/(A+B))+'。')
 }
 if(i===1){
 let {total,items}=coverage(n,x,a,b),Y=n>24?7:14,h=90+Y*n
 let s=seq(6).map(j=>txt(95+j*100,24,f(j/5,1))).join('')+line(95+500*x,32,95+500*x,h-22,'#222',2)
 items.forEach((pair,k)=>{let y=50+k*Y
 if(k%Math.ceil(n/12)===0)s+=txt(65,y+4,k,'end')
 pair.forEach(([l,r],j)=>{let hit=x>=l&&x<=r
 s+=`<g opacity="${hit?1:.24}"><title>x=${k}　${f(l,4)}–${f(r,4)}</title>${line(95+500*l,y+j*Y*.4,95+500*r,y+j*Y*.4,colors[j],Y*.28)}</g>`})})
 return stats([['Wilson 被覆率',pct(total[0])],['等裾信用区間の被覆率',pct(total[1])]])+'<h3>全ての表の回数で、区間を作る</h3>'+note('縦は表の回数、横は θ。青が Wilson、朱が等裾。黒線が固定した真値。真値を外す区間は淡色。')+svg(s,'全標本における95%区間',h)+plot('横　表の回数　 /　縦　反復したときの確率',[['標本の重み',seq(n+1).map(k=>[k,mass(n,k,x)]),'bar']])+call('線の本数を数えるだけでは不十分。真値を含む行の確率を足す。等裾区間に含まれる事後確率はどの行も95%。')
 }
 if(i===2){
 let post=k=>(a+x*k)/(a+b+n*k)
 return stats([['事前平均',f(post(0),3)],['事後平均',f(post(1),3)],['10倍の標本',f(post(10),3)]])+plot('横　θ　 /　縦　密度',[['事前',curve(t=>pdf(a,b,t))],['事後',curve(t=>pdf(a+x,b+n-x,t))]])+plot('横　同じ比率での標本数　 /　縦　推定値',[['事後平均',seq(20).map(k=>[(k+1)*n,post(k+1)])],['標本比率',[[n,x/n],[20*n,x/n]],'dash']], '',false)+call('事後平均のうち事前平均にかかる重みは '+pct((a+b)/(a+b+n))+'。情報が増えると固定した事前の影響が小さくなる。')
 }
 let t=test(n,x,a,b,alpha,p)
 return stats([['片側 p 値',t.pv<.001?t.pv.toExponential(2):f(t.pv,5)],['BF₁₀',t.bf>1000||t.bf<.001?t.bf.toExponential(2):f(t.bf,3)],['棄却域',t.k>n?'なし':t.k+' 回以上']])+plot('横　表の回数　 /　縦　確率',[['公平',seq(n+1).map(k=>[k,mass(n,k,.5)]),'bar'],['θ='+p,seq(n+1).map(k=>[k,mass(n,k,p)]),'dot']])+stats([['第一種過誤',pct(t.size)],['検出力',pct(t.power)],['第二種過誤',pct(1-t.power)]])+call((x>=t.k?'上側検定は棄却。':'上側検定は棄却せず。')+' BF は '+(Math.abs(t.bf-1)<1e-9?'両モデルの周辺尤度が同じ。':t.bf>1?'連続対立側に傾く。':'公平側に傾く。')+' p 値は帰無仮説の事後確率ではない。')
}
function judge(k){let j=S.controls[0][0];S.judges[j]=k;S.judges.length=j+1;S.controls[0][0]=Math.min(9,j+1);redraw()}
function earth(a,b,c){
 if(!i){
 let e=D.events[a],shown=past(D.events,e.year)
 return `<h3>${e.year}　${e.name}</h3><p>${e.change}</p>${refs(e.sources)}<div class=track>${D.events.map((r,j)=>`<span style="height:9px;flex:1;background:${j<=a?'#b53813':'#dfe5ed'}"></span>`).join('')}</div>いま最も重く見るのは？　${a<9?'選ぶと次の資料が開きます。':'最後の判断を残します。'}<div class=tabs>${['衝突','火山','複合','保留'].map((t,k)=>`<button class="${S.judges[a]===t?'on':''}" onclick="judge('${t}')">${t}</button>`).join('')}</div>${a===9&&S.judges[a]?call(D.consensus):''}${a===0?bars([['イタリア',30],['デンマーク',160],['NZ',20]],'倍')+note('イリジウムの背景比'):a===2?map():''}${shown.map((r,k)=>`<div class=line><b>${r.year}　${S.judges[k]||'未記録'}</b>　${r.change}</div>`).reverse().join('')}`
 }
 if(i===1){let [d,w]=age();return stats([['実測差 千年',f(d,1)],['合成幅 千年',f(w,2)],['仮想差 千年',f(d+a,1)]])+agePlot(a)+call('衝突の時期を仮に '+a+' 千年ずらすと、差の合成幅にゼロが'+(Math.abs(d+a)<=w?'入る。':'入らない。')+' 実測差は年代の分解能より小さい。')+note('図は原著の相対比較を簡略化。300千年のずれは描画範囲の外。')+refs(['TB-023-S03','TB-023-S09'])}
 return stats([0,5,30].map(t=>[t+'年後',f(sum(sky(t,a,b,c)))]))+plot('横　経過年　 /　縦　効果の任意単位',['短期','長期','合成'].map((k,j)=>[k,seq(181).map(v=>{let r=sky(v/3,a,b,c);return [v/3,j===2?sum(r):r[j]]}),j===2?'':'dash']))+call('短く強い遮蔽と長く残る温暖化は、比べる時点で見え方が変わる。火山にも短期の遮蔽効果があり、二つの線を二つの原因と一対一に対応させることはできない。')
}

