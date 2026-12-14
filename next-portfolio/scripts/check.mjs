import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const {pages,media}=JSON.parse(readFileSync('lib/content.json','utf8'))
const manifest=JSON.parse(readFileSync('lib/artwork.json','utf8'))
assert.equal(Object.keys(pages).length,29)
assert.equal(media.length,145)
assert.equal(new Set(media.map(([name])=>name)).size,145)
assert.equal(Object.keys(manifest).length,145)
for(const [name,w,h] of media){
  assert.match(name,/^[a-f0-9]{40}\.webp$/)
  assert(w>0&&h>0)
  const data=readFileSync('public/art/'+name)
  assert.equal(data.toString('ascii',8,12),'WEBP')
  const hash=createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex')
  assert.equal(hash,manifest[name],name)
}
for(const [key,{rows}] of Object.entries(pages)){
  assert.match(key,/^[a-z0-9-]+$/)
  for(const row of rows)if(row.image!==undefined)assert(media[row.image],key+' invalid photo')
}
console.log('Verified 29 page records and 145 original WebP files')
if(process.argv.includes('--built')){
  const routes=JSON.parse(readFileSync('.next/prerender-manifest.json','utf8')).routes
  const urls=new Set(Object.keys(pages).map(k=>k==='index'?'/':'/'+k))
  for(const url of urls){
    assert(Object.hasOwn(routes,url),'Missing static page '+url)
    const file='.next/server/app/'+(url==='/'?'index':url.slice(1))+'.html'
    assert(existsSync(file),file)
    const html=readFileSync(file,'utf8')
    for(const [,link] of html.matchAll(/<a\b[^>]*?href="(\/[^"#?]*)/g))assert(urls.has(link),'Broken link '+link+' on '+url)
  }
  console.log('Verified 29 compiled Next.js routes and their internal links')
}