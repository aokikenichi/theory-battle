const progress=[0,0,0],priorPicks=[[],[],[]],lengths=[1.5,1.5,1.5]
let method='',feat='',band='',spot='',roi='',revealed=false
const ev=id=>D.evidence.find(e=>e.id==id),A=i=>D.q[i-1],val=i=>+A(i).value
function selectRound(i,redraw=true){ri=ints(i,2);st=progress[ri];duration=lengths[ri];method=feat=band=roi='';if(redraw)render()}
function advance(j){if(j<0||j>6||j>3&&picks[ri]==null)return;st=progress[ri]=j;render()}
function predict(j){if(j!=null)ints(j,D.round[ri].choices.split('／').length-1)
 if(picks[ri]!=null&&picks[ri]!==j)priorPicks[ri].push(picks[ri])
 picks[ri]=j;updates[ri]=''
 if(j==null){advance(3);return}
 if(st===3&&document.querySelectorAll('.choice').length){
  document.querySelectorAll('.choice').forEach((b,i)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',String(i===j))})
  document.querySelector('button[onclick="advance(4)"]').disabled=false
 }else advance(3)}
function keepPosition(){
 const top=window.scrollY,action=document.activeElement?.getAttribute('onclick')
 render()
 if(action)document.querySelector('button[onclick="'+action+'"]')?.focus({preventScroll:true})
 window.scrollTo(0,top)
}
function lengthSelect(){return '<div class=row>'+[.5,1,1.5].map(v=>btn(v+' 秒','lengths[ri]=duration='+v+';keepPosition()',v===duration,ri===2&&v===.5)).join('')+'</div><small>D　提示時間は模式図だけを変更します。'+(ri===2?'同期解析は1秒と1.5秒。':'')+'</small>'}
function brain(connect=false){
 return svg(460,174,`<path fill="#edf1f4" stroke="#7b91a3" stroke-width="2" d="M75 135C28 124 17 75 68 47Q127 -9 229 21Q293 7 355 50C440 94 414 156 358 145Q309 169 227 140L185 152Q148 164 136 132Z"/>
 <path fill="#cce1fa" d="M75 132Q11 91 72 50L131 24L162 115L130 127Z"/><path fill="#f8d5c5" d="M275 30Q390 50 403 107L376 143L284 144L240 116Z"/>
 <g stroke="#7a8b99" fill="none"><path d="M145 20Q200 60 176 97T228 140M254 19Q215 43 239 88T228 140M306 31Q247 80 277 92T293 144M101 133Q129 85 214 110"/></g>
 <path d="M94 83Q170 26 285 115" stroke="#1056b6" stroke-width="3" stroke-dasharray="6 4" fill="none" opacity="${connect?1:0}"/>
 <path d="M285 115Q360 132 375 84" fill="none" stroke="#b53813" stroke-width="3" opacity="${connect?1:0}"/>
 <g font-size="16" font-weight="bold" text-anchor="middle"><text x="92" y="85" fill="#103f83">PFC</text><text x="329" y="74" fill="#902509">${connect?'V1/V2':'後部皮質'}</text>${connect?'<text x="283" y="137">高次視覚野</text>':''}</g>`,'前頭前野と後部領域の模式図。左が前方')+'<small>D　左が前方。領域・経路を説明する模式図で、脳座標や記録位置は表しません。</small>'
}
function rounds(){
 let r=D.round[ri],choice=r.choices.split('／'),es=D.evidence.filter(e=>e.round===r.id)
 const pred=`<div class="two dueltext">${T.map((t,j)=>`<div><h3 class=${t.toLowerCase()}>${names[j]}</h3>${r[t]}</div>`).join('')}</div>`
 let body=()=>{switch(st){
 case 0:return (ri===1?timeline():brain(ri===2))+intro(ri+8)+det('この対決のルール',intro(7))+'<p>同じ実験を三つの角度から見ます。結果は自分の予想を選んだ後に開けます。</p>'
 case 1:return pred+'<div class=note>合意した判定条件　'+r.criterion+'</div>'+(ri===1?timeline(true)+lengthSelect()+'<p>青は開始・消失後300〜500 msの窓、朱は提示中の持続を表します。</p>':brain(ri===2))+doi(P,'実験計画')
 case 2:return `<p>${r.experiment}</p><div class=note>${r.detail}</div>${timeline(ri===1)}${lengthSelect()}<p>顔・物体・文字・疑似文字を提示。標的の種類を変えて、課題に関連する条件と無関連の条件を作ります。</p>${quant('R00')}<small>fMRI は血流に関連する信号、MEG は磁場、iEEG は頭蓋内の電気活動。解析対象は条件ごとに異なります。</small>`
 case 3:return `<h3>${r.prompt}</h3>${choice.map((v,j)=>btn('ABCD'[j]+'　'+v,'predict('+j+')',picks[ri]===j).replace('class="','class="choice ')).join('')}<small>このタブだけで保持。再読み込みで消去されます。</small>${det('予測を確認',pred)}`
 case 4:return `<div class="reveal"><p>${r.prompt}</p><div class="two verdict"><div>${tag('あなたの予想')}<h3>${choice[picks[ri]]}</h3></div><div>${tag('原著の結果')}<h3>${answer(r)}</h3></div></div><h3>${r.result}</h3><p>${r.readout}</p><small>${['Fig.2 の時系列の有意差はクラスタ単位。含まれる各時点の有意性は保証されません。','Fig.3 の320は課題無関連の試行数です。BF₀₁ は対立モデルに比べた帰無モデルの支持の強さを示します。','Fig.4a,b の検定は両側クラスタ置換 p &lt; 0.05。結合の検出から因果の向きは決まりません。'][ri]}</small>${pred}${ri===1?maintenance():`<div id=matrix>${resultMatrix()}</div>`}${quant(r.id)}${btn('予想をやり直す','predict(null)')}${priorPicks[ri].length?det('選び直す前の予想',priorPicks[ri].map(j=>choice[j]).join(' → ')):''}</div>`
 case 5:return `<p>原著の読み方、提唱者の応答、編集判定を区別して読もう。同じ実験の複数条件です。</p>${boardLink(r.id)}${es.map(card).join('')}`
 case 6:return `<h3>${r.next}</h3><p>次の実験は編集提案。選んだ予想について、あなたの見方は？</p>${['強まった','揺らいだ','保留'].map(x=>btn(x,"updates[ri]='"+x+"';render()",updates[ri]===x)).join('')}<p>メモ　${updates[ri]||'未選択'}</p>${labGo(3,'理由を記録する',es[0].id)}${go('next','次の実験を考える','')}${btn('もう一度予想する','predict(null)')}`
 }}
 return tag('V10　/　L01 Prediction Challenge　•　Nature 2025')+`<div class="row wide"><h1>The Rounds</h1><div>${switches(D.round.map((x,j)=>'0'+(j+1)+' '+x.title),ri,'selectRound')}</div></div><div class=stage><div class=dots>${stages.map((x,j)=>'<b class="'+(j<=st?'used':'')+'"></b>').join('')}</div><div class=panel>${tag(r.id+'　/　'+(st+1)+' of 7　　'+stages[st])}<h2>${r.question}</h2>${body()}<section class="row wide">${btn('← 戻る','advance('+(st-1)+')',false,!st)}${st<6?btn((st==3?'結果を開く':stages[st+1])+' →','advance('+(st+1)+')',true,st===3&&picks[ri]==null):btn(ri==2?'最初の問いへ':'次のラウンド →','selectRound('+((ri+1)%3)+')',true)}</section></div><small>実験を再構成した独自の設問です。別ページの証拠・論争史と外部論文には結果が含まれます。${refs()}</small></div>`
}
function quant(r){return det('A　原著の数値と母数　/　'+(r=='R00'?'研究全体 256 人':r),table(['ID・図','測定 / 領域','対象規模','値','条件'],D.q.filter(a=>a.round===r).map(a=>[a.id+' '+a.panel,a.method+' '+a.roi,a.sample+a.sampleUnit,a.measure+' '+(a.id==='A13'?'約 '+a.value+' ms':a.value+' '+a.unit),[a.feature,a.condition,a.time,a.frequency,a.statistic].filter(Boolean).map(esc).join(' ・ ')]))+'<small>記述値。誤差未収録。人数・電極数・時刻を合算できません。Cogitate Consortium et al. 2025　CC BY 4.0　原著から数値を抜粋・再構成。</small> '+ref('N25'))}
function maintenance(){
 return `${tag('V11 • D　予測時程')}${timeline(true)}${lengthSelect()}<p>青は開始・消失後300〜500 ms。朱は提示中。下の集計は3提示長を含みます。</p>${tag('A　Fig.3　iEEG 31患者')}<h3>前頭前野 ${A(8).sample} 本のうち、刺激応答は ${val(8)} 本</h3>
 ${bars([9,10].map(i=>[A(i).measure+'　'+val(i)+' 本',val(i)]),val(8))}<small>棒の右端は応答電極 ${val(8)} 本。開始時の選択性の内訳です。</small>
 <div class="two dueltext"><div><b>所定の終了応答窓</b><div class=big>${val(11)} 本</div>消失後300〜500 ms。PFCで BF₀₁ &gt; 3。</div><div><b>探索的に時間を緩めると</b><div class=big>${val(12)} 本</div>開始・消失から約 ${val(13)} ms。予測より早い。</div></div>
 <h3>後部皮質 ${A(14).sample} 本のうち、持続応答は ${val(15)} 本</h3><p>非選択 ${val(16)} 本と選択的 ${val(17)} 本。選択的な電極のうち顔への持続は ${val(18)} 本。53本の顔選択電極のうち8本という別の分母でも読めます。顔の向きは別の問いです。</p>${card(ev('E06'))}${card(ev('E27'))}${boardLink('R02')}`}
const distinct=l=>[...new Set(l.filter(Boolean))]
function resultMatrix(){
 let loc=ri===0,allE=D.evidence.filter(e=>e.round===D.round[ri].id&&e.id!=='E16'||loc&&e.feature==='Identity'&&e.round==='R02')
 let family=e=>loc?e.feature:['PPC','DFC','gPPI'].find(x=>e.condition.includes(x))
 let hits=allE.filter(e=>(!method||e.method===method)&&(!feat||family(e)===feat)&&(!roi||e.roi===roi)&&(!band||e.condition.includes(band)))
 const menu=(k,title,arr,v)=>choose(title,['',...distinct(arr)],v,k+"=this.value;replaceAt('matrix',resultMatrix())",t=>t||'すべて')
 return `${tag(loc?'Fig.2　/　ROI × 刺激特徴':'V12　/　Fig.4　結合の種類')}${brain(!loc)}<p>${loc?'関連・無関連課題をまたぐ復号と、R02で調べた個体の表象類似性（Identity）を区別します。各行で課題の方向を確認できます。':'事前の位相同期 PPC と、探索的な振幅の連動 DFC、血流の統計的結合 gPPI を分けます。誘発応答の除去で低周波の差が消える点にも注意。'}</p>
 <div class=row>${menu('method','測定',allE.map(e=>e.method),method)}${menu('feat',loc?'特徴':'解析',allE.map(family),feat)}${menu('roi','領域',allE.map(e=>e.roi),roi)}${loc?'':menu('band','条件',['顔','物体'],band)}${btn('全条件',"method=feat=roi=band='';replaceAt('matrix',resultMatrix())")}</div>
 ${hits.length?table(['領域',...distinct(hits.map(family))],distinct(hits.map(e=>e.roi)).map(t=>[t,...distinct(hits.map(family)).map(k=>hits.filter(e=>e.roi===t&&family(e)===k).map(e=>eLink(e)).join(' ')||'—')])):'一致する抽出行がありません。全条件に戻せます。'}<small>記号は予測に対する編集判定。— は未抽出または該当なし。非検出とは区別します。</small>
 ${hits.map(e=>`<p class=rule><b>${e.id}　${e.method}・${e.roi}　${e.condition}</b><br>${e.observation}　${esc(e.frequency||'')}<br><small>${e.limitation}</small></p>`).join('')}
 ${loc?`<p>A　Fig.2a　iEEG ${A(4).sample}患者。記録範囲は前頭前野 ${val(4)} 本、後部 ${val(5)} 本。復号精度を表す値ではありません。</p>`:`<h3>A　記録先の偏り</h3><p>ED5a　V1/V2 ${val(20)} 本、PFC ${val(21)} 本。被覆率の分母は未収録。</p><h3>A　高次視覚野の刺激選択側</h3>${table(['相手領域','刺激','対象患者','電極数'],[22,23,24,25].map(A).map(a=>[a.roi,a.feature,a.sample,a.value]))}<small>Fig.4a　課題無関連。条件間の患者の重複に注意。記録先の本数とは定義が異なります。</small>`}
 ${boardLink(D.round[ri].id)}`
}
function boardLink(r){return `<a class=btn href="#evidence" onclick="spot='';filters={round:'${r}'}">${r} の証拠を見る →</a>`}
function eLink(e){return `<a class="heat ${e.status}" href="#evidence" onclick="showE('${e.id}')" title="${e.method} ${e.feature} ${labels[e.status]}">${labels[e.status][0]} ${e.id} ${e.method}</a>`}
function showE(id){spot=id;if(page==='evidence')openCard();else filters={}}
function openCard(){let d=$('item'+spot);if(d){d.open=true;d.scrollIntoView();d.querySelector('summary').focus({preventScroll:true})}}
function card(e){
 const r=D.round.find(x=>x.id===e.round),q=e.quantitative.map(id=>D.q.find(v=>v.id===id))
 let fig=e.locator.match(/Fig\.\s*(\d+)/),url=e.source==='N25'&&fig?'https://www.nature.com/articles/s41586-025-08888-1#Fig'+(Number(fig[1])+(/^Extended Data/.test(e.locator)?4:0)):e.sourceURL
 return `<details id="item${e.id}"><summary>${badge(e)}　${e.id}　${e.id==='E16'?'対象外注記':e.theory==='G'?'GNWT':'IIT'} / ${e.feature} ・ ${e.method} ・ ${e.roi||'領域未収録'}</summary>
 <small>${e.study}　${e.dataset||'Dataset ID 未確認'}　${e.independence}</small><p>${e.claim}　${D.claims[e.claim]||''}</p>
 <b>${e.version||'版未指定'}　${e.prediction||'外部研究・論証'}</b><p>${D.predictions[e.prediction]?.text||e.kind||'予測群の対象外'}</p>
 <p>${e.criterion||''}</p><b>条件　${e.condition}</b><p>${[e.task===e.condition?null:e.task,e.timeWindow,e.frequency,e.duration].filter(Boolean).map(esc).join(' ・ ')}</p>
 <h3>${e.id==='E16'?'範囲の注記':r?'観測':'研究・論証の要点'}　${e.observation}</h3>
 ${q.map(a=>`<p>${a.id}　${a.measure} ${a.id==='A13'?'約 '+a.value+' ms':a.value+' '+a.unit}（${a.sample}${a.sampleUnit}・${a.panel}）</p>`).join('')}
 <p>原著側の解釈　${e.authors||'個別の記述未収録'}</p><p>提唱者側　${e.proponent?e.proponent+' '+ref(e.proponentSource):'この条件への見解は未収録'}</p>
 <div class=note>編集判定　${labels[e.status]}　/　識別力 ${e.discrimination}<br>${e.limitation}</div>
 <small>${e.registration||''}　${e.verification}</small><p>${link(url,e.locator)}　${ref(e.source)}</p>
 ${r?`<a class=btn href="#rounds" onclick="selectRound(${D.round.indexOf(r)},false)">${r.title} に戻る</a>`:''}${e.id==='E16'||page==='lab'?'':labGo(3,'判断を記録',e.id)}${e.id==='E48'?labGo(4,'PCI を試す'):''}</details>`
}
function evidence(){
 return title('Evidence Board　/　V05','同じデータから、違う答え。','結果を含みます。条件に対する編集判定です。同一実験の複数の読み方を合算して理論を採点することはできません。')+
 '<div class=row>'+btn('外部研究・論証だけを見る',"filters={round:\'外部\'};spot=\'\';replaceAt(\'board\',board())")+'</div>'+det('S25　COGITATE EXP1 の研究詳細',intro(7)+refs()+' '+link('https://osf.io/92tbg/','登録'))+'<div id=board>'+board()+'</div>'
}
function board(){
 let cols={theory:'理論',round:'争点',method:'測定',feature:'特徴',status:'判定',dataset:'データ'},get=(e,k)=>e[k]||(k==='round'?'外部':'未確認')
 let list=D.evidence.filter(e=>Object.keys(cols).every(k=>!filters[k]||get(e,k)===filters[k]))
 return '<div class=row>'+Object.keys(cols).map(k=>choose(cols[k],['',...distinct(D.evidence.map(e=>get(e,k)))],filters[k]||'',`filters.${k}=this.value;spot='';replaceAt('board',board())`,v=>({G:'GNWT',I:'IIT',...labels})[v]||v||'すべて')).join('')+btn('解除',"filters={};spot='';replaceAt('board',board())")+'</div>'+
 Object.keys(labels).map(status=>badge({status})).join(' ')+'<p>— 該当なし・未抽出　／　E16 は対象外の注記。未検証と未抽出は区別します。</p>'+
 table(['EXP1',...names],D.round.map(r=>[r.title,...T.map(t=>list.filter(e=>e.round===r.id&&e.theory===t).map(eLink).join(' ')||'—')]))+
 `<h3 aria-live=polite>${list.length} 件の条件・注記</h3>`+(list.length?['COG-EXP1　同一データ','外部研究・論証　独立性未監査'].map((t,j)=>{let l=list.filter(e=>!!e.round===!j);return l.length?tag(t)+l.map(card).join(''):''}).join(''):'一致する条件がありません。解除するとすべて表示されます。')
}
