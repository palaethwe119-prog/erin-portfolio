import { notFound } from 'next/navigation'
import { groups, pages, projects } from '@/lib/portfolio'
import { Shell } from '@/components/shared'
import { Project } from '@/components/project'
import { About, Catalog, Contact, Design, Lookbook, Menu } from '@/components/pages'

export const dynamicParams = false
type Props = {params:Promise<{slug:string}>}
const special:Record<string,React.ComponentType> = {
  menu:Menu, design:Design, lookbook:Lookbook, 'contact-me':Contact, 'about-me':About,
}
export function generateStaticParams(){
  return Object.keys(pages).filter(k=>k!=='index').map(slug=>({slug}))
}
export async function generateMetadata({params}:Props){
  const {slug}=await params
  return {title:pages[slug]?.name}
}
export default async function Page({params}:Props){
  const {slug}=await params
  if(!Object.hasOwn(pages,slug)||slug==='index')notFound()
  const Component=special[slug]
  return <Shell slug={slug}>
    {Component?<Component/>:groups[slug]?<Catalog slug={slug}/>:projects.includes(slug)?<Project slug={slug}/>:notFound()}
  </Shell>
}