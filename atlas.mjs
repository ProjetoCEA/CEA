const txt=(x,y,t,size=17)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="'+size+'">'+t+'</text>'
const path=d=>'<path d="'+d+'" stroke="currentColor" stroke-width="1.7" fill="none"/>'
const note=(x,y,t,z=21)=>'<g font-style="italic" font-family="Georgia" fill="#743f1d">'+txt(x,y,t,z)+'</g>'
const link=(id,title,body)=>'<a href="https://pubchem.ncbi.nlm.nih.gov/compound/'+id+'" aria-label="'+title+'"><title>'+title+' · PubChem</title>'+body+'</a>'

const hair=d=>'<path stroke="#86532c" fill="none" stroke-width=".9" d="'+d+'"/>'
const plates={
1:note(320,291,'Dissociação do sal em água',24)+hair('M223 311 Q316 305 420 311')+link(5234,'Cloreto de sódio',txt(320,358,'NaCl (s)   →   Na⁺ (aq)  +  Cl⁻ (aq)',28)),
2:link(311,'Ácido cítrico',path('M76 336L120 362L164 336L208 362L252 336 M164 336V309 M164 336V370')+txt(44,330,'HOOC',21)+txt(284,330,'COOH',21)+txt(164,295,'OH',21)+txt(185,382,'COOH',20)+note(164,410,'Ácido cítrico'))+
link(176,'Ácido acético',path('M444 347L488 321L532 347 M485 323V292 M491 323V292')+txt(422,352,'H₃C',22)+txt(488,280,'O',22)+txt(550,352,'OH',22)+note(488,410,'Ácido acético')),
3:note(320,277,'Hidrólise da ligação peptídica',23)+txt(320,320,'R–C(=O)–NH–R′   +   H₂O',25)+txt(320,352,'↓',25)+txt(320,390,'R–COOH   +   H₂N–R′',25),


}
export function atlas(s){
const i=s.imagem?.match(/quimica(\d)/)?.[1]
return plates[i]?'<svg class="atlas" viewBox="0 0 640 427" xmlns="http://www.w3.org/2000/svg">'+plates[i]+'</svg>':''
}
export const styles='.text figure:has(.atlas){position:relative}.text figure:has(.atlas) img{display:block;width:100%;height:auto}.text svg.atlas{position:absolute;inset:0;width:100%;height:100%;font-family:Georgia;fill:#49230e;color:#49230e}.text .atlas a{color:inherit;cursor:pointer;text-decoration:none!important}.atlas a:hover,.atlas a:focus{filter:drop-shadow(0 0 3px #e8b070)}'
