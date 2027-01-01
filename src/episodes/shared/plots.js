
const stats=a=>'<div class="row stats">'+a.map(([k,v],j)=>`<div class=stat style="--tone:${colors[j%5]}"><span class=note>${k}</span><strong>${v}</strong></div>`).join('')+'</div>'
function bars(a,unit='',max=Math.max(...a.map(x=>x[1]))){return a.map(([k,v],j)=>`<div class=bars><b>${k}</b><div class=bar><div style="width:${100*v/max}%;--tone:${colors[j%5]}"></div></div>${v}${unit}</div>`).join('')}
function flow(a){return a.map(([x,y,z])=>`<div class=flow><b>${x}</b><span>${y} →</span><b>${z}</b></div>`).join('')}
const svg=(s,label,h=315)=>`<svg class=chart role=img aria-label="${label}" viewBox="0 0 640 ${h}">${s}</svg>`
const line=(a,b,c,d,color='#d4dce2',w=1)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${w}"/>`
const txt=(x,y,t,anchor='middle')=>`<text class=tick x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`
function plot(label,series,desc='',zero=true){
 let points=series.flatMap(s=>s[1]),xs=points.map(x=>x[0]),ys=points.flatMap(x=>[x[1]-(x[2]||0),x[1]+(x[2]||0)])
 let a=Math.min(...xs),b=Math.max(...xs),l=Math.min(...ys),h=Math.max(...ys)
 if(zero){l=Math.min(l,0);h=Math.max(h,0)}if(l===h)h=l+1
 let x=v=>80+526*(v-a)/(b-a||1),y=v=>260-224*(v-l)/(h-l),s='',fmt=(v,d)=>Math.abs(v)>=10000?v.toExponential(1):+f(v,d<.1?3:d<3?2:1)
 for(let j=0;j<=4;j++){let u=a+(b-a)*j/4,v=l+(h-l)*j/4;s+=line(80,y(v),606,y(v))+txt(70,y(v)+5,fmt(v,h-l),'end')+txt(x(u),290,fmt(u,b-a))}
 if(l<=0&&h>=0)s+=line(80,y(0),606,y(0),'#7b8795')
 series.forEach(([name,p,style,c],j)=>{
 let col=colors[c??j],w=Math.max(2,430/p.length)
 if(!style||style==='dash')s+=`<polyline fill="none" stroke="${col}" stroke-width="3.5" stroke-linejoin="round" stroke-dasharray="${style?'8 6':'none'}" points="${p.map(([u,v])=>x(u)+','+y(v)).join(' ')}"/>`
 else p.forEach(([u,v,e])=>{s+=`<g><title>${name}　${+f(u,4)} → ${+f(v,5)}${e?' ± '+e:''}</title>`+(style==='bar'?`<rect x="${x(u)-w/2}" y="${y(v)}" width="${w}" height="${y(0)-y(v)}" fill="${col}"/>`:(e?line(x(u),y(v-e),x(u),y(v+e),col,1.7):'')+`<circle cx="${x(u)}" cy="${y(v)}" r="4" fill="${col}" stroke="white"/>`)+'</g>'})
 })
 return `<figure><b>${label}</b><div class="row legend">${series.map(([n,p,t,c],j)=>`<span style="color:${colors[c??j]}">${t==='bar'?'▮':t==='dot'?'●':t==='dash'?'┄':'━'} ${n}</span>`).join('')}</div>${svg(s,label)}<figcaption>${desc}</figcaption></figure>`
}
function map(){
 return svg(`<rect width="640" height="320" fill="#e3eff8"/><path transform="scale(.888889)" d="${D.data.map}" fill="#92aeab"/>`+[[162,122,'Chicxulub',0],[450,126,'Deccan',1]].map(([x,y,k,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${colors[c]}" stroke="white"/>${line(x,y+6,x,193,colors[c],2)}<rect x="${x-65}" y="193" width="130" height="30" fill="#fff"/>${txt(x,214,k)}`).join(''),'現代の地図で見たユカタンとインド西部',320)+note('現在の海岸線と概略位置。古地理の復元ではありません。Natural Earth 1:110m。')+refs(['TB-023-S13'])
}
function agePlot(shift=0){
 let s='',pos=t=>330+3*t
 ;[['境界の代理',0,11],['衝突ガラス',5+shift,25],['寒冷化の中心',-30,0]].forEach(([k,t,e],j)=>{let y=50+j*58;s+=txt(5,y+5,k,'start')+line(pos(t-e),y,pos(t+e),y,colors[j],6)+`<circle cx="${pos(t)}" cy="${y}" r="7" fill="${colors[j]}"/>`})
 for(let t=-60;t<=90;t+=30)s+=txt(pos(t),211,t)
 return svg(s+line(pos(0),12,pos(0),190,'#8b7765'),'境界基準の千年',225)+note('横軸は境界からの千年。右ほど後。線は解析誤差、寒冷化は別研究でのおよその時期。')
}
function illustrate(j){
 let v=()=>{switch(D.id){
 case 'TB-002':return [
 ()=>bars([['観測',134],['バリオン',51.4]],'')+note('NGC 2403 外縁　km/s ・ SPARC と再計算'),
 ()=>flow([['星とガス','質量分布から','g bar'],['観測速度','速度² ÷ 半径','g obs']])+note('2,693点の原著集計。Lab では5銀河を別に計算。'),
 ()=>flow([['銀河','通過','両側へ'],['熱いガス','衝突・減速','中央寄り'],['レンズの山','位置を照合','銀河寄り']])+note('衝突後の模式図。実際のレンズ地図ではありません。'),
 ()=>bars([['冷たい成分',.12],['バリオン',.0224]])+note('Planck • Ωh² の推定中心値。粒子の検出数ではありません。')][j]()
 case 'TB-007':return [
 ()=>flow([['配列','折りたたみ','触媒作用'],['配列','鋳型として','情報の保存']]),
 ()=>bars([['中間体',9],['比較対象',11]])+note('原著の化合物の種類数。成立確率ではありません。'),
 ()=>flow([['外界','材料の移動','境界'],['境界','内部に保持','情報と機能']]),
 ()=>flow([['物質とエネルギー','環境が供給','反応の網'],['反応の網','材料を渡す','区画と情報'],['情報','触媒を介して','反応の網']])][j]()
 case 'TB-011':return [
 ()=>'<div class=ink>The cat <mark>[that is sleeping]</mark> can swim.<br>→ <mark>Can</mark> the cat [that is sleeping] swim?</div>',
 ()=>flow([['音の流れ','約2分','聴取'],['テスト語','反応の差','識別の指標']]),
 ()=>flow([['新奇動詞','語尾','進行形と過去形'],['新奇動詞','語順','動作主と対象']]),
 ()=>flow([['同じ訓練例','系列モデル','未知文の変換'],['同じ訓練例','木構造を利用','未知文の変換']])][j]()
 case 'TB-019':return [
 ()=>plot('横軸　表の回数　 /　縦軸　確率',[['公平',seq(11).map(k=>[k,mass(10,k,.5)]),'bar']],'上側は右端の3本を足す。'),
 ()=>bars([['一様事前',75],['強い中央寄り',60]],'%',100)+note('8/10 での事後平均'),
 ()=>bars([['名目',95],['Wilson',97.85]],'%',100)+note('真値0.5、10回の長期被覆率'),
 ()=>bars([['交換',.98],['維持',.67]])+note('設問の期待損失。低い方を選ぶ。')][j]()
 case 'TB-023':return [
 ()=>map()+bars([['イタリア',30],['デンマーク',160],['NZ',20]],'倍')+note('Ir の背景比。Alvarez らの報告値。'),
 ()=>agePlot(),()=>flow([['約3万年前','約5°C低下','一過性'],['境界より前','寒冷化終了','回復']])+note('米西部2地点の原著概要。時系列の補間なし。'),
 ()=>{let a=D.data.ages;return bars([...new Set(a.map(r=>r.early_interval))].map(k=>[k,a.filter(r=>r.early_interval===k).length]))+note('PBDB の T. rex 検索先頭20行。年代ラベルは重複する時間帯を含み、個体数でも多様性の推移でもない。')+refs(['TB-023-S12'])}][j]()
 }}
 return panel(tag('資料の読み方　 /　'+D.kinds[j])+v())
}
function mini(j){return panel(tag('計算の流れ・模式図')+flow([D.diagrams[j]]))}


function heat(e,L){
 let s=''
 for(let j=0;j<=10;j++)for(let k=1;k<=20;k++){
 let a=(1-j*.05)**k,x=60+27*k,y=34+19*j
 s+=`<rect x="${x}" y="${y}" width="26" height="18" fill="rgba(16,86,182,${a})" stroke="${k===L&&j===Math.round(e*20)?'#b53813':'none'}" stroke-width="3"><title>L=${k}　e=${f(j*.05)}　${pct(a)}</title></rect>`
 if(k===1&&j%2===0)s+=txt(74,y+14,f(j*.05),'end')
 if(!j&&(k%5===0||k===1))s+=txt(x+13,22,k)
 }
 return '<b>写し間違いがない確率</b>'+svg(s,'誤写率と記号数に対する完全一致の確率',255)+note('横は記号数、縦は誤写率。濃い青ほど完全一致しやすい。赤枠は最寄りの条件。')
}
function syntax(s,j,k){
 let words=s.split(' '),pos=n=>54+525*n/(words.length-1)
 let g=line(325,34,pos(1),90,'#8097a8',2)+line(325,34,pos(k),90,'#8097a8',2)+txt(325,26,'主節')+txt(pos(1),110,'主語')+txt(pos(k),110,'述語')
 words.forEach((w,n)=>{let sub=n>1&&n<k
 g+=line(sub?pos(j):pos(n<k?1:k),sub?158:115,pos(n),201,n===k?colors[0]:n===j?colors[1]:'#8597a6',n===j||n===k?4:1.5)+txt(pos(n),224,w)})
 if(j!==k)g+=line(pos(1),114,pos(j),137,'#8097a8',2)+txt(pos(j),154,'関係節')
 return svg(g,'主節と関係節の位置',246)+note('句のまとまりの模式図。青が主節の助動詞。左端の助動詞が異なるときは朱で示す。')
}
function intervalStrip(n,x,a,b){
 const ar=intervals(n,x,a,b);let s=''
 ar.forEach(([lo,hi],j)=>{let y=35+48*j;s+=txt(12,y+5,j?'等裾':'Wilson','start')+line(100+500*lo,y,100+500*hi,y,colors[j],9)+txt(100+500*lo,y-10,f(lo,3))+txt(100+500*hi,y-10,f(hi,3))})
 for(let j=0;j<6;j++)s+=txt(100+100*j,124,f(j/5,1))
 return '<h3>この標本の95%区間</h3>'+svg(s,'Wilson 信頼区間と等裾信用区間',135)+note('青は信頼区間。朱は事後分布の両側を2.5%ずつ除いた信用区間。横軸は θ。')
}

