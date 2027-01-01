import {integrar} from './verbetes.mjs';
import {atlas,styles} from './atlas.mjs';
import {colecao} from './colecao.mjs';
/* Execute com Node.js a partir da raiz. Somente conteúdo aprovado deve entrar em artigos.json. */
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(f,'utf8').replaceAll('\r','');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const text=s=>{assert(typeof s==='string' && s.trim(),'Campo de texto vazio');return escape(s.trim())};
const themeColors={
  "Tendências e inovação": "#7850B6",
  "Mitos e verdades": "#C54278",
  "Ciência na cozinha": "#DF8A21",
  "Sabores do Cerrado e do Pantanal": "#B45132",
  "Segurança dos alimentos": "#2076AC",
  "Engenharia e tecnologia": "#007C78"
};
const themes=Object.keys(themeColors);
const base='https://projetocea.com.br/';
const blog='pages/blog.html';

const instagram='<a class="cea-instagram" href="https://www.instagram.com/engenhariadealimentosufms/" aria-label="Instagram do CEA, @engenhariadealimentosufms" title="@engenhariadealimentosufms"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.4" r="1.25" fill="currentColor" stroke="none"/></svg></a>';
const posts=JSON.parse(read('artigos.json'));
assert(Array.isArray(posts));
const marker='<!-- Artigo gerado por gerar-blog.mjs -->';
const files=new Map(),cards=[],urls=[];
const ad=name=>'<aside class="publicidade" data-posicao="'+name+'" aria-label="Publicidade" hidden>Publicidade</aside>';
const css="\n*{box-sizing:border-box}body{margin:0;background:#fffcf6;color:#28132d;font:17px/1.5 Arial,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline;text-underline-offset:5px}img{width:100%;height:auto;display:block;object-fit:cover}header,footer{background:#321039;color:#fff8e8}.wrap,nav{width:min(1180px,90%);margin:auto}nav,.row,.meta{display:flex;align-items:center;justify-content:space-between;gap:20px}nav{height:85px}nav a{font-weight:bold;font-size:15px}.brand{font:bold 54px/.95 Georgia;letter-spacing:-5px;margin-right:auto}.brand em{font:italic 32px Georgia;letter-spacing:-2px;color:#ffbc52;margin-left:10px}nav a:last-child{border:1px solid #ffffff66;border-radius:40px;padding:9px 18px}header{position:sticky;top:0;z-index:5}progress{position:absolute;bottom:-3px;width:100%;height:3px;border:0;appearance:none;background:transparent}progress::-webkit-progress-bar{background:transparent}progress::-webkit-progress-value{background:#f69b30}progress::-moz-progress-bar{background:#f69b30}main{padding:42px 0 70px}.label,.meta,figcaption,.number{font:bold 12px/1.5 Arial;letter-spacing:1.5px;text-transform:uppercase}.label{color:#80335c}.label:before{content:'';display:inline-block;background:var(--dot,#f4a12a);width:10px;height:10px;border-radius:50%;margin-right:9px}.meta,figcaption{font-weight:400;text-transform:none;letter-spacing:0;font-size:14px;color:#69596a;margin-top:12px}.hero{display:grid;grid-template-columns:1.24fr 1fr;gap:4%;align-items:center;padding:26px 0 44px}.hero img{height:100%;min-height:460px}.hero>a{height:100%}h1,h2,h3,p,figure{margin:0}h1,h2,h3{font-family:Georgia,serif;letter-spacing:-.045em;text-wrap:balance}h1{font-size:clamp(44px,5vw,76px);line-height:1.01;margin:19px 0 23px}.hero h1{font-size:clamp(38px,4vw,60px)}.intro{font:italic 23px/1.42 Georgia;color:#604b60}.go{display:inline-flex;gap:26px;align-items:center;background:#36143c;color:white;padding:13px 22px;border-radius:40px;font-size:15px;font-weight:bold;margin-top:26px}.strip{border-block:1px solid #402340;padding:11px 0;font-size:13px;letter-spacing:1px;text-transform:uppercase}.strip strong{color:#642552}.cards{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin:25px 0}.cards a{display:grid;grid-template-columns:38% 1fr;align-items:center;gap:18px}.cards h3{font-size:clamp(22px,2vw,32px);line-height:1.1;margin-top:9px}.cards img{aspect-ratio:1.4;height:auto}.heading{max-width:1020px}.heading .intro{max-width:840px}.heading .meta{margin:24px 0 30px;border-top:1px solid #d9ccd6;padding-top:15px}.columns{display:grid;grid-template-columns:minmax(0,2.55fr) minmax(240px,1fr);gap:5%}aside{align-self:start;position:sticky;top:110px;border-top:5px solid #401449;padding-top:14px}aside h3{font-size:31px;margin-bottom:15px}aside a{display:flex;padding:14px 0;border-top:1px solid #dcd2d8;gap:17px;font-weight:600;font-size:16px}aside b{color:#91476e;font:italic 20px Georgia}.text{max-width:700px;margin:auto}.text p{font:20px/1.72 Georgia,serif;margin:20px 0}.text h2{font-size:clamp(31px,3vw,43px);line-height:1.15;margin:46px 0 21px}.text section:first-child p:first-of-type:first-letter{float:left;font:bold 76px/.83 Georgia;color:#822b58;padding:6px 9px 0 0}section,#fontes{scroll-margin-top:115px}ol{padding-left:20px}li{margin:14px 0}li a{text-decoration:underline}footer{padding:38px 0;font-size:14px}footer p{max-width:650px;margin:20px 0;color:#e7d6e8}.foot{display:flex;gap:22px;flex-wrap:wrap}.foot a{text-decoration:underline}[hidden]{display:none!important}\n@media(max-width:850px){.hero,.columns,.cards{grid-template-columns:1fr;gap:24px}.hero img{height:auto;min-height:0}.hero>a{height:auto}.columns aside{position:static;grid-row:1;border-top-width:2px}aside h3{font-size:24px;margin-bottom:8px}aside a{padding:7px 0;font-size:15px}nav{height:66px;gap:15px}nav a{font-size:13px}nav a:last-child{border:0;padding:0}.brand{font-size:38px;letter-spacing:-3px}.brand em{font-size:23px;margin-left:6px}.strip{font-size:10px;letter-spacing:.35px}.intro{font-size:20px}.text p{font-size:19px}.heading h1{font-size:clamp(36px,8vw,56px)}main{padding-top:25px}.meta{font-size:13px}.cards a{gap:12px}.cards .label{font-size:10px;letter-spacing:.5px}.cards img{height:100%;min-height:110px}.cards h3{font-size:21px}.text h2{margin-top:31px}.row{gap:8px}}\n@media(max-width:420px){nav a:nth-child(3){display:none}.brand em{font-size:21px}.strip span{max-width:54%;text-align:right}.hero h1{font-size:35px}}\n";
const extra='[hidden]{display:none!important}.meta{display:block}.text a{text-decoration:underline;overflow-wrap:anywhere}.archive input,.archive select{padding:12px;font:inherit;margin:8px 8px 8px 0;max-width:100%}.archive article{border-top:1px solid #ccbcca;padding:20px 0}.archive h3{font-size:27px}.archive{margin:42px 0}.hero img{object-fit:cover}#cea-panel{font-family:Arial,sans-serif}footer [data-privacidade]{justify-content:flex-start;margin:0}footer [data-privacidade] a{padding-left:0}.heading h1,.hero h1{overflow-wrap:anywhere} .text figure img{aspect-ratio:3/2}';
const cleanJSON=v=>JSON.stringify(v).replaceAll('<','\\u003c');
const images=JSON.parse(read('imagens-blog.json'));
const picture=(src,alt,lead=false,sizes='(max-width: 900px) 94vw, 900px')=>{
  assert(/^(img|assets)\/[a-zA-Z0-9_/-]+\.(jpg|jpeg|png|webp)$/.test(src)&&existsSync(src));
  const meta=images[src];
  const attrs=meta ? 'width="'+meta.width+'" height="'+meta.height+'" sizes="'+sizes+'" srcset="'+
    Object.entries(meta.variants).map(([width,file])=>{
      assert(existsSync(file),file);
      return '../'+file+' '+width+'w';
    }).join(', ')+'"' : '';
  return '<img src="../'+src+'" alt="'+text(alt)+'" '+attrs+' '+(lead?'fetchpriority="high"':'loading="lazy"')+'>';
};

