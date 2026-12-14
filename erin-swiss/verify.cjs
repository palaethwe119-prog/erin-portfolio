// Run after the build. Verifies relative paths and artwork coverage offline.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const {media,pages}=require('./content.json')
const seen=new Set()
const routes=Object.keys(pages).map(slug=>slug+'.html')
for(const route of routes){
 const html=fs.readFileSync('dist/'+route,'utf8')
 assert(!/undefined|NaN%/.test(html),route)
 for(const [,path] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(path.startsWith('#'))assert(html.includes('id="'+path.slice(1)+'"'),route+' '+path)
  else if(!/^(https:|mailto:|tel:)/.test(path)){
   assert(fs.existsSync('dist/'+path),route+' '+path)
   seen.add(path)
  }
 }
}
for(const [image] of media)assert(seen.has('art/'+image),image)
for(const route of routes)assert(seen.has(route),route)
console.log('Verified all '+routes.length+' routes and '+media.length+' local images.')
