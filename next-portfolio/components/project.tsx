import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { artwork, category, extras, href, names, number, pages, projects, title, type Row } from '@/lib/portfolio'
import { Photo, arrow } from './shared'
import { GalleryViewer } from './controls'

export function Gallery({items,name}:{items:Row[];name:string}){
  return <div className="gallery grid">{items.map((r,j)=>{
    const id=r.image!
    const alt=name+' / '+number(j+1)
    const photo=<Photo id={id} alt={alt}/>
    let detail:CSSProperties|undefined
    if(r.crop){
      const [w,h,x,y,ratio]=r.crop
      detail={aspectRatio:ratio,'--w':100/w+'%','--h':100/h+'%','--x':-x*100/w+'%','--y':-y*100/h+'%'} as CSSProperties
    }
    return <button key={j} className="zoom reveal" data-photo={artwork(id).src} aria-label={'Enlarge '+alt}>
      {detail?<span className="crop" style={detail}>{photo}</span>:photo}
      <span aria-hidden="true">+</span>
    </button>
  })}</div>
}

function blocks(rows:Row[],name:string){
  const result:ReactNode[]=[]
  let batch:Row[]=[]
  function finish(){
    if(!batch.length)return
    result.push(<Gallery key={result.length} items={batch} name={name}/>)
    batch=[]
  }
  for(const r of rows){
    if(r.image!==undefined){batch.push(r);continue}
    finish()
    const t=r.text||''
    const key=result.length
    if(t.startsWith('https://'))result.push(<a key={key} className="external" href={t} target="_blank" rel="noopener noreferrer">{t} {arrow}</a>)
    else if(t.length>130||/^objective/i.test(t))result.push(<div key={key} className="prose grid"><p>{t}</p></div>)
    else result.push(<p key={key} className="caption">{t}</p>)
  }
  finish()
  return result
}

export function Project({slug}:{slug:string}){
  const i=projects.indexOf(slug), next=projects[(i+1)%projects.length], group=category(slug)
  const rows=pages[slug].rows.slice(1)
  const tags=rows.filter(r=>r.y<900&&r.text&&!/^objective/i.test(r.text))
  return <>
    <article className={'case variant'+i%3}>
      <div className="line"><Link href={href(group)}>← {names[group]}</Link><span>{number(i+1)} / {projects.length}</span></div>
      <h1>{title(slug)}</h1>
      <div className="tags">{tags.map((r,j)=><span key={j}>{r.text}</span>)}</div>
      <GalleryViewer>
        {blocks(rows.filter(r=>!tags.includes(r)),title(slug))}
        {extras[slug]&&<Gallery items={extras[slug].map(image=>({image,y:0}))} name={title(slug)}/>}
      </GalleryViewer>
    </article>
    <Link href={href(next)} className="next"><small>Next project / {number(projects.indexOf(next)+1)}</small>
      <h2>{title(next)} {arrow}</h2></Link>
  </>
}