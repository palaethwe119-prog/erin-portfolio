import data from './content.json'

export type Row = { text?: string; image?: number; crop?: number[]; y: number }
type Page = { name: string; rows: Row[] }

export const pages: Record<string, Page> = data.pages
export const { copy, media } = data
export const mail = 'palaethwe119@gmail.com'
export const number = (i: number) => String(i).padStart(2, '0')
export const href = (slug: string) => slug === 'index' ? '/' : '/' + slug
export const title = (slug: string) => pages[slug].rows[0].text || pages[slug].name

export const navigation: Record<string,string> = {
  index: 'Home', design: 'Design', multimedia: 'Multi media',
  lookbook: 'Look book', 'about-me': 'About me', 'contact-me': 'Contact me',
}
export const names: Record<string,string> = {
  'graphic-design': 'Graphic design', photography: 'Photography',
  'children-illustration': 'Illustration', multimedia: 'Multi media',
}
export const groups: Record<string,string[]> = {
  'graphic-design': ['type-specimen','pearl','university-tshirt','mind-over-matter','coder-school','logo-motion','opening-and-closing-credit'],
  photography: ['au-camp','product','let-me-let-you-go'],
  'children-illustration': ['editorial-publication-illustration','illustration-on-packaging','color-usage-illustartion'],
  multimedia: ['you-are-on-your-own-kid','blue-day-and-cute-charm','rebirth-of-phoenix','ziggy-stardust-spectra','notan-expansion-balance','drawing-and-painting'],
}
export const projects = Object.values(groups).flat()
export const category = (slug: string) => Object.keys(groups).find(key => groups[key].includes(slug))!
export const covers = [113,6,69,92,1,93,38,116,11,39,67,48,94,115,132,9,108,24,89]
export const selected = [0,13,15,10,3,8,16,2,5,11,14,1,4,17,6,7,12,9,18].map(i => projects[i])
export const extras: Record<string,number[]> = {
  pearl:[2,133], product:[15,144], 'mind-over-matter':[83], 'logo-motion':[30,79],
  'opening-and-closing-credit':[14,135], 'let-me-let-you-go':[49],
  'color-usage-illustartion':[19], 'ziggy-stardust-spectra':[105],
}
export function artwork(i: number) {
  const [name,width,height] = media[i]
  return {src:'/art/'+name, width:Number(width), height:Number(height)}
}