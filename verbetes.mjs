const carne='carne-na-churrasqueira-reacao-de-maillard'
const molho='marinada-de-um-dia-para-o-outro'
export const verbetes=[
['Açúcares redutores','Açúcares capazes de doar elétrons em certas reações químicas. A glicose e a ribose são exemplos. Na forma aberta, elas apresentam um grupo carbonila que pode reagir com grupos amino.','A ribose presente no músculo participa da formação de aromas quando a carne doura na grelha.',carne,1],
['Compostos voláteis','Substâncias que passam com facilidade para o ar nas condições consideradas. Algumas são percebidas pelo olfato mesmo em pequenas quantidades.','No churrasco, o guaiacol da fumaça contribui para o aroma defumado. Ao mastigar, parte desses compostos chega ao nariz pela parte de trás da boca.',carne,2],
['Difusão','Movimento aleatório de partículas que, em uma mistura simples, resulta em transporte líquido da região mais concentrada para a menos concentrada.','Na marinada, os íons do sal se espalham pelo tecido. Em uma fatia fina, o caminho até o centro é mais curto.',molho,1],
['Enzimas proteolíticas','Também chamadas de proteases, são enzimas que aceleram a quebra de ligações peptídicas com a participação da água.','A papaína do látex do mamão verde e as proteases do abacaxi podem amaciar a carne. Uma exposição prolongada pode deixar a superfície pastosa.',molho,3],
['Mioglobina','Proteína muscular que contém ferro e se liga ao oxigênio. Seu estado químico influencia a cor da carne.','Dois bifes podem apresentar tons diferentes de rosa mesmo quando chegam à mesma temperatura interna. A cor, sozinha, não é um teste de segurança.',carne,3],
['Proteólise','Quebra de ligações peptídicas que divide uma proteína em fragmentos menores. Na desnaturação, a proteína pode mudar de forma sem que sua cadeia seja cortada.','Ao marinar carne com abacaxi fresco, a ação das enzimas sobre as proteínas pode diminuir a resistência das fibras à mastigação.',molho,3],
['Reação de Maillard','Conjunto de reações entre grupos carbonila, como os de açúcares redutores, e grupos amino. Pode gerar aromas e pigmentos marrons.','Quando a superfície do bife perde umidade e aquece, essas reações se aceleram. Elas ajudam a explicar o cheiro de assado mesmo numa frigideira sem carvão.',carne,1]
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
