import {verbetes} from './verbetes.mjs';
export function colecao(posts,files,urls,base,instagram){
const slugs=[
  "por-que-comemos-lentilha-no-ano-novo",
  "quanto-tempo-comida-fora-da-geladeira-no-calor",
  "por-que-o-espumante-borbulha",
  "bocaiuva-como-usar-na-alimentacao",
  "whey-protein-aquecido",
  "tendencias-de-alimentos-2027"
]
const descriptions=['Consulte termos da ciência dos alimentos com exemplos da cozinha e reportagens do CEA.','Conheça a bocaiuva, a lentilha e o espumante em pranchas ilustradas com referências científicas.','Sabores do Cerrado e do Pantanal, da colheita da bocaiuva à farinha produzida em Corumbá.']
const defs=[
['Cotilédone','Uma das primeiras folhas do embrião da planta. Na lentilha, os dois cotilédones armazenam reservas para a germinação.','Quando a lentilha descascada se divide em duas metades, você está vendo os cotilédones.',0,1],
['Desnaturação','A desnaturação proteica é uma mudança na estrutura tridimensional de uma proteína. O calor pode desfazer parte das interações que mantêm essa estrutura.','O aquecimento pode mudar a textura do whey sem eliminar a proteína.',4,1],
['Endocarpo','Camada mais interna da parede do fruto, junto à semente.','Na bocaiuva, é a parte dura do caroço que protege a amêndoa.',3,1],
['Fermentação alcoólica','Processo em que leveduras transformam açúcares em etanol e gás carbônico.','Em muitos espumantes, uma segunda fermentação acontece em recipiente fechado, mantendo o gás no vinho.',2,1],
['Mesocarpo','Camada intermediária da parede do fruto, entre a camada externa e o endocarpo.','É da polpa fibrosa da bocaiuva que se obtém a farinha dourada.',3,2],
['Nucleação','Formação de um núcleo a partir do qual uma nova fase pode crescer, como uma bolha de gás em um líquido.','Uma pequena bolsa de gás presa em uma fibra na taça pode dar origem a uma fileira de bolhas.',2,0],
['Remolho','Etapa em que sementes secas ficam imersas em água antes de cozinhar.','Durante o remolho, a lentilha absorve água e parte dos compostos solúveis passa para o líquido.',0,3]]
const marinada='marinada-de-um-dia-para-o-outro'
for(const [t,d,e,slug,k] of verbetes){
 if(!posts.some(p=>p.slug===slug))continue
 if(!slugs.includes(slug))slugs.push(slug)
 defs.push([t,d,e,slugs.indexOf(slug),k])
}
defs.sort((a,b)=>a[0].localeCompare(b[0],'pt-BR'))
const artes=['bocaiuva','ficha-lentilha','ficha-espumante']
const fichas=[
  [
    "Bocaiuva",
    "Acrocomia aculeata",
    "Fruto",
    "A faixa dourada do corte é a polpa, ou mesocarpo. Mais ao centro, o endocarpo duro envolve a semente, conhecida como amêndoa.",
    "Em Corumbá, a polpa desidratada é usada para fazer farinha. Tanto a polpa quanto a amêndoa fornecem óleo, mas a composição de ácidos graxos difere entre os dois.",
    3,
    "Endocarpo"
  ],
  [
    "Lentilha",
    "Lens culinaris",
    "Semente",
    "O fruto da lentilha é a vagem. Dentro dela, geralmente há uma ou duas sementes achatadas. Sob a casca de cada semente ficam dois cotilédones, que armazenam reservas para a germinação.",
    "Para uma salada, lentilhas verdes inteiras tendem a manter a forma. Para um caldo cremoso, as vermelhas descascadas e partidas costumam amolecer mais rápido. A variedade e o tempo de cozimento também contam.",
    0,
    "Cotilédone"
  ],
  [
    "Espumante",
    "A ciência das borbulhas",
    "Bebida",
    "Na garrafa fechada, a pressão do gás carbônico ajuda a mantê-lo dissolvido no vinho. Ao abrir a garrafa, a pressão cai e o líquido passa a conter mais gás dissolvido do que manteria em equilíbrio.",
    "Por que as bolhas sobem em fila? Uma fibra microscópica na taça pode reter uma bolsinha de gás. O gás dissolvido alimenta uma bolha que cresce, se desprende e dá lugar à próxima.",
    2,
    "Nucleação"
  ]
]
const refs=[[["Anatomia do fruto · ACS Omega","https://doi.org/10.1021/acsomega.5c10973"],["Farinha em Corumbá · Embrapa","https://www.alice.cnptia.embrapa.br/alice/handle/doc/938444"],["Óleos da polpa e da amêndoa · Coimbra e Jorge","https://pubmed.ncbi.nlm.nih.gov/22417579/"]],[["Vagens, sementes e cotilédones · USDA (PDF, p. 1)","https://mccc.msu.edu/wp-content/uploads/2018/12/NRCS_2015_Lentil-Plant-Guide.pdf"],["Textura e cozimento · Harvard","https://nutritionsource.hsph.harvard.edu/food-features/lentils/"]],[["Pressão e gás dissolvido · Lei de Henry","https://pubmed.ncbi.nlm.nih.gov/25463174/"],["Formação de bolhas em fibras de celulose","https://pubmed.ncbi.nlm.nih.gov/16852837/"]]]
const notes=["O corte mostra as camadas do fruto. A espessura relativa da polpa e do endocarpo é ilustrativa.","As sementes soltas estão ampliadas. Flores e vagens aparecem juntas para mostrar diferentes fases do desenvolvimento.","As bolhas estão realçadas. A quantidade desenhada não indica a pressão nem a qualidade do vinho."]
const article=(i,k)=>'artigo-'+slugs[i]+'.html'+(k==null?'':'#tema'+k)
for(const slug of slugs)if(!posts.some(p=>p.slug===slug))throw Error('Reportagem ausente: '+slug)
const names=['Dicionário','Fichas ilustradas','Enciclopédia'],paths=['dicionario','fichas','enciclopedia']
function page(i,body){
const path='pages/'+paths[i]+'.html'; urls.push('    <url><loc>'+base+path+'</loc></url>');files.set(path,`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${descriptions[i]}"><link rel="canonical" href="${base+path}"><link rel="icon" href="../assets/logo.png"><link rel="stylesheet" href="../css/instagram.css"><title>${names[i]} · Blog do CEA</title><link rel="stylesheet" href="../css/colecao.css"></head><body><header><div><a class="marca" href="blog.html"><img src="../img/web/cea-blog-360.webp" alt="CEA">blog</a><a href="blog.html">← Capa</a></div></header><nav>${names.map((x,j)=>'<a '+(i===j?'aria-current="page"':'')+' href="'+paths[j]+'.html">'+x+'</a>').join('')}</nav><main>${body}</main><footer>Blog do CEA · Conhecendo a Engenharia de Alimentos <a href="blog.html">Todas as reportagens →</a><a href="contato.html">Contato</a><div data-privacidade><a href="../privacidade.html">Privacidade</a></div>${instagram}</footer><script src="../privacidade.js"></script></body></html>`)}
const inicial=t=>t.normalize("NFD")[0].toUpperCase()
page(0,`<section class="intro"><div><small>Guia de leitura · 01</small><h1>Dicionário dos <i>Alimentos</i></h1><input type="search" placeholder="Buscar um termo ou alimento…" aria-label="Buscar no dicionário"></div><img src="../img/lentilha.png" alt="Estudo de uma lentilha em germinação com raízes finas e primeiras folhas."></section><div id="lista">${defs.map(([t,d,e,i,k],n)=>`${n && inicial(defs[n-1][0])===inicial(t)?"":(n?"</div></section>":"")+"<section class=letra><h2>"+inicial(t)+"</h2><div>"}<details id="${t.replaceAll(" ","-")}" ${n?'':'open'}><summary>${t}</summary><article><p>${d}</p><p>${e.replace('whey','<i lang="en">whey</i>')}</p><a href="${article(i,k)}">${i===4?'Ler sobre a proteína do soro ↗':'Ler na reportagem ↗'}</a> ${i===4?(slugs.includes(marinada)?'<a href="artigo-'+marinada+'.html#tema3">Comparar com a proteólise →</a>':''):i>=6?'':'<a href="fichas.html#'+artes[fichas.findIndex(f=>f[5]===i)]+'">Ver ficha ilustrada →</a>'}</article></details>`.replace(/ <a href="fichas[^>]+>Comparar[^<]+<\/a>/,'')).join('')}</div></section></div><p id="vazio" hidden>Nenhum resultado. Tente “lentilha” ou “bolha”.</p>
<script>const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),items=[...document.querySelectorAll('details')];function show(){let term=decodeURIComponent(location.hash.slice(1));if(term){const el=document.getElementById(term.replaceAll(" ","-"));if(el){items.forEach(x=>{x.hidden=false;x.open=x===el});document.querySelector("input").value="";document.querySelector("#vazio").hidden=true;requestAnimationFrame(()=>el.scrollIntoView())}}}show();onhashchange=show;document.querySelector('input').oninput=e=>{let q=norm(e.target.value.trim());items.forEach((x,i)=>{x.hidden=!norm(x.textContent).includes(q);x.open=q?!x.hidden:i===0});document.querySelector('#vazio').hidden=items.some(x=>!x.hidden)}</script>`)

const alt=['Bocaiuvas no cacho e fruto em corte com polpa, caroço e amêndoa.','Ramo de lentilha com flores lilases, vagem aberta e sementes inteiras e partidas.','Taça de espumante com bolhas, rolha, gaiola de arame, uvas e folha de videira.']
page(1,`<div class="row"><h1>Fichas <i>ilustradas</i></h1><div class="tabs">${fichas.map(([nome],i)=>`<a href="#${artes[i]}">${nome}</a>`).join("")}</div></div>${fichas.map(([t,l,g,d,u,j,v],i)=>`<section class="ficha"><figure><a href="../img/${artes[i]}.png" title="Ampliar"><img src="../img/${artes[i]}.png" alt="${alt[i]}"></a></figure><article><small>Prancha ${['I','II','III'][i]} · ${g}</small><h2>${t}</h2><em lang="${i===2?'pt-BR':'la'}">${l}</em><p>${d}</p><p>${u}</p><a href="dicionario.html#${v}">${v} ↗</a><a href="${article(j)}">Ler reportagem →</a>${i?'':'<p><a href="enciclopedia.html">Conheça a farinha de Corumbá →</a></p>'}<details class="fontes"><summary>Fontes e notas da prancha</summary><p>${notes[i]}</p>${refs[i].map(([nome,url])=>`<a href="${url}" target="_blank" rel="noopener">${nome} ↗</a>`).join("")}</details></article></section>`).join('')}
<script>function select(){const links=[...document.querySelectorAll('.tabs a')],n=Math.max(0,links.findIndex(a=>a.hash===location.hash));links.forEach((a,i)=>{a.setAttribute('aria-current',i===n);document.querySelectorAll('.ficha')[i].hidden=i!==n})}onhashchange=select;select()</script>`)
page(2,`<div class="atlas"><small>Enciclopédia dos Sabores</small><h1>Cerrado <i>e</i> Pantanal</h1></div><section class="ficha regional"><div><img src="../img/pantanal.png" alt="Aquarela do Pantanal com palmeiras e uma garça à margem do rio."></div><article><small>Corumbá · Mato Grosso do Sul</small><h2>Bocaiuva</h2><em>Do cacho à farinha</em><p>Antes de virar bolo, a bocaiuva dá trabalho. É preciso separar do caroço a polpa que se agarra a ele em fibras douradas.</p><p>Na região de Corumbá, a Embrapa registrou como mulheres de Antônio Maria Coelho e da Colônia São Domingos produzem essa farinha artesanalmente.</p><a href="${article(3,4)}">Ler a história →</a><a href="fichas.html#bocaiuva">Ver a ficha ↗</a></article></section><details><summary>De onde vem a farinha?</summary><article><p>A farinha vem da polpa, chamada <a href="dicionario.html#Mesocarpo">mesocarpo</a>. A amêndoa fica protegida dentro do caroço.</p><a href="${article(3)}#fontes">Consultar as fontes da reportagem ↗</a></article></details>`)
}
