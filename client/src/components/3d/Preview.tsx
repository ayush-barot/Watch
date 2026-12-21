import type { WatchModelProps } from './WatchModel';
export const supports3D = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
})();
export function Preview({caseMaterial='Stainless Steel',strapType='Metal Bracelet',dialColor='Onyx Black'}: Pick<WatchModelProps,'caseMaterial'|'strapType'|'dialColor'>) {
 const metal = {'Stainless Steel':'#d1d5db',Titanium:'#808994','Rose Gold':'#e6ad88','Black DLC':'#33363b'}[caseMaterial];
 const strap = {'Metal Bracelet':metal,'Brown Leather':'#78482f','Black Leather':'#282428',Rubber:'#151515'}[strapType];
 const face = {'Onyx Black':'#101114','Sunburst Silver':'#ddd','Emerald Green':'#075449','Midnight Blue':'#142d52'}[dialColor];
 const ink = face==='#ddd'?'#222':'#fff1ce';
 return <svg role="img" aria-label={['2D watch preview',caseMaterial,strapType,dialColor].join(', ')} className="absolute inset-0 w-full h-full" viewBox="-170 -205 340 410">
 <g transform="rotate(16)">
 <rect x="-55" y="-195" width="110" height="390" rx="20" fill={strap} stroke="#888"/>
 {Array.from({length:23},(_,i)=><path key={i} d={'M-54 '+(i*16-176)+'h108'} stroke="black" opacity={strapType==='Metal Bracelet'?.42:.05}/>)}
 <rect x="103" y="-12" width="20" height="24" rx="4" fill={metal}/>
 <circle r="111" fill={metal} stroke="#aaa"/><circle r="101" fill={face} stroke="#333" strokeWidth="5"/>
 <g stroke={ink}>{Array.from({length:60},(_,i)=><path key={i} d={i%5?'M0 -94v4':'M0 -94v14'} strokeWidth={i%5?1:4} transform={'rotate('+i*6+')'}/>)}
 <path d="M-49 -29L0 0L65 -38" fill="none" strokeWidth="5"/><path d="M6 -14L-33 75" stroke="#cc8844"/></g>
 <circle r="5" fill={metal}/><text y="-49" textAnchor="middle" fill={ink} fontSize="10" letterSpacing="2">AURELIS</text>
 </g></svg>
}
