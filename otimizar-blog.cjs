// Com sharp instalado, execute node otimizar-blog.cjs antes de node gerar-blog.mjs ao atualizar as ilustrações.
const sharp=require('sharp'),fs=require('fs')
;(async()=>{fs.mkdirSync('img/web',{recursive:true});let m={}
for(let f of fs.readdirSync('img').filter(x=>/^(cea-|bocaiuva-).*\.(png|webp)$/.test(x))){
let src='img/'+f,{width,height}=await sharp(src).metadata(),variants={}
for(let w of [...new Set([360,720,1080,width].filter(w=>w<=width))]){
let dest='img/web/'+f.split('.')[0]+'-'+w+'.webp'
if(w===width&&src.endsWith('.webp'))dest=src
else await sharp(src).resize(w).webp({quality:92,effort:5,smartSubsample:true}).toFile(dest)
variants[w]=dest}
m[src]={width,height,variants}}
fs.writeFileSync('imagens-blog.json',JSON.stringify(m,null,2)+'\n')})()
