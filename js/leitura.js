(()=>{
  const get=id=>document.getElementById(id)
  const url=document.querySelector('link[rel=canonical]').href
  const links=[...document.querySelectorAll('.indice a[href^="#"]')]
  // A posição da tabela na página pode diferir da ordem dos atalhos.
  const byId=new Map(links.map(a=>[a.hash.slice(1),a]))
  const sections=[...document.querySelectorAll('article .text [id]')].filter(s=>byId.has(s.id))
  const ordered=sections.map(s=>byId.get(s.id))
  const details=document.querySelector('.indice details')
  const mobile=matchMedia('(max-width:850px)')
  const tools=document.querySelector('.ferramentas')
  function place(){(mobile.matches?get('fim-leitura'):details.parentElement).append(tools)}
  place()
  mobile.addEventListener('change',place)
  details.open=!mobile.matches
  mobile.addEventListener('change',()=>details.open=!mobile.matches)
  let active=-1
  function update(){
    const i=sections.findLastIndex(s=>s&&s.getBoundingClientRect().top<=145)
    if(active===i)return
    ordered[active]?.removeAttribute('aria-current')
    ordered[i]?.setAttribute('aria-current','location')
    active=i
  }
  addEventListener('scroll',update,{passive:true})
  addEventListener('resize',update)
  addEventListener('pageshow',update)
  addEventListener('load',update,true)
  update()
  const date=()=>new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'short',year:'numeric'}).replaceAll(' de ',' ')
  get('acesso').textContent=date()
  const share=method=>document.dispatchEvent(new CustomEvent('cea-share',{detail:method}))
  let timer
  async function copy(value,message){
    try{await navigator.clipboard.writeText(value)}
    catch{window.prompt('Selecione e copie o texto',value);return}
    if(value===url)share('copiar_link')
    get('aviso').textContent=message
    clearTimeout(timer)
    timer=setTimeout(()=>get('aviso').textContent='',2400)
  }
  get('copiar-link').onclick=()=>copy(url,'Link copiado')
  get('copiar-ref').onclick=()=>{
    get('acesso').textContent=date()
    copy(get('referencia').textContent,'Referência copiada')
  }
  if(navigator.share){
    get('partilhar').hidden=false
    get('partilhar').onclick=async()=>{
      try{await navigator.share({title:document.querySelector('h1').textContent,url});share('nativo')}
      catch(e){if(e.name!=='AbortError')get('copiar-link').click()}
    }
  }
})()
