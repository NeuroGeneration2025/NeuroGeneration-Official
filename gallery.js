(()=>{
 const dialog=document.querySelector('#viewer')
 if(!dialog?.showModal)return
 const links=Array.from(document.querySelectorAll('.snap'))
 let index=0
 function show(i){
  index=(i+links.length)%links.length
  const a=links[index]
  dialog.querySelector('img').src=a.href
  const cap=document.getElementById(a.getAttribute('aria-describedby'))
  dialog.querySelector('#photo-caption').textContent=(index+1)+' / '+links.length+' · '+cap.querySelector('[lang="'+document.documentElement.lang+'"]').textContent
 }
 links.forEach((link,i)=>link.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault();show(i);dialog.showModal()
 }))
 dialog.querySelector('#prev').onclick=()=>show(index-1)
 dialog.querySelector('#next').onclick=()=>show(index+1)
 dialog.querySelector('#dismiss').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
 dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')show(index-1)
  if(e.key==='ArrowRight')show(index+1)
 })
})()
