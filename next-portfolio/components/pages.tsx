import Link from 'next/link'
import { copy, groups, href, mail, names, pages } from '@/lib/portfolio'
import { GalleryViewer, Inquiry } from './controls'
import { Gallery } from './project'
import { Cards, MenuNav, Mast, Photo, Section, arrow } from './shared'

export function Menu(){
  return <section className="menu grid">
    <nav aria-label="All pages"><MenuNav/></nav>
    <aside><Photo id={113} alt="Type specimen" priority/>
      <blockquote>{pages.menu.rows[0].text}</blockquote><p>Vincent Van Gogh</p>
      <div className="line"><Link href="/" aria-label="Home">←</Link><Link href="/about-me" aria-label="About me">→</Link></div>
    </aside>
  </section>
}
export function About(){
  return <>
    <Mast name="Creating magic" sub={copy['71:99']}/>
    <div className="grid bio"><div><Photo id={110} alt="Erin at an exhibition" priority/></div><p>{copy['71:102']}</p></div>
    <div className="grid duo"><Photo id={103} alt="Erin in Bangkok"/><Photo id={118} alt="Mind over matter"/></div>
  </>
}
export function Contact(){
  const [first,other]=copy['101:120'].split('+66 972365713')
  const [email,phone]=first.split('email :')
  return <section className="contact grid">
    <div><h2>Let’s talk</h2><p>{copy['61:64']}</p><strong>{copy['104:121']}</strong>
      <p>{email}email : <a href={'mailto:'+mail}>{copy['58:62']}</a>{phone}<a href="tel:+66972365713">+66 972365713</a>{other}</p>
    </div>
    <Inquiry address={mail}/>
  </section>
}
export function Lookbook(){
  return <>
    <Mast name="Look book" sub={copy['221:117']}/>
    <GalleryViewer><Gallery name="Memories lane in CCD" items={pages.lookbook.rows.filter(r=>r.image!==undefined)}/></GalleryViewer>
    <Contact/>
  </>
}
export function Design(){
  return <>
    <Mast name={copy['30:2']+copy['30:4']} sub={copy['20:11']}/>
    <div className="pitch grid"><p>{copy['92:99']}</p><p>{copy['221:78']}</p><Link href="/contact-me">{copy['30:6']} {arrow}</Link></div>
    <Section label="01 — 03" name={copy['221:80']}/>
    {['graphic-design','photography','children-illustration'].map((k,i)=>
      <Link key={k} className="category reveal grid" href={href(k)}><b>0{i+1}</b><h2>{names[k]}</h2>
        <Photo id={[12,36,78][i]} alt={names[k]} priority={i===0}/>{arrow}</Link>)}
  </>
}
function Collection({items}:{items:string[]}){
  return <div className="grid collection"><Cards list={items}/></div>
}
export function Catalog({slug}:{slug:string}){
  const items=groups[slug]
  if(slug==='multimedia')return <>
    <Mast name={copy['71:32']} sub={copy['71:31']}/>
    <div className="pitch grid"><p>{copy['221:87']}</p><p>{copy['221:88']}</p><Link href="/contact-me">{copy['71:34']} {arrow}</Link></div>
    <div className="jump"><strong>{copy['221:89']}</strong><a href="#mixed">Mixed media projects ↓</a><a href="#drawing">Drawing and painting ↓</a></div>
    <section id="mixed"><Section label="14 — 18" name="Mixed media projects"/><Collection items={items.slice(0,5)}/></section>
    <section id="drawing"><Section label="19" name="Drawing and painting"/><Collection items={items.slice(5)}/></section>
  </>
  if(slug==='graphic-design')return <>
    <Mast name={names[slug]} sub="Check out my works"/>
    <nav className="jump"><a href="#graphic">Graphic design ↓</a><a href="#motion">Motion graphic ↓</a></nav>
    <section id="graphic"><Collection items={items.slice(0,5)}/></section>
    <section id="motion"><Section label="06 — 07" name="Motion graphic"/><Collection items={items.slice(5)}/></section>
  </>
  return <><Mast name={names[slug]} sub={copy['71:99']}/><Collection items={items}/></>
}