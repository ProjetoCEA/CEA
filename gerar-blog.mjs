/* Execute com Node.js a partir da raiz. Somente conteúdo aprovado deve entrar em artigos.json. */
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(f,'utf8').replaceAll('\r','');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const text=s=>{assert(typeof s==='string' && s.trim(),'Campo de texto vazio');return escape(s.trim())};
const themes=['Tendências e inovação','Mitos e verdades','Ciência na cozinha'];
const base='https://projetocea.com.br/';
const blog='pages/blog.html';
const page=read(blog);
const posts=JSON.parse(read('artigos.json'));
assert(Array.isArray(posts));
const marker='<!-- Artigo gerado por gerar-blog.mjs -->';
const files=new Map(),cards=[],urls=[];
const ad=name=>'<aside class="publicidade" data-posicao="'+name+'" aria-label="Publicidade" hidden>Publicidade</aside>';
for(const a of posts.sort((a,b)=>b.data.localeCompare(a.data))){
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug),'Slug inválido');
  assert(themes.includes(a.tema),'Tema inválido');
  assert(/^\d{4}-\d\d-\d\d$/.test(a.data)&&new Date(a.data).toISOString().startsWith(a.data),'Data inválida');
  const path='pages/artigo-'+a.slug+'.html', href=path.slice(6);
  assert(!files.has(path)&&(!existsSync(path)||read(path).includes(marker)),'Slug duplicado ou arquivo protegido');
  const title=text(a.titulo),summary=text(a.resumo),author=text(a.autor);
  assert(Array.isArray(a.secoes)&&a.secoes.length&&Array.isArray(a.fontes)&&a.fontes.length,'Inclua seções e fontes');
  const body=a.secoes.map(s=>{
    assert(Array.isArray(s.paragrafos)&&s.paragrafos.length);
    return '<section><h2>'+text(s.titulo)+'</h2>'+s.paragrafos.map(p=>'<p>'+text(p)+'</p>').join('')+'</section>';
  }).join('\n');
  const refs=a.fontes.map(f=>{
    assert(new URL(f.url).protocol==='https:');
    return '<li><a href="'+text(f.url)+'">'+text(f.nome)+'</a></li>';
  }).join('');
  let cover='';
  if(a.capa){
    assert(/^(img|assets)\/[a-zA-Z0-9_/-]+\.(jpg|jpeg|png|webp)$/.test(a.capa)&&existsSync(a.capa),'Capa local inválida');
    cover='<img src="../'+a.capa+'" alt="'+text(a.alt)+'">';
  }
  const mins=Math.max(1,Math.ceil(body.replace(/<[^>]*>/g,' ').trim().split(/\s+/).length/200));
  const date='<time datetime="'+a.data+'">'+a.data.split('-').reverse().join('/')+'</time>';
  const meta='<small>'+a.tema+' · '+date+' · '+mins+' min de leitura</small>';
  const article='<main class="leitura">'+marker+'<a href="blog.html">← Blog do CEA</a><article>'+meta+'<h1>'+title+'</h1><p>'+summary+'</p><p>Por '+author+'</p>'+cover+body+'<h2>Referências</h2><ol>'+refs+'</ol></article>'+ad('fim-artigo')+'<a href="blog.html">Todos os artigos</a></main>';
  const html=page.replace(/<main>[^]*?<\/main>/,()=>article)
    .replaceAll('aria-current="page"','aria-current="location"')
    .replaceAll(base+blog,base+path)
    .replace(/<title>.*?<\/title>/,()=>'<title>'+title+' | Blog do CEA</title>')
    .replace(/<meta (name="description"|property="og:(?:title|description|type|image)") content="[^"]*">/g,(_,key)=>{
      const v=key.includes('title')?title:key.includes('type')?'article':key.includes('image')?base+(a.capa||'assets/logo.png'):summary;
      return '<meta '+key+' content="'+v+'">';
    });
  files.set(path,html);
  cards.push('<article class="chamada" data-tema="'+a.tema+'">'+cover+meta+'<h3><a href="'+href+'">'+title+'</a></h3><p>'+summary+'</p><small>Por '+author+'</small></article>');
  urls.push('    <url><loc>'+base+path+'</loc></url>');
}
const listing=cards.length?`<h2>Artigos recentes</h2>
<div class="filtros"><input type="search" aria-label="Buscar artigos" placeholder="Buscar por título, assunto ou autor"><select aria-label="Filtrar por tema"><option value="">Todos os temas</option>${themes.map(t=>'<option>'+t+'</option>').join('')}</select></div>
<p role="status"></p><div class="grade">${cards.join('\n')}</div>${ad('apos-lista')}
<script>
(()=>{
 const q=document.querySelector('.filtros input'), theme=document.querySelector('.filtros select');
 const norm=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();
 function filter(){
  let n=0;
  for(const el of document.querySelectorAll('.chamada[data-tema]')){
   el.hidden=!!(theme.value && el.dataset.tema!==theme.value)||!norm(el.textContent).includes(norm(q.value.trim()));
   if(!el.hidden)n++;
  }
  document.querySelector('.revista [role=status]').textContent=n?(n===1?'1 artigo':n+' artigos'):'Nenhum artigo encontrado. Tente outro tema ou termo.';
 }
 q.oninput=theme.onchange=filter;
 filter();
})();
</script>`:ad('apos-lista');
const result=page.replace(/<!-- INICIO DA LISTA -->[^]*?<!-- FIM DA LISTA -->/,()=>'<!-- INICIO DA LISTA -->\n        '+listing+'\n        <!-- FIM DA LISTA -->')
.replace(/<div id="temas"( hidden)?>/,cards.length?'<div id="temas" hidden>':'<div id="temas">');
files.set(blog,result);
const map=read('sitemap.xml').replace(/ *<!-- ARTIGOS -->[^]*?<!-- FIM ARTIGOS -->\n/,'');
files.set('sitemap.xml',map.replace('</urlset>',['    <!-- ARTIGOS -->',...urls,'    <!-- FIM ARTIGOS -->','</urlset>'].join('\n')));
for(const [f,html] of files)writeFileSync(f,html);
console.log(posts.length+' artigo(s) no Blog');
