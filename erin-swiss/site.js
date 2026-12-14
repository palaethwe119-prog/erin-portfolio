const all = selector => [...document.querySelectorAll(selector)]
const one = selector => document.querySelector(selector)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const slides = all('.slide')
let slide = 0
function step(delta){
 if(!slides.length)return
 slides[slide].hidden=true
 slide=(slide+delta+slides.length)%slides.length
 slides[slide].hidden=false
 one('.controls b').textContent=String(slide+1).padStart(2,'0')
}
all('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)))
all('[data-filter]').forEach(b=>b.onclick=()=>{
 all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 const cards=all('[data-group]')
 let order=0
 for(const card of cards){
  card.hidden=b.dataset.filter!=='all'&&card.dataset.group!==b.dataset.filter
  if(!card.hidden)card.dataset.position=String(order++%4)
 }
})
const dialog=one('dialog'),photos=all('[data-photo]')
let current=0
function view(n){
 current=(n+photos.length)%photos.length
 const source=photos[current].querySelector('img')
 const img=dialog.querySelector('img')
 img.src=source.src
 img.alt=source.alt
 dialog.querySelector('output').textContent=(current+1)+' / '+photos.length
 if(!dialog.open)dialog.showModal()
}
photos.forEach((photo,i)=>photo.onclick=()=>view(i))
one('[data-close]').onclick=()=>dialog.close()
one('[data-prev]').onclick=()=>view(current-1)
one('[data-next]').onclick=()=>view(current+1)
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function swipe(el,fn){
 let x,y
 el.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY})
 el.addEventListener('pointercancel',()=>x=null)
 el.addEventListener('pointerup',e=>{
  if(x!=null&&Math.abs(x-e.clientX)>60&&Math.abs(e.clientY-y)<50)fn(x>e.clientX?1:-1)
  x=null
 })
}
swipe(dialog,n=>view(current+n))
if(slides.length)swipe(one('.poster'),step)
all('.card').forEach(a=>swipe(a,()=>location.assign(a.href)))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&one('.page-menu'))location.assign('index.html')
 if(!['ArrowRight','ArrowLeft'].includes(e.key))return
 const n=e.key==='ArrowRight'?1:-1
 if(dialog.open)view(current+n)
 else if(slides.length)step(n)
})
for(const form of document.forms)form.onsubmit=e=>{
 e.preventDefault()
 const d=new FormData(form)
 const body=d.get('message')+'\n\n'+d.get('first')+'\n'+d.get('email')
 location.href='mailto:palaethwe119@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+d.get('first'))+'&body='+encodeURIComponent(body)
}
if(!motion.matches&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   e.target.classList.add('seen')
   observer.unobserve(e.target)
  }
 })
 all('.reveal').forEach(x=>observer.observe(x))
}
