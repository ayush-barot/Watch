import type { WatchProduct } from '../types';
type Category = WatchProduct['category'];
export const series:Category[]=['Sport','Executive','Chronograph','Heritage','Tourbillon'];
const metals=['Stainless Steel','Rose Gold','Titanium','Ceramic'];
const tones=['#b7c2d0','#df9f76','#818a94','#41444e'];
const dials=['Atlantic','Claret','Obsidian','Pine','Copper','Glacier','Indigo','Mocha'];
const hues=['#215283','#812940','#303441','#146357','#aa6637','#618ea3','#514884','#614336'];
function art(i:number,category:Category,m:number,d:number,leather:boolean){
 const steel=tones[m],face=hues[d],sport=category==='Sport',classic=category==='Heritage',gold=m===1?'#ffdaae':'#f3e2bf';
 const repeat=(n:number,fn:(k:number)=>string)=>Array.from({length:n},(_,k)=>fn(k)).join('');
 const grad=(id:string,stops:string[],vert=false)=>'<linearGradient id="'+id+'" '+(vert?'x2="0" y2="1"':'')+'>'+stops.map((s,k)=>'<stop offset="'+k/(stops.length-1)+'" stop-color="'+s+'"/>').join('')+'</linearGradient>';
 const ring=(r:number,fill:string)=>'<circle r="'+r+'" fill="'+fill+'"/>';
 const link=leather?'<rect x="-50" y="-202" width="100" height="120" rx="9" fill="url(#hide)"/><path d="M-43 -198v100M43 -198v100" stroke="#d7b58d" stroke-dasharray="4 4"/>':repeat(7,k=>'<g transform="translate(0 '+(-202+k*17)+')"><rect x="-51" width="102" height="16.8" rx="3" fill="url(#metal)"/><rect x="-51" width="102" height="17" rx="3" fill="url(#bevel)" opacity=".64"/><rect x="-22" y="3" width="44" height="16" rx="2" fill="url(#bevel)" stroke="#1117"/><path d="M-24 1v16M24 1v16" stroke="#121721" stroke-width="2"/></g>');
 const sub=(x:number,y:number,r:number)=>'<g transform="translate('+x+' '+y+')">'+ring(r,gold)+ring(r-1,'#0b101b')+'<circle r="'+(r-4)+'" stroke="#c4b79c" stroke-width="3" stroke-dasharray=".8 2.4"/><path d="M0 3V-'+(r-6)+'" stroke="white" transform="rotate('+(i*33+x)+')"/></g>';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-128 -207 256 414" font-family="Georgia" text-anchor="middle">
 <defs>
 ${grad('metal',['#181d26',steel,'#fff',steel,'#555862',steel,'#fff',steel,'#141824'])}
 ${grad('bevel',['#10121a',steel,'#ffffff',steel,steel,'#242632','#080a10'],true)}
 ${grad('hide',['#100d0d',i%2?'#663d29':'#242531','#100e11'])}
 <radialGradient id="dial" cx=".37" cy=".24" r=".8"><stop stop-color="${face}"/><stop offset="1" stop-color="#050915"/></radialGradient>
 <g id="band">${link}<path d="M-70 -64L-61 -125H-50V-88H50V-125H61L70 -64Z" fill="url(#metal)"/></g>
 </defs>
 <use href="#band"/><use href="#band" transform="rotate(180)"/>
 <rect x="103" y="-13" width="18" height="26" rx="4" fill="url(#bevel)" stroke="#333"/><path d="M105 -11h15v22h-15Z" fill="none" stroke="#fff" stroke-dasharray="1 2"/>
 ${ring(109,'url(#metal)')}${ring(106,'url(#bevel)')}${ring(102,sport?'#0c1726':'url(#metal)')}
 ${sport?repeat(12,k=>'<text transform="rotate('+k*30+')" y="-91" fill="white" font-family="Arial" font-size="8">'+(k?k*5:'▼')+'</text>'):''}
 <g transform="scale(${sport?.92:1})">${ring(96,'#171a24')}${ring(94,'url(#bevel)')}${ring(91,'url(#dial)')}
 ${repeat(120,k=>'<path transform="rotate('+3*k+')" d="M0 0L1 -89H0Z" fill="white" opacity=".042"/>')}
 <circle r="86" fill="none" stroke="#fdf5df" stroke-width="4" stroke-dasharray="1 8.006"/>
 ${repeat(12,k=>'<g transform="rotate('+30*k+')" fill="'+gold+'">'+(classic?'<text y="-65" font-size="14">'+['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][k]+'</text>':sport&&k%3?'<circle cy="-74" r="4.6"/>':'<rect x="-3" y="-81" width="6" height="16" rx="1"/><path d="M0 -80v13" stroke="#fff"/>')+'</g>')}
 <g fill="${gold}"><text y="-44" font-size="10" letter-spacing="2">AURELIS</text><text y="-35" font-size="4.8" letter-spacing="1.2">AUTOMATIC</text></g>
 ${category==='Chronograph'?sub(-40,3,18)+sub(40,3,18)+sub(0,42,17):category==='Tourbillon'?sub(0,38,24)+'<circle cy="38" r="12" stroke="#dba767" stroke-width="6" stroke-dasharray="3 2" fill="none"/><path d="M-17 50L0 38L17 50M0 38V15" stroke="gold" stroke-width="2"/>':'<text y="44" fill="'+gold+'" font-size="7" letter-spacing="2">'+category.toUpperCase()+'</text><rect x="42" y="-6" width="16" height="12" fill="#eee"/><text x="50" y="3" font-size="9">'+(i+1)+'</text>'}
 <path d="M-45 -29L0 0L61 -37" fill="none" stroke="#080d16" stroke-width="9"/><path d="M-45 -29L0 0L61 -37" fill="none" stroke="${gold}" stroke-width="6"/><path d="M-42 -27L0 0L58 -35" fill="none" stroke="white" stroke-width="2"/>
 <path d="M0 17V-82" stroke="#e2a364" stroke-width="1.4" transform="rotate(${202+i*12})"/>${ring(5,'url(#metal)')}${ring(2,'#181921')}
 </g></svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const names='Mariner|Vesper|Monaco|Époque|Orion|Reef|Forma|Circuit|Florence|Solstice|Pelagic|Meridian|Paddock|Lucerne|Equinox|Fjord|Regent|Rally|Vienna|Celeste|Tidal|Alto'.split('|');
export function collection(original:WatchProduct[]):WatchProduct[]{
 const extra=names.map((name,k)=>{
 const category=series[k%5],m=(k+Math.floor(k/5)*2)%4,d=(k*3+Math.floor(k/5))%8;
 const leather=category==='Heritage'||(category!=='Sport'&&k%3===1);
 const strap=leather?(k%2?'Cognac leather':'Black leather'):'Link bracelet';
 const size=[42,38,43,36,40][k%5]+(Math.floor(k/5)%2);
 const reserve=48+12*(k%4);
 return {id:'atelier-'+k,slug:'aurelis-'+name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),brand:'AURELIS',name:'AURELIS '+name,category,
 price:[1850,1320,2450,1590,4300][k%5]+k*35,colors:[dials[d]],materials:[metals[m],strap],images:[art(k+8,category,m,d,leather)],model3D:'',
 description:'A '+size+' mm '+metals[m].toLowerCase()+' case frames the '+dials[d]+' sunray dial. '+['A marked bezel and luminous indices keep elapsed time in view.','Slim baton markers leave the centre of the dial open.','Three recessed counters trace the passing seconds, minutes and hours.','Roman numerals and a stitched strap recall early dress watches.','An open cage reveals the movement at six o’clock.'][k%5],
 specifications:{caseDiameter:size+' mm',caseThickness:(10+k%4)+'.2 mm',waterResistance:category==='Sport'?'300 m':'50 m',movement:'Automatic A-'+(310+k),powerReserve:reserve+' hours',crystal:'Sapphire',strapWidth:size>40?'22 mm':'20 mm'},
 features:[dials[d]+' sunray dial',strap,reserve+'-hour power reserve'],stock:4+k%8,featured:k<5,bestseller:k%4===0};
 });
 return [...original.map((p,i)=>({...p,images:[art(i,p.category,[0,3,1,0,2,1,1,0][i],[2,0,1,6,5,4,3,7][i],i===5)]})),...extra];
}