const perfil='juliano-g-rocha.html', assinatura='Juliano G. Rocha';
const pessoa={'@type':'Person',name:'Juliano Gonçalves Rocha',alternateName:assinatura,jobTitle:'Editorial Director',url:base+'pages/'+perfil,image:base+'img/juliano-rocha.jpg',sameAs:['https://busca-cv-lattes.cnpq.br/curriculo/7289753945284816','https://orcid.org/0009-0009-6478-8523','https://www.linkedin.com/in/julianogrocha/']};
const cargoHTML='<i lang="en">'+text(pessoa.jobTitle)+'</i>';
const autorHTML=n=>n===assinatura?'<a style="display:inline;text-decoration:underline" href="'+perfil+'">'+text(n)+'</a>, '+cargoHTML:text(n);
const articleCSS = `.text a.verbete{color:#71345d;text-decoration:underline dotted;text-underline-offset:.18em}.text a.verbete:hover,.text a.verbete:focus{text-decoration:underline}${styles}
.text .consulta{margin:2rem 0;padding:clamp(12px,3vw,24px);background:#fff3db;border-top:4px solid #e6a32b;color:#321039}
.text .consulta h2,.text #perguntas h2{margin:0 0 1rem}
.consulta table{width:100%;border-collapse:collapse;table-layout:fixed;font:clamp(14px,2vw,17px)/1.4 Arial,sans-serif;overflow-wrap:anywhere}
.consulta th,.consulta td{padding:10px 4px;border-bottom:1px solid #d6bfa9;text-align:left;vertical-align:top}
.text .consulta p,.text .apoio,.text .atalhos,.text .revisao{font:15px/1.55 Arial,sans-serif;color:#573952;margin:12px 0}
.text .apoio a,.text .atalhos a{display:inline-block;padding:4px 6px;text-underline-offset:3px}
.text #perguntas h3{font:bold 1.23em/1.25 Georgia,serif;color:#321039;margin:1.4em 0 .4em}
.text :target{scroll-margin-top:120px}
@media(max-height:760px){.columns>aside{position:static}}
.text li:target{background:#fff0ca}
`;
function editorial(a,value){
  const terms=new Map();
  for(const [lang,names] of Object.entries(a.italicos||{})){
    assert(/^[a-z]{2,3}(-[A-Za-z]+)?$/.test(lang));
    for(const name of names) terms.set(text(name),lang);
  }
  if(!terms.size) return text(value);
  const pattern=[...terms.keys()].sort((x,y)=>y.length-x.length)
    .map(name=>name.replace(/[.*+?^$()|[\]{}\\]/g,'\\$&')).join('|');
  return text(value).replace(new RegExp('(?<![\\p{L}\\p{N}])(?:'+pattern+')(?![\\p{L}\\p{N}])','gu'),
    name=>'<i lang="'+terms.get(name)+'">'+name+'</i>');
}
function complementos(a){
 const t=a.tabela, faq=a.perguntas;
 let out='';
 if(t){
   assert(t.colunas.length===3 && t.linhas.length && t.linhas.every(row=>row.length===3),'Confira a tabela');
   const headings=t.colunas.map(h=>'<th scope="col">'+editorial(a,h)+'</th>').join('');
   const rows=t.linhas.map(([h,...cells])=>'<tr><th scope="row">'+editorial(a,h)+'</th>'+cells.map(c=>'<td>'+editorial(a,c)+'</td>').join('')+'</tr>').join('');
   out+='<section class="consulta" id="comparacao"><h2 id="tabela-titulo">'+text(t.titulo)+'</h2><table aria-labelledby="tabela-titulo"><thead><tr>'+headings+'</tr></thead><tbody>'+rows+'</tbody></table><p>'+editorial(a,t.nota).replace(/\[(\d+)\]/g, '<a href="#fonte-$1">[$1]</a>')+'</p></section>';
 }
 if(faq?.length){
   out+='<section id="perguntas"><h2>Perguntas frequentes</h2>'+faq.map(([q,r,i],n)=>{
     assert(Number.isInteger(i)&&a.secoes[i],'Seção da resposta inválida');
     return '<h3 id="pergunta-'+(n+1)+'">'+editorial(a,q)+'</h3><p>'+editorial(a,r)+' <a href="#tema'+i+'">'+text(a.secoes[i].indice||'Ver contexto')+'</a></p>';
   }).join('')+'</section>';
 }
 return out;
}
function documentHTML(a,content,path,article){
 const url=base+path, image=base+(a.capa||'assets/logo.png'), desc=text(a.resumo);
 const title=a.pagina?text(a.titulo)+' | Blog do CEA':article?text(a.seo||a.titulo+' | Blog do CEA'):'Blog do CEA - Conhecendo a Engenharia de Alimentos';
 const data=a.pagina?{...a.pagina,url,name:a.titulo,description:a.resumo}:article?{'@type':'BlogPosting',headline:a.titulo,description:a.resumo,image:[image,...a.secoes.filter(s=>s.imagem).map(s=>base+s.imagem)],datePublished:a.data,dateModified:a.atualizado||a.data,author:a.autor===assinatura?pessoa:{'@type':'Person',name:a.autor},publisher:{'@type':'Organization',name:'Projeto CEA',url:base,logo:base+'assets/logo.png'},articleSection:a.tema,mainEntityOfPage:url}:{'@type':'Blog',name:'Blog do CEA',description:a.resumo,url,blogPost:posts.map(p=>({'@type':'BlogPosting',headline:p.titulo,url:base+'pages/artigo-'+p.slug+'.html'}))};
 const trail=[['Projeto CEA',base],['Blog',base+blog],...(article||a.pagina?[[a.titulo,url]]:[])];
 if(article){
   Object.assign(data,{'@id':url+'#artigo',url,abstract:a.resposta||a.resumo,
     isPartOf:{'@type':'Blog','@id':base+blog+'#blog',name:'Blog do CEA',url:base+blog},
     hasPart:a.secoes.map((s,i)=>({'@type':'WebPageElement',name:s.titulo,url:url+'#tema'+i})),
     citation:a.fontes.map(f=>({'@type':'CreativeWork',name:f.nome,url:f.url}))});
 } else if(path===blog){
   data['@id']=url+'#blog';
   data.blogPost.forEach((entry,i)=>Object.assign(entry,{'@id':entry.url+'#artigo',datePublished:posts[i].data,
     dateModified:posts[i].atualizado||posts[i].data,description:posts[i].resposta||posts[i].resumo,
     author:posts[i].autor===assinatura?pessoa:{'@type':'Person',name:posts[i].autor}}));
 }
 const schema={'@context':'https://schema.org','@graph':[{...data,inLanguage:'pt-BR'},{'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}]};
 const head=`<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-adsense-account" content="ca-pub-8819390444301819">
<title>${title}</title><meta name="description" content="${desc}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="stylesheet" href="../css/instagram.css">
<link rel="canonical" href="${url}"><link rel="icon" href="../assets/logo.png">
<meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Blog do CEA">
<meta property="og:title" content="${article?text(a.titulo):title}"><meta property="og:type" content="${article?'article':'website'}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${text(a.alt||'Projeto CEA')}"><meta property="og:description" content="${desc}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${cleanJSON(schema)}</script>
`;
 if(path===blog) return head+content+'<script src="../privacidade.js"></script></body></html>\n';
 return head+(article?'<link rel="stylesheet" href="../css/leitura.css">':'')+`<style>${css}\n${extra}${article?articleCSS:capaCSS}
.rodape{display:grid;grid-template-columns:1.55fr 1fr 1fr 1.1fr;gap:32px}
.rodape>div,.rodape [data-privacidade]{display:flex;flex-direction:column;align-items:flex-start;gap:0;margin:0}
.rodape strong{color:#ffbc52;text-transform:uppercase;letter-spacing:1.45px;font:700 12px/1.5 Arial;padding:7px 0 10px}
.rodape p{margin:14px 0 0;max-width:250px;line-height:1.55}
.rodape a:not(.brand),.rodape [data-privacidade] button{padding:6px 0;font:15px/1.4 Arial;text-align:left;text-decoration:none}
.rodape :is(a,button):hover{color:#ffbc52;text-decoration:underline;text-underline-offset:4px}
@media(max-width:900px){.rodape{grid-template-columns:repeat(2,1fr)}}
@media(max-width:580px){.rodape{gap:20px 12px}.rodape .identidade,.rodape>div:last-child{grid-column:1/-1}.rodape>div:last-child{border-top:1px solid #ffffff38;padding-top:15px}.rodape a:not(.brand),.rodape [data-privacidade] button{padding:9px 0;font-size:14px}}
.brand{display:inline-flex;align-items:baseline;white-space:nowrap}.brand img{width:1.94em;height:auto;flex:none;align-self:center;object-fit:contain}
</style></head><body>
<header><nav><a class="brand" href="blog.html"><img src="../img/cea-blog.png" srcset="../img/web/cea-blog-360.webp 360w, ../img/web/cea-blog-720.webp 720w" sizes="128px" alt="CEA" width="1523" height="617"><em>blog</em></a><a href="blog.html">Capa</a><a href="artigo-${posts[0].slug}.html">Reportagem</a><a href="../">Projeto CEA ↗</a></nav>
${article?'<progress max="100" value="0" aria-label="Progresso da leitura"></progress>':''}</header>
<main class="wrap">${content}</main>
<footer><div class="wrap rodape">
<div class="identidade"><a class="brand" href="blog.html"><img src="../img/cea-blog.png" srcset="../img/web/cea-blog-360.webp 360w, ../img/web/cea-blog-720.webp 720w" sizes="128px" alt="CEA" width="1523" height="617"><em>blog</em></a>
<p>Publicação independente da equipe do Projeto CEA.</p></div>
<div><strong>Explore</strong><a href="blog.html">Reportagens</a><a href="conteudos.html">Conteúdos do CEA</a><a href="../">Projeto CEA ↗</a></div>
<div><strong>Redação</strong><a href="juliano-g-rocha.html">Juliano G. Rocha</a><a href="politica-editorial.html">Política editorial</a><a href="politica-editorial.html#correcoes">Correções</a></div>
<div><strong>Contato e privacidade</strong><a href="contato.html">Fale com o CEA</a><a href="mailto:conhecendoengdealimentos@gmail.com">Sugira uma pauta</a>${instagram}<div data-privacidade><a href="../privacidade.html">Privacidade</a></div></div>
</div></footer>
${article?`<script>function progress(){document.querySelector('progress').value=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)}addEventListener('scroll',progress,{passive:true});progress()</script>`:''}
<script src="../privacidade.js"></script></body></html>\n`;
}
assert(posts.length,'Mantenha pelo menos uma reportagem na capa');
// Marque até duas entradas com "destaque": true para fixá-las na capa.
const capaCSS=`
.bio{max-width:850px;margin:auto;font:19px/1.65 Georgia;overflow-wrap:anywhere}.bio h1{font:bold clamp(36px,5vw,60px)/1 Georgia;letter-spacing:-.04em;margin:16px 0}.bio h2{font:bold 30px/1.15 Georgia;margin:38px 0 12px;scroll-margin-top:120px}.bio a{color:#80335c;text-decoration:underline;text-underline-offset:4px}.retrato{display:grid;grid-template-columns:35% 1fr;align-items:center;gap:6%;border-bottom:2px solid;padding-bottom:36px}.retrato img{border-radius:50%;aspect-ratio:1}.redes{display:flex;gap:16px;flex-wrap:wrap;font:bold 15px Arial}.obra{display:block;padding:14px 0;border-top:1px solid #dacdd1}@media(max-width:680px){.retrato{display:block}.retrato img{width:155px;margin-bottom:22px}}
.vitrine{margin:0}
.cabeca{display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:2px solid;padding-bottom:18px}
.cabeca h1{font: bold clamp(32px,4vw,50px)/1 Georgia;letter-spacing:-1.7px;margin:0}
.busca{display:flex;gap:10px}
.busca :is(input,select){min-width:0;width:200px;margin:0;border:1px solid #b6a5ae;color:inherit;background:transparent;border-radius:24px;font:15px Arial;padding:11px 15px}
.vitrine [role=status]{margin:12px 0;font-size:15px}
.grade{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:36px 32px;padding-top:12px}
.grade article{grid-column:span 2;border:0;padding:0;display:flex;flex-direction:column;min-width:0}
.grade .principal{grid-column:span 3}
.grade a{display:block}
.grade img{aspect-ratio:1.85;object-fit:cover}
.grade .label{margin:18px 0 9px}
.grade h2{font:bold 27px/1.1 Georgia;letter-spacing:-.8px;margin:0;text-wrap:balance}
.principal h2{font-size:clamp(28px,2.85vw,36px)}
.grade p{font:17px/1.5 Arial;margin:12px 0 18px;color:#514052}
.grade .meta{margin-top:auto;border-top:1px solid #dacdd1;padding-top:12px}
@media(max-width:960px){.cabeca{align-items:start;flex-direction:column}.grade article{grid-column:span 3}}
@media(max-width:660px){
main:has(.vitrine){padding-top:20px}
.busca{width:100%}.busca :is(input,select){width:50%;font-size:16px;padding:9px}
.grade{display:block;padding:0}
.grade article{padding:16px 0;border-bottom:1px solid #dacdd1}
.grade a{display:grid;grid-template-columns:34% 1fr;gap:6px 14px;align-items:end}
.grade img{grid-row:1/3;height:100%;aspect-ratio:1;align-self:center}
.grade .label{font-size:10px;letter-spacing:.7px;margin:0}
.grade h2{font-size:clamp(19px,5vw,26px);align-self:start;letter-spacing:-.4px}
.grade p{display:none}.grade .meta{border:0;font-size:12px}
}`;

for(const a of posts.sort((a,b)=>b.data.localeCompare(a.data))){
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug),'Slug inválido');
  assert(themes.includes(a.tema),'Tema inválido');
  assert(/^\d{4}-\d\d-\d\d$/.test(a.data)&&new Date(a.data).toISOString().startsWith(a.data),'Data inválida');
  const path='pages/artigo-'+a.slug+'.html', href=path.slice(6);
  assert(!files.has(path)&&(!existsSync(path)||read(path).includes(marker)),'Slug duplicado ou arquivo protegido');
  const title=text(a.titulo),summary=text(a.resumo),author=autorHTML(a.autor);
  assert(Array.isArray(a.secoes)&&a.secoes.length&&Array.isArray(a.fontes)&&a.fontes.length,'Inclua seções e fontes');
  let toc='';
  const label=themeLabel(a);
  const vincular=integrar(a);const body=a.secoes.map((s,i)=>{
    assert(Array.isArray(s.paragrafos)&&s.paragrafos.length);
    toc+='<a href="#tema'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b>'+editorial(a,s.indice||s.titulo)+'</a>';
    function linkEmpresa(html, pos) {
      if (!s.linkEmpresa || pos !== 0) return html;
      const [nome, numero] = s.linkEmpresa;
      const href = a.fontes[numero-1].url;
      assert(new URL(href).protocol === 'https:' && html.includes(editorial(a,nome)));
      return html.replace(editorial(a,nome), () => '<a href="'+text(href)+'">'+editorial(a,nome)+'</a>');
    }
    const photo=s.imagem?'<figure>'+picture(s.imagem,s.alt)+(s.legenda?'<figcaption>'+text(s.legenda)+'</figcaption>':'')+'</figure>':'';
    const links=(s.referencias||[]).map(n=>{
      assert(Number.isInteger(n)&&n>0&&a.fontes[n-1],'Referência inexistente');
      return '<a href="#fonte-'+n+'" title="'+text(a.fontes[n-1].nome)+'" aria-label="Fonte '+n+'">['+n+']</a>';
    });
    const apoio=links.length?'<p class="apoio">Ver '+(links.length===1?'fonte':'fontes')+' '+links.join(' ')+'</p>':'';
    return '<section id="tema'+i+'"><h2>'+editorial(a,s.titulo)+'</h2>'+photo.replace('</figure>',atlas(s)+'</figure>')+s.paragrafos.map((p,pos)=>'<p>'+linkEmpresa(vincular(editorial(a,p),i),pos).replace(/Acrocomia aculeata/g,'<i>Acrocomia aculeata</i>').replace(/\[(\d+)\]/g,(m,n)=>{assert(a.fontes[n-1]);return '<a href="#fonte-'+n+'" aria-label="Fonte '+n+'">'+m+'</a>'})+'</p>').join('')+apoio+'</section>'+(a.tabela?.aposSecao===i?complementos({tabela:a.tabela,italicos:a.italicos}):'');
  }).join('\n');
  const refs=a.fontes.map((f,i)=>{
    assert(new URL(f.url).protocol==='https:');
    return '<li id="fonte-'+(i+1)+'"><a href="'+text(f.url)+'">'+editorial(a,f.nome)+'</a></li>';
  }).join('');
  const cover=a.capa?picture(a.capa,a.alt,true):'';
  const extras=complementos(a.tabela?.aposSecao!=null?{...a,tabela:null}:a);
  if(a.atualizado)assert(/^\d{4}-\d\d-\d\d$/.test(a.atualizado)&&new Date(a.atualizado).toISOString().startsWith(a.atualizado)&&a.atualizado>=a.data,'Atualização inválida');
  const updated=a.atualizado?'<p class="revisao">Atualizado em <time datetime="'+a.atualizado+'">'+a.atualizado.split('-').reverse().join('/')+'</time></p>':'';
  const shortcuts=(a.tabela?'<a href="#comparacao">Tabela comparativa</a> ':'')+(a.perguntas?.length?'<a href="#perguntas">Perguntas frequentes</a> ':'')+'<a href="#fontes">Fontes</a>';
  const mins=Math.max(1,Math.ceil((body+extras).replace(/<[^>]*>/g,' ').trim().split(/\s+/).length/200));
  const d=new Date(a.data+'T12:00:00Z');
  const date=d.toLocaleDateString('pt-BR',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const meta=`<div class="meta">Por ${author} &nbsp; · &nbsp; <time datetime="${a.data}">${date}</time> &nbsp; · &nbsp; ${mins} min de leitura</div>`;
  const intro='<p class="intro">'+(a.resposta?editorial(a,a.resposta):summary)+'</p>'+meta;
  const canonical=base+path;
  const icon=path=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  const tools=`<div class="acoes">
    <button id="partilhar" aria-label="Compartilhar" title="Compartilhar" hidden>${icon('M12 15V2M6 8l6-6 6 6M4 12v9h16v-9')}</button>
    <button id="copiar-link" title="Copiar link" aria-label="Copiar link">${icon('M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7')}</button>
    <a title="WhatsApp" aria-label="Compartilhar pelo WhatsApp" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(a.titulo+' '+canonical)}">${icon('M3 21l1.3-4.6a9.2 9.2 0 1 1 3.4 3.4L3 21ZM8 7l2 3-1 1q1 3 4 4l1-1 3 1q0 3-3 2-6-2-7-8Z')}</a>
  </div>`;
  const names=(a.autor===assinatura?pessoa.name:a.autor).trim().split(' ');
  const writer=names.pop().toUpperCase()+', '+names.join(' ');
  const published=date.replaceAll(' de ',' ');
  const citation=`<details id="citar"><summary>Citar em ABNT</summary>
    <p id="referencia">${text(writer)}. ${title}${/[?!.]$/.test(a.titulo)?'':'.'} In: <strong>Blog do CEA</strong>. Campo Grande, MS, ${published}. Disponível em: <a href="${canonical}">${canonical}</a>. Acesso em: <span id="acesso">[data de consulta]</span>.</p>
    <button id="copiar-ref">Copiar referência</button></details>`;
  const sidebar=`<aside class="indice"><details open><summary>Nesta reportagem</summary>${toc}<div class="extras">${shortcuts}</div></details><div class="ferramentas">${tools}${citation}</div></aside>`;
  const picks=[...(a.sugestoes||[]),a.relacionado,...posts.filter(p=>p.tema===a.tema).map(p=>p.slug),...posts.map(p=>p.slug)];
  const others=[...new Set(picks)].map(slug=>posts.find(p=>p.slug===slug)).filter(p=>p&&p!==a).slice(0,2);
  const more=others.length?`<section class="leituras"><h2>Reportagens <i>relacionadas</i></h2><div>${others.map(p=>`<a href="artigo-${p.slug}.html">${picture(p.capa,p.alt,false,'(max-width: 700px) 92vw, 580px')}<span class="selo">${text(p.tema)}</span><h3>${text(p.titulo)}</h3></a>`).join('')}</div></section>`:'';

  const article=`${marker}<article><div class="heading">${label}<h1>${title}</h1>${intro}</div>
<div class="columns"><div>${cover?'<figure>'+cover+(a.credito?'<figcaption>'+text(a.credito)+'</figcaption>':'')+'</figure>':''}
<div class="text">${updated}${body}${extras}<h2 id="fontes">Fontes da reportagem</h2><ol>${refs}</ol><p><a href="politica-editorial.html#correcoes">Sugerir uma correção</a></p><div id="fim-leitura"></div>${ad('fim-artigo')}<a class="go" href="blog.html">← Voltar à capa</a></div></div>
${sidebar}</div></article><span role="status" id="aviso"></span>${more}<script defer src="../js/leitura.js"></script>`;
  files.set(path,documentHTML(a,article,path,true));
  cards.push({a,href,mins,title,summary,author});
  urls.push('    <url><loc>'+base+path+'</loc><lastmod>'+(a.atualizado||a.data)+'</lastmod></url>');
}
cards.sort((x,y)=>Number(y.a.destaque===true)-Number(x.a.destaque===true));
const [lead,...others]=cards;
function themeLabel(a){return '<div class="label" style="--dot:'+themeColors[a.tema]+'">'+text(a.tema)+'</div>'}
const label=themeLabel;
const cover=(a,priority=false,size='(max-width: 600px) 92vw, (max-width: 1100px) 45vw, 600px')=>a.capa?picture(a.capa,a.alt,priority,size):'';
const featured={
  'quanto-tempo-comida-fora-da-geladeira-no-calor':2,
  'por-que-o-espumante-borbulha':3,
  'tendencias-de-alimentos-2027':2
};
const questions=cards.flatMap(({a,href})=>(a.perguntas||[]).map(([q,r,i],k)=>({
  first:k===(featured[a.slug]??0),
  html:`<details><summary>${text(q)}</summary><div class="answer"><p>${text(r)}</p><a class="under" href="${href}#tema${i}">Ler a explicação na reportagem →</a></div></details>`
}))).sort((x,y)=>Number(y.first)-Number(x.first)).map(x=>x.html);
const extraCount=questions.length-5;
const parts={
  lead:`<a class="art" href="${lead.href}">${cover(lead.a,true,'(max-width: 760px) 92vw, 640px')}</a>
<div class="intro">${label(lead.a)}<h1>${lead.title}</h1><p>${lead.summary}</p>
<div class="by">Por ${lead.author} &nbsp;·&nbsp; ${lead.mins} min de leitura</div>
<a class="cta" href="${lead.href}">Ler reportagem <span>→</span></a></div>`,
  cards:others.slice(0,4).map(({a,href,title,mins})=>
    `<a class="card chamada" href="${href}">${cover(a)}<div>${label(a)}<h3>${title}</h3><div class="by">${mins} min de leitura</div></div></a>`).join('\n'),
  ad:ad('apos-lista'),
  answers:questions.slice(0,5).join('\n').replace('<details>','<details open>')+(extraCount>0?
    `<div id="extra" hidden>${questions.slice(5).join('\n')}</div><button class="under more" aria-expanded="false" aria-controls="extra">Ver mais ${extraCount} ${extraCount===1?'pergunta':'perguntas'} ↓</button>`:''),
  themes:themes.filter(t=>posts.some(p=>p.tema===t)).map(t=>'<option>'+text(t)+'</option>').join(''),
  results:cards.map(({a,href,title})=>{
    const keywords=[a.resumo,a.resposta,...(a.perguntas||[]).flat()].join(' ');
    return `<a class="result" href="${href}" data-tema="${text(a.tema)}" data-search="${escape(keywords)}">${cover(a,false,'120px')}<span><small>${text(a.tema)}</small> ${title}</span></a>`;
  }).join('\n')
};
const archive=read('_modelos/capa-blog.html').replace('{{instagram}}',instagram).replace(/\{\{(\w+)\}\}/g,(_,key)=>parts[key]);

files.set(blog,documentHTML({...lead.a,resumo:'Conheça o mundo da Engenharia de Alimentos com o Projeto CEA. Explore tendências, mitos e a ciência por trás do que você come.'},archive,blog,false));

function pagina(nome,info,html){
 const path='pages/'+nome;
 files.set(path,documentHTML(info,'<div class="bio">'+html+'</div>',path,false));
 urls.push('    <url><loc>'+base+path+'</loc></url>');
}
pagina(perfil,{titulo:pessoa.name,resumo:'Conheça Juliano G. Rocha, coordenador-geral do Projeto CEA, suas pesquisas em alimentos e as reportagens que assina.',capa:'img/juliano-rocha.jpg',alt:pessoa.name,pagina:{'@type':'ProfilePage',mainEntity:pessoa}},`
<div class="retrato"><img src="../img/juliano-rocha.jpg" alt="Juliano Gonçalves Rocha" width="2088" height="2088">
<div><div class="label">Coordenação geral · Projeto CEA</div><h1>Juliano Gonçalves Rocha</h1><p>${cargoHTML} · Blog do CEA</p>
<p>Assina como <strong>Juliano G. Rocha</strong>. Estuda Engenharia de Alimentos e pesquisa o desenvolvimento de novos produtos e os bigéis, materiais que combinam um gel à base de água e outro à base de óleo.</p>
<div class="redes">${pessoa.sameAs.map((url,i)=>'<a href="'+url+'">'+['Currículo Lattes','ORCID','LinkedIn'][i]+'</a>').join('')}</div></div></div>
<h2>Do microfone à coordenação do CEA</h2>
<p>Juliano entrou no Projeto CEA em abril de 2025, quando criou um podcast de divulgação científica. Mais tarde, assumiu a coordenação geral do projeto. Hoje, também escreve para o blog sobre a ciência por trás dos alimentos.</p>
<p>No 7º semestre de Engenharia de Alimentos, participa de uma pesquisa que incorpora frutos nativos do Cerrado e do Pantanal a massas alimentícias. No projeto Rota da Qualidade, trabalha com qualidade e segurança dos alimentos e integra a equipe do FoodSafe Fácil, aplicativo que auxilia empresas do setor na gestão e na regularização de suas atividades.</p>
<h2>Da biologia à inovação</h2>
<p>Entre 2015 e 2020, cursou o bacharelado em Ciências Biológicas na UFMS. No Herbário CGMS, incorporou ao acervo plantas prensadas e secas, chamadas exsicatas, e pesquisou características funcionais de leguminosas do Chaco úmido brasileiro.</p>
<p>Foi monitor de Biologia Celular e Biologia Instrumental em Ciências Biológicas e de Microbiologia em Engenharia de Alimentos. Durante o edital UFMS TechLabs, reuniu uma equipe para propor uma alternativa ao soro fetal bovino usado no cultivo de células.</p>
<p>Também estagiou no Centro de Reabilitação de Animais Silvestres, no Ibama/MS e no Imasul/MS. Em Campo Grande (MS), foi voluntário na COP15 sobre espécies migratórias. Fora dos projetos, gosta de viajar e adora gatos.</p>
<h2>Reportagens de Juliano</h2>${posts.filter(p=>p.autor===assinatura).map(p=>'<a class="obra" href="artigo-'+p.slug+'.html">'+text(p.titulo)+' →</a>').join('')}`);
pagina('politica-editorial.html',{titulo:'Política editorial e de correções',resumo:'Como o Blog do CEA seleciona fontes, identifica autores e recebe pedidos de correção.',pagina:{'@type':'WebPage'}},`
<div class="label">Blog do CEA</div><h1>Política editorial e de correções</h1>
<h2>Como escolhemos as pautas</h2><p>Partimos de dúvidas dos leitores, pesquisas e mudanças no setor de alimentos. Valorizamos os saberes das comunidades do Cerrado e do Pantanal e identificamos a origem dos usos tradicionais relatados.</p>
<h2>Fontes e autoria</h2><p>Indicamos quem assina cada reportagem e as fontes consultadas. Priorizamos estudos científicos e documentos técnicos. Diferenciamos projeções de mercado, resultados de pesquisas e observações próprias. Quando houver revisão científica, identificaremos o revisor e sua área de atuação.</p>
<h2>Independência editorial</h2><p>A equipe do Projeto CEA responde pelas decisões editoriais. Identificamos publicidade, patrocínios e conflitos de interesse relevantes. Anunciantes não escolhem as conclusões das reportagens.</p>
<h2>Ilustrações e inteligência artificial</h2><p>Podemos usar inteligência artificial como apoio à redação e à ilustração. Cabe aos autores conferir as fontes e a precisão das representações. Ilustrações não constituem registros de experimentos.</p>
<h2 id="correcoes">Como solicitar uma correção</h2><p>Escreva para <a href="mailto:conhecendoengdealimentos@gmail.com?subject=Correção%20no%20blog">conhecendoengdealimentos@gmail.com</a> com o link da reportagem, o trecho em questão e, se possível, uma fonte. A equipe avaliará o pedido e confrontará as informações com as referências disponíveis.</p><p>Correções que alterem o sentido do texto serão registradas na reportagem com a data e a explicação da mudança. Ajustes de ortografia não alteram a data de atualização.</p>`);
pagina('contato.html',{titulo:'Fale com o CEA',resumo:'Entre em contato com o Projeto CEA para propor parcerias, solicitar entrevistas, sugerir pautas ou corrigir informações.',pagina:{'@type':'ContactPage'}},`
<p class="tag">Projeto CEA · Campo Grande, MS</p>
<h1>Fale com o CEA</h1>
<p>Para falar com a equipe do <a href="sobre.html">Conhecendo a Engenharia de Alimentos</a>, escreva para <a style="overflow-wrap:anywhere" href="mailto:conhecendoengdealimentos@gmail.com">conhecendoengdealimentos@gmail.com</a>.</p>
<p>Instagram · <a style="overflow-wrap:anywhere" href="https://www.instagram.com/engenhariadealimentosufms/">@engenhariadealimentosufms</a></p>
<h2>Pautas e dúvidas</h2><p>Que pergunta sobre alimentos você gostaria de ver respondida no blog? <a href="mailto:conhecendoengdealimentos@gmail.com?subject=Sugest%C3%A3o%20de%20pauta">Envie sua sugestão à redação</a>.</p>
<h2>Entrevistas e parcerias</h2><p>Informe seu nome, a instituição ou veículo, o tema e o prazo. Para eventos, inclua a data e a cidade. Conheça o trabalho do <a href="juliano-g-rocha.html">coordenador do projeto</a>.</p>
<h2>Correções</h2><p>Indique o link da reportagem, o trecho e, se possível, uma fonte para conferência. Consulte a <a href="politica-editorial.html#correcoes">política de correções</a>.</p>
<h2>Privacidade</h2><p>Para pedidos sobre seus dados, use o e-mail acima com o assunto “Privacidade”. Consulte a <a href="../privacidade.html">política de privacidade</a> para saber como alterar suas preferências.</p>`);
colecao(posts,files,urls,base,instagram);
const map=read('sitemap.xml').replace(/ *<!-- ARTIGOS -->[^]*?<!-- FIM ARTIGOS -->\n/,'');
files.set('sitemap.xml',map.replace('</urlset>',['    <!-- ARTIGOS -->',...urls,'    <!-- FIM ARTIGOS -->','</urlset>'].join('\n')));
for(const [f,html] of files)writeFileSync(f,html);
console.log(posts.length+' artigo(s) no Blog');
