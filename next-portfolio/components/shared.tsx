import Link from 'next/link'
import Image from 'next/image'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { artwork, category, covers, href, mail, navigation, number, projects, title } from '@/lib/portfolio'
import { PageEffects } from './controls'

// This is a fixed, version-controlled vector mark exported from the original portfolio.
const mark = readFileSync(join(process.cwd(), 'lib', 'mark.html'), 'utf8')
export const arrow = <span className="arrow" aria-hidden="true">↗</span>

export function Photo({id,alt,priority=false}:{id:number;alt:string;priority?:boolean}) {
  return <Image {...artwork(id)} alt={alt} draggable={false} loading={priority?'eager':'lazy'}
    sizes="(max-width:760px) 92vw, 60vw" />
}
function Nav({current,keys=Object.keys(navigation)}:{current:string;keys?:string[]}) {
  return keys.map(k=><Link key={k} href={href(k)} aria-current={k===current?'page':undefined}>{navigation[k]}</Link>)
}
export function Shell({slug,children}:{slug:string;children:React.ReactNode}) {
  const menu = slug==='menu'
  return <>
    <PageEffects slug={slug}/>
    <a className="skip" href="#main">Skip to content</a>
    <header className="grid">
      <Link href="/" className="logo" aria-label="Erin home"><span dangerouslySetInnerHTML={{__html:mark}}/></Link>
      <Link className="identity" href="/about-me">Palae Thwe<br/>Bangkok, TH</Link>
      <nav aria-label="Main"><Nav current={slug} keys={['design','multimedia','lookbook']}/></nav>
      <Link className="toggle" href={menu?'/':'/menu'}>{menu?'Close ×':<>Menu <span>+</span></>}</Link>
    </header>
    <main id="main">{children}</main>
    <footer>
      <div className="grid">
        <Link className="foot-title" href="/contact-me">Contact me {arrow}</Link>
        <nav aria-label="Footer"><Nav current={slug}/><Link href="/graphic-design">Graphic design</Link></nav>
        <div className="details"><a href="tel:+66972365713">+66 972365713</a>
          <a href={'mailto:'+mail}>PALAETHWE@119GMAIL.COM</a></div>
      </div>
      <div className="strip">{[113,118,129,84].map((id,j)=>{
        const k=projects[[0,3,13,7][j]]
        return <Link key={id} href={href(k)}><Photo id={id} alt={title(k)}/></Link>
      })}</div>
      <div className="line"><span>Erin / Palae Thwe</span><a href="#top">Back to top ↑</a></div>
    </footer>
  </>
}
export function Cards({list}:{list:string[]}) {
  return list.map(k=>{
    const i=projects.indexOf(k)
    return <Link key={k} className="card reveal" href={href(k)} data-group={category(k)}>
      <div><Photo id={covers[i]} alt={title(k)}/></div>
      <h3><small>{number(i+1)}</small><span>{title(k)}</span>{arrow}</h3>
    </Link>
  })
}
export function Section({label,name}:{label:string;name:string}) {
  return <div className="section"><span>{label}</span><h2>{name}</h2></div>
}
export function Mast({name,sub}:{name:string;sub:string}) {
  return <div className="mast"><p className="kicker">{sub}</p><h1>{name}</h1></div>
}
export function MenuNav(){return <Nav current="menu"/>}