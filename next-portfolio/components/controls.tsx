'use client'

import Image from 'next/image'
import {useRouter} from 'next/navigation'
import {useEffect, useRef, useState, type ReactNode, type PointerEvent} from 'react'

type Photo = {src:string; width:number; height:number; alt:string}

function useSwipe(onMove:(delta:number)=>void){
  const start=useRef<[number,number]|null>(null)
  return {
    onPointerDown(e:PointerEvent){start.current=[e.clientX,e.clientY]},
    onPointerCancel(){start.current=null},
    onPointerUp(e:PointerEvent){
      if(!start.current)return
      const [x,y]=start.current
      start.current=null
      if(Math.abs(x-e.clientX)>60&&Math.abs(y-e.clientY)<50)onMove(x>e.clientX?1:-1)
    }
  }
}

export function Slideshow({images}:{images:Photo[]}){
  const [current,setCurrent]=useState(0)
  const length=images.length
  const move=(d:number)=>setCurrent(i=>(i+d+length)%length)
  const swipe=useSwipe(move)
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        setCurrent(i=>(i+(e.key==='ArrowRight'?1:-1)+length)%length)
      }
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[length])
  const image=images[current]
  return <div className="feature">
    <div className="poster" aria-label="Portfolio slideshow" {...swipe}>
      <div className={current===0?'slide portrait':'slide'} key={current}>
        <Image {...image} alt={image.alt} draggable={false} preload={current===0}
          sizes="(max-width:760px) 92vw, 40vw"/>
      </div>
    </div>
    <div className="controls"><span aria-live="polite"><b>{String(current+1).padStart(2,'0')}</b> / {length}</span>
      <div><button onClick={()=>move(-1)} aria-label="Previous image">←</button>
        <button onClick={()=>move(1)} aria-label="Next image">→</button></div>
    </div>
  </div>
}

export function Filter({groups,children}:{groups:Record<string,string>;children:ReactNode}){
  const [active,setActive]=useState('all')
  const container=useRef<HTMLDivElement>(null)
  const router=useRouter()
  const link=useRef<string|null>(null)
  const swipe=useSwipe(()=>{if(link.current)router.push(link.current)})
  useEffect(()=>{
    let order=0
    container.current?.querySelectorAll<HTMLElement>('[data-group]').forEach(card=>{
      card.hidden=active!=='all'&&active!==card.dataset.group
      if(!card.hidden)card.dataset.position=String(order++%4)
    })
  },[active])
  return <>
    <nav className="filters" aria-label="Filter work">
      {Object.entries({all:'All (19)',...groups}).map(([key,label])=>
        <button key={key} aria-pressed={active===key} onClick={()=>setActive(key)}>{label}</button>)}
    </nav>
    <div ref={container} className="grid collection filtered" {...swipe}
      onPointerDownCapture={e=>{link.current=(e.target as Element).closest('a')?.getAttribute('href')??null}}>
      {children}
    </div>
  </>
}

export function PageEffects({slug}:{slug:string}){
  const router=useRouter()
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{if(slug==='menu'&&e.key==='Escape')router.push('/')}
    window.addEventListener('keydown',key)
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.classList.add('seen')
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('.reveal').forEach(node=>observer.observe(node))
    return ()=>{observer.disconnect();window.removeEventListener('keydown',key)}
  },[slug,router])
  return null
}

export function GalleryViewer({children}:{children:ReactNode}){
  const root=useRef<HTMLDivElement>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const [current,setCurrent]=useState(0)
  const [photos,setPhotos]=useState<{src:string;alt:string}[]>([])
  const move=(d:number)=>setCurrent(i=>(i+d+photos.length)%photos.length)
  const swipe=useSwipe(move)
  return <div ref={root} onClick={e=>{
    const target=(e.target as Element).closest('[data-photo]')
    if(!target||!root.current)return
    const items=Array.from(root.current.querySelectorAll('[data-photo]'))
    setPhotos(items.map(item=>({src:item.getAttribute('data-photo')!,alt:item.querySelector('img')!.alt})))
    setCurrent(items.indexOf(target))
    dialog.current?.showModal()
  }}>
    {children}
    <dialog ref={dialog} aria-label="Artwork viewer" {...swipe}
      onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}
      onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>
      <button data-close aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
      <button data-prev aria-label="Previous artwork" onClick={()=>move(-1)}>←</button>
      {photos[current]&&<Image src={photos[current].src} alt={photos[current].alt} width={2000} height={2000} unoptimized/>}
      <button data-next aria-label="Next artwork" onClick={()=>move(1)}>→</button>
      <output>{current+1} / {photos.length}</output>
    </dialog>
  </div>
}

export function Inquiry({address}:{address:string}){
  return <form onSubmit={e=>{
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const body=String(data.get('message'))+'\n\n'+data.get('first')+'\n'+data.get('email')
    location.href='mailto:'+address+'?subject='+encodeURIComponent('Portfolio enquiry from '+data.get('first'))+'&body='+encodeURIComponent(body)
  }}>
    <label>First name<input autoComplete="given-name" name="first" required/></label>
    <label>Email<input type="email" autoComplete="email" name="email" required/></label>
    <label>Type your message here<textarea rows={4} name="message" required/></label>
    <button type="submit">Submit <span className="arrow" aria-hidden="true">↗</span></button>
    <small>Opens your email app</small>
  </form>
}