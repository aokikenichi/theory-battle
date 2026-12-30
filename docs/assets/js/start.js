function choose(label,items,current,action,format=v=>v,disabled=false){
 return `<label class=select>${label}<select aria-label="${label}" onchange="${action}" ${disabled?'disabled':''}>${items.map(v=>`<option value="${esc(v).replaceAll('"','&quot;')}" ${v===current?'selected':''}>${esc(format(v))}</option>`).join('')}</select></label>`
}
function replaceAt(id,html){
 let box=$(id),old=document.activeElement,sel='button,select,summary,input,textarea,a',i=[...box.querySelectorAll(sel)].indexOf(old)
 let opened=[...box.querySelectorAll('details[open]')].map(v=>v.id||v.firstChild.textContent)
 box.innerHTML=html
 box.querySelectorAll('details').forEach(v=>{if(opened.includes(v.id||v.firstChild.textContent))v.open=true})
 box.querySelectorAll('.scroll,.paperList').forEach(x=>x.tabIndex=0)
 if(i>=0){
  let nodes=[...box.querySelectorAll(sel)], match=nodes.find(n=>n.tagName===old.tagName&&(old.getAttribute('aria-label')?n.getAttribute('aria-label')===old.getAttribute('aria-label'):old.getAttribute('onclick')&&old.getAttribute('onclick')===n.getAttribute('onclick')))
  ;(match||nodes[i])?.focus({preventScroll:true})
 }
}
function afterView(){
 if(page==='evidence'&&spot)openCard()
 if(page==='rounds'){let h=document.querySelector('.stage h2');h.tabIndex=-1;h.focus({preventScroll:true})}
 document.querySelectorAll('.scroll,.paperList,.tabs,nav').forEach(x=>x.tabIndex=0)
}
render()
