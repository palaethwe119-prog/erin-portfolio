import Link from 'next/link'
import { artwork, copy, names, selected } from '@/lib/portfolio'
import { Shell, Cards, Section, arrow } from '@/components/shared'
import { Slideshow, Filter } from '@/components/controls'

const ids = [103,113,9,115,84,29,118,139,141,24,68,108,10,129]
const captions = ['Erin in Bangkok','Type specimen','Rebirth of Phoenix','Collage and vinyl','AU Camp','Portrait detail','Mind over Matter','Editorial work','Colour studies','Nōtan','Drawing','Concept shoes','Printmaking','Collage']
export default function Home(){
  return <Shell slug="index">
    <section className="hero grid">
      <div className="intro">
        <p className="kicker">{copy['4:35']}</p>
        <h1>Er<i>i</i>n<span>,</span></h1>
        <h2>{copy['4:43']}<br/>{copy['4:44']}</h2>
        <div className="choices">
          <Link href="/design">{copy['6:63']} {arrow}</Link>
          <Link href="/multimedia">{copy['6:101']} {arrow}</Link>
        </div>
      </div>
      <Slideshow images={ids.map((i,j)=>({...artwork(i),alt:captions[j]}))}/>
    </section>
    <Section label="01 — 19" name="Selected work"/>
    <Filter groups={names}><Cards list={selected}/></Filter>
  </Shell>
}