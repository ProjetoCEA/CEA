const txt=(x,y,t,size=17)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="'+size+'">'+t+'</text>'
const path=d=>'<path d="'+d+'" stroke="currentColor" stroke-width="1.7" fill="none"/>'
function ring(n,doubles,labels,subs){
let p=(i,r=35)=>[90+Math.sin(i*2*Math.PI/n)*r,73-Math.cos(i*2*Math.PI/n)*r]
let d='M'+Array.from({length:n},(_,i)=>p(i)).join(' L')+' Z'
for(let i of doubles)d+=' M'+p(i,30)+' L'+p(i+1,30)
for(let [i] of subs)d+=' M'+p(i,37)+' L'+p(i,50)
return path(d)+labels.map(([i,s])=>'<circle cx="'+p(i)[0]+'" cy="'+p(i)[1]+'" r="10" fill="#fff4df"/>'+txt(...p(i),s)).join('')+subs.map(([i,s])=>txt(...p(i,63),s,14)).join('')
}
const note=(x,y,t,z=21)=>'<g font-style="italic" font-family="Georgia" fill="#743f1d">'+txt(x,y,t,z)+'</g>'
const link=(id,title,body)=>'<a href="https://pubchem.ncbi.nlm.nih.gov/compound/'+id+'" aria-label="'+title+'"><title>'+title+' · PubChem</title>'+body+'</a>'
const group=(x,y,body,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+body+'</g>'
const hair=d=>'<path stroke="#86532c" fill="none" stroke-width=".9" d="'+d+'"/>'
const plates={
1:note(320,291,'Dissociação do sal em água',24)+hair('M223 311 Q316 305 420 311')+link(5234,'Cloreto de sódio',txt(320,358,'NaCl (s)   →   Na⁺ (aq)  +  Cl⁻ (aq)',28)),
2:link(311,'Ácido cítrico',path('M76 336L120 362L164 336L208 362L252 336 M164 336V309 M164 336V370')+txt(44,330,'HOOC',21)+txt(284,330,'COOH',21)+txt(164,295,'OH',21)+txt(185,382,'COOH',20)+note(164,410,'Ácido cítrico'))+
link(176,'Ácido acético',path('M444 347L488 321L532 347 M485 323V292 M491 323V292')+txt(422,352,'H₃C',22)+txt(488,280,'O',22)+txt(550,352,'OH',22)+note(488,410,'Ácido acético')),
3:note(320,277,'Hidrólise da ligação peptídica',23)+txt(320,320,'R–C(=O)–NH–R′   +   H₂O',25)+txt(320,352,'↓',25)+txt(320,390,'R–COOH   +   H₂N–R′',25),
5:link(10975657,'D-ribose',group(84,251,txt(90,12,'CHO')+path('M90 24V130 M66 44H114 M66 76H114 M66 108H114')+[44,76,108].map(y=>txt(53,y,'H')+txt(132,y,'OH')).join('')+txt(90,141,'CH₂OH'),.94)+note(169,410,'D-ribose · forma aberta',19))+link(750,'Glicina',txt(465,332,'H₂N—CH₂—COOH',23)+note(465,410,'Glicina')),
6:link(460,'Guaiacol',group(14,252,ring(6,[0,2,4],[],[[0,'OH'],[1,'OCH₃']]))+note(104,405,'Guaiacol',19))+link(31252,'2,5-dimetilpirazina',group(230,252,ring(6,[0,2,4],[[0,'N'],[3,'N']],[[1,'CH₃'],[4,'H₃C']]))+note(320,405,'2,5-dimetilpirazina',19))+link(34286,'2-metil-3-furanotiol',group(446,252,ring(5,[1,3],[[0,'O']],[[1,'CH₃'],[2,'SH']]))+note(536,405,'2-metil-3-furanotiol',19))
}
export function atlas(s){
const i=s.imagem?.match(/quimica(\d)/)?.[1]
return plates[i]?'<svg class="atlas" viewBox="0 0 640 427" xmlns="http://www.w3.org/2000/svg">'+plates[i]+'</svg>':''
}
export const styles='.text figure:has(.atlas){position:relative}.text figure:has(.atlas) img{display:block;width:100%;height:auto}.text svg.atlas{position:absolute;inset:0;width:100%;height:100%;font-family:Georgia;fill:#49230e;color:#49230e}.text .atlas a{color:inherit;cursor:pointer;text-decoration:none!important}.atlas a:hover,.atlas a:focus{filter:drop-shadow(0 0 3px #e8b070)}'
