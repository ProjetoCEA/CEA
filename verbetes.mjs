const molho='marinada-de-um-dia-para-o-outro'
export const verbetes=[
['Difusão','Movimento aleatório de partículas que, em uma mistura simples, resulta em transporte líquido da região mais concentrada para a menos concentrada.','Na marinada, os íons do sal se espalham pelo tecido. Em uma fatia fina, o caminho até o centro é mais curto.',molho,1],
['Enzimas proteolíticas','Também chamadas de proteases, são enzimas que aceleram a quebra de ligações peptídicas com a participação da água.','A papaína do látex do mamão verde e as proteases do abacaxi podem amaciar a carne. Uma exposição prolongada pode deixar a superfície pastosa.',molho,3],
['Proteólise','Quebra de ligações peptídicas que divide uma proteína em fragmentos menores. Na desnaturação, a proteína pode mudar de forma sem que sua cadeia seja cortada.','Ao marinar carne com abacaxi fresco, a ação das enzimas sobre as proteínas pode diminuir a resistência das fibras à mastigação.',molho,3],
]
export function integrar(a){
 const termos=verbetes.filter(v=>v[3]===a.slug).map(v=>[v[0],v[0],v[4]])
 if(a.slug===molho)termos.push(['Desnaturação','desnaturação proteica',3])
 const usados=new Set()
 return (html,i)=>{
  for(const [id,nome,k] of termos){
   if(k!==i||usados.has(id))continue
   html=html.replace(new RegExp(nome,'iu'),t=>{
    usados.add(id)
    return '<a class="verbete" title="Consultar no Dicionário dos Alimentos" href="dicionario.html#'+encodeURIComponent(id.replaceAll(' ','-'))+'">'+t+'</a>'
   })
  }
  return html
 }
}
