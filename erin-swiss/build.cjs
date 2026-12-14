// Dependency-free static renderer. Every route retains its original filename.
const fs = require('node:fs')
const {pages,media,copy} = require('./content.json')
const mark = fs.readFileSync('mark.html','utf8')
const out = 'dist'
const mail = 'palaethwe119@gmail.com'
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const num = i => String(i).padStart(2,'0')
const text = k => esc(copy[k].trim())
const url = k => k + '.html'
const arrow = '<span class="arrow" aria-hidden="true">↗</span>'
const row = k => pages[k].rows
const title = k => row(k)[0].text
const categories = {
 'graphic-design':['type-specimen','pearl','university-tshirt','mind-over-matter','coder-school','logo-motion','opening-and-closing-credit'],
 photography:['au-camp','product','let-me-let-you-go'],
 'children-illustration':['editorial-publication-illustration','illustration-on-packaging','color-usage-illustartion'],
 multimedia:['you-are-on-your-own-kid','blue-day-and-cute-charm','rebirth-of-phoenix','ziggy-stardust-spectra','notan-expansion-balance','drawing-and-painting']
}
const groupNames = {'graphic-design':'Graphic design',photography:'Photography','children-illustration':'Illustration',multimedia:'Multi media'}
const projects = Object.values(categories).flat()
const covers = [113,6,69,92,1,93,38,116,11,39,67,48,94,115,132,9,108,24,89]
const category = k => Object.keys(categories).find(c=>categories[c].includes(k))
const navItems = {index:'Home',design:'Design',multimedia:'Multi media',lookbook:'Look book','about-me':'About me','contact-me':'Contact me'}
function nav(current,keys=Object.keys(navItems)){
 return keys.map(k=>'<a href="'+url(k)+'" '+(k===current?'aria-current="page"':'')+'>'+navItems[k]+'</a>').join('')
}
function image(i,alt,early=false){
 const [src,w,h] = media[i]
 return '<img src="art/'+src+'" width="'+w+'" height="'+h+'" alt="'+esc(alt)+'" draggable="false" '+(early?'fetchpriority="high"':'loading="lazy" decoding="async"')+'>'
}
function header(k){
 return `<a class="skip" href="#main">Skip to content</a>
 <header class="grid"><a href="index.html" class="logo" aria-label="Erin home">${mark}</a>
 <a class="identity" href="about-me.html">Palae Thwe<br>Bangkok, TH</a>
 <nav aria-label="Main">${nav(k,['design','multimedia','lookbook'])}</nav>
 <a class="toggle" href="${k==='menu'?'index':'menu'}.html">${k==='menu'?'Close ×':'Menu <span>+</span>'}</a></header>`
}
function footer(k){
 return `<footer><div class="grid"><a class="foot-title" href="contact-me.html">Contact me ${arrow}</a>
 <nav aria-label="Footer">${nav(k)}<a href="graphic-design.html">Graphic design</a></nav>
 <div class="details"><a href="tel:+66972365713">+66 972365713</a>
 <a href="mailto:${mail}">PALAETHWE@119GMAIL.COM</a></div></div>
 <div class="strip">${[113,118,129,84].map((i,j)=>{let k=projects[[0,3,13,7][j]];return '<a href="'+url(k)+'">'+image(i,title(k))+'</a>'}).join('')}</div>
 <div class="line"><span>Erin / Palae Thwe</span><a href="#top">Back to top ↑</a></div></footer>`
}
function card(k){
 const i=projects.indexOf(k)
 return `<a class="card reveal" href="${url(k)}"><div>${image(covers[i],title(k))}</div>
 <h3><small>${num(i+1)}</small><span>${esc(title(k))}</span>${arrow}</h3></a>`
}
function collection(ks){return '<div class="grid collection">'+ks.map(card).join('')+'</div>'}
function heading(label,name){return '<div class="section"><span>'+label+'</span><h2>'+name+'</h2></div>'}
function home(){
 const slides = [103,113,9,115,84,29,118,139,141,24,68,108,10,129]
 return `<section class="hero grid">
 <div class="intro"><p class="kicker">${text('4:35')}</p><h1>Er<i>i</i>n<span>,</span></h1>
 <h2>${text('4:43')}<br>${text('4:44')}</h2>
 <div class="choices"><a href="design.html">${text('6:63')} ${arrow}</a><a href="multimedia.html">${text('6:101')} ${arrow}</a></div></div>
 <div class="feature"><div class="poster" aria-label="Portfolio slideshow">
 ${slides.map((i,j)=>'<div class="slide" '+(j?'hidden':'')+'>'+image(i,['Erin in Bangkok','Type specimen','Rebirth of Phoenix','Collage and vinyl','AU Camp','Portrait detail','Mind over Matter','Editorial work','Colour studies','Nōtan','Drawing','Concept shoes','Printmaking','Collage'][j],!j)+'</div>').join('')}
 </div><div class="controls"><span aria-live="polite"><b>01</b> / ${slides.length}</span><div><button data-step="-1" aria-label="Previous image">←</button><button data-step="1" aria-label="Next image">→</button></div></div></div></section>
 ${heading('01 — 19','Selected work')}
 <nav class="filters" aria-label="Filter work"><button aria-pressed="true" data-filter="all">All (19)</button>${Object.entries(groupNames).map(([k,v])=>'<button aria-pressed="false" data-filter="'+k+'">'+v+'</button>').join('')}</nav>
 <div class="grid collection filtered">${[0,13,15,10,3,8,16,2,5,11,14,1,4,17,6,7,12,9,18].map(i=>card(projects[i]).replace('class="card','data-group="'+category(projects[i])+'" class="card')).join('')}</div>`
}
function menu(){
 return `<section class="menu grid"><nav aria-label="All pages">${nav('menu')}</nav><aside>${image(113,'Type specimen',true)}<blockquote>${esc(row('menu')[0].text)}</blockquote><p>Vincent Van Gogh</p><div class="line"><a href="index.html" aria-label="Home">←</a><a href="about-me.html" aria-label="About me">→</a></div></aside></section>`
}
const mast = (name,sub) => '<div class="mast"><p class="kicker">'+sub+'</p><h1>'+esc(name)+'</h1></div>'
function about(){
 return mast('Creating magic',text('71:99'))+`<div class="grid bio"><div>${image(110,'Erin at an exhibition',true)}</div>
 <p>${text('71:102')}</p></div><div class="grid duo">${image(103,'Erin in Bangkok')}${image(118,'Mind over matter')}</div>`
}
function contact(){
 return `<section class="contact grid"><div><h2>Let’s talk</h2><p>${text('61:64')}</p><strong>${text('104:121')}</strong><p>${text('101:120').replace('email :','email : <a href="mailto:'+mail+'">'+text('58:62')+'</a>').replace('+66 972365713','<a href="tel:+66972365713">+66 972365713</a>')}</p></div>
 <form><label>First name<input autocomplete="given-name" name="first" required></label><label>Email<input type="email" autocomplete="email" name="email" required></label><label>Type your message here<textarea rows="4" name="message" required></textarea></label>
 <button type="submit">Submit ${arrow}</button><small>Opens your email app</small></form></section>`
}
function design(){
 return mast(copy['30:2']+copy['30:4'],text('20:11'))+`<div class="pitch grid"><p>${text('92:99')}</p><p>${text('221:78')}</p><a href="contact-me.html">${text('30:6')} ${arrow}</a></div>
 ${heading('01 — 03',text('221:80'))}
 ${['graphic-design','photography','children-illustration'].map((k,i)=>'<a class="category reveal grid" href="'+url(k)+'"><b>'+num(i+1)+'</b><h2>'+groupNames[k]+'</h2>'+image([12,36,78][i],groupNames[k],i===0)+arrow+'</a>').join('')}`
}
function catalog(k){
 const ks=categories[k]
 if(k==='multimedia')return mast(text('71:32'),text('71:31'))+`<div class="pitch grid"><p>${text('221:87')}</p><p>${text('221:88')}</p><a href="contact-me.html">${text('71:34')} ${arrow}</a></div>
 <div class="jump"><strong>${text('221:89')}</strong><a href="#mixed">Mixed media projects ↓</a><a href="#drawing">Drawing and painting ↓</a></div>
 <section id="mixed">${heading('14 — 18','Mixed media projects')}${collection(ks.slice(0,5))}</section>
 <section id="drawing">${heading('19','Drawing and painting')}${collection(ks.slice(5))}</section>`
 if(k==='graphic-design')return mast(groupNames[k],'Check out my works')+'<nav class="jump"><a href="#graphic">Graphic design ↓</a><a href="#motion">Motion graphic ↓</a></nav><section id="graphic">'+collection(ks.slice(0,5))+'</section><section id="motion">'+heading('06 — 07','Motion graphic')+collection(ks.slice(5))+'</section>'
 return mast(groupNames[k],row(k).find(r=>r.text?.includes('PALAE THWE')).text)+collection(ks)
}
function artwork(value,name){
 const i=value.image??value
 if(!value.crop)return image(i,name)
 const [w,h,x,y,ratio]=value.crop
 return '<span class="crop" style="aspect-ratio:'+ratio+';--w:'+100/w+'%;--h:'+100/h+'%;--x:'+(-x*100/w)+'%;--y:'+(-y*100/h)+'%">'+image(i,name)+'</span>'
}
function gallery(images,name){
 return '<div class="gallery grid">'+images.map((i,j)=>`<button class="zoom reveal" data-photo aria-label="Enlarge ${esc(name)} ${j+1}">${artwork(i,name+' / '+num(j+1))}<span aria-hidden="true">+</span></button>`).join('')+'</div>'
}
function project(k){
 const i=projects.indexOf(k),next=projects[(i+1)%projects.length],c=category(k)
 const rows=row(k).slice(1)
 const tags=rows.filter(r=>r.y<900&&r.text&&!/objective/i.test(r.text))
 let article='',batch=[]
 function flush(){
  if(!batch.length)return
  article+=gallery(batch,title(k))
  batch=[]
 }
 for(const r of rows){
  if(tags.includes(r))continue
  if(r.image!==undefined){batch.push(r);continue}
  flush()
  const t=r.text
  if(/^https:\/\//.test(t))article+='<a class="external" href="'+esc(t)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+' '+arrow+'</a>'
  else if(t.length>130||/^objective/i.test(t))article+='<div class="prose grid"><p>'+esc(t)+'</p></div>'
  else article+='<p class="caption">'+esc(t)+'</p>'
 }
 flush()
 const extra = {pearl:[2,133],product:[15,144],'mind-over-matter':[83],'logo-motion':[30,79],'opening-and-closing-credit':[14,135],'let-me-let-you-go':[49],'color-usage-illustartion':[19],'ziggy-stardust-spectra':[105]}
 if(extra[k])article+=gallery(extra[k],title(k))
 return `<article class="case variant${i%3}"><div class="line"><a href="${url(c)}">← ${groupNames[c]}</a><span>${num(i+1)} / 19</span></div>
 <h1>${esc(title(k))}</h1><div class="tags">${tags.map(r=>'<span>'+esc(r.text)+'</span>').join('')}</div>
 ${article}</article><a href="${url(next)}" class="next"><small>Next project / ${num((i+1)%19+1)}</small><h2>${esc(title(next))} ${arrow}</h2></a>`
}
const special={index:home,menu,design,'contact-me':contact,'about-me':about,lookbook:()=>mast('Look book',text('221:117'))+gallery([117,51,7,61,54,13,43,110],'Memories lane in CCD')+contact()}
function render(k){
 const body=special[k]?special[k]():categories[k]?catalog(k):project(k)
 const heading=k==='index'?'Erin — Palae Thwe':pages[k].name+' — Erin'
 return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(heading)}</title><meta name="description" content="Palae Thwe — Bangkok based Burmese Graphic Designer. Branding, illustration, photography and multi media.">
<link rel="stylesheet" href="style.css"><script src="site.js" defer></script></head>
<body id="top" class="page-${k}">${header(k)}<main id="main">${body}</main>${footer(k)}
<dialog aria-label="Artwork viewer"><button aria-label="Close" data-close>×</button><button aria-label="Previous artwork" data-prev>←</button><img alt=""><button aria-label="Next artwork" data-next>→</button><output></output></dialog>
</body></html>`
}
fs.mkdirSync(out,{recursive:true})
for(const [file] of media)if(!fs.existsSync('art/'+file))throw Error('Missing art/'+file+' — see README for artwork setup')
fs.cpSync('art',out+'/art',{recursive:true})
for(const f of ['site.js','style.css'])fs.copyFileSync(f,out+'/'+f)
for(const k of Object.keys(pages))fs.writeFileSync(out+'/'+url(k),render(k))
console.log(Object.keys(pages).length+' pages, '+projects.length+' projects, '+media.length+' images')

