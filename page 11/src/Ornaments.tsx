import React from 'react'

// Repeating cutouts inspired by the carved timber galleries of Old Tbilisi.
export function Lace(){
 return <svg className="lace" width="100%" height="42" aria-hidden="true">
  <defs><pattern id="wood" width="76" height="42" patternUnits="userSpaceOnUse">
   <g stroke="currentColor" fill="none" strokeWidth="1.25">
    <path d="M0 0H76M0 4H76M0 10H76M0 38V10H76V38C73 38 72 33 72 29Q62 31 63 23Q54 26 54 19Q46 22 38 13Q30 22 22 19Q22 26 13 23Q14 31 4 29Q4 36 0 38ZM5 11v12q8 0 8-12m50 0q0 12 8 12V11"/>
    {Array.from({length:10},(_,i)=><path key={i} d={'M'+i*7.6+' 7l3.8-3 3.8 3-3.8 3z'}/>)}
    <path d="M30 13Q22 19 17 13M46 13Q54 19 59 13"/>
    <circle cx="0" cy="39" r="2"/><circle cx="76" cy="39" r="2"/>
   </g></pattern></defs>
  <rect width="100%" height="100%" fill="url(#wood)"/>
 </svg>
}
export function City(){
 return <svg viewBox="0 0 900 210" preserveAspectRatio="xMinYMax meet" className="city" aria-hidden="true">
 <defs>
 <pattern id="rail" width="8" height="10" patternUnits="userSpaceOnUse"><path d="M0 5L4 0L8 5L4 10Z"/></pattern>
 <g id="house">
 <path d="M0 93V20L46 0l46 20v73zM-4 20H96M0 24H92M0 63H92M0 66H92"/>
 <path d="M0 50H92V60H0Z" fill="url(#rail)"/>
 {[0,1,2,3].map(i=><path key={i} transform={'translate('+i*23+' 0)'} d="M1 51V36q10-21 21 0v15M6 50V35h11v15M6 92V73h11v19M11 35v15m0 23v19M0 24v39"/>)}
 </g>
 </defs>
 <path d="M0 66Q40 71 86 103L183 76L259 111L432 60L545 90L617 80L807 161M0 45L57 60L172 107L315 79L536 113L768 153"/>
 <path d="M52 61V26l9-8 8 8v35M60 19V9m-5 5h10M338 76V51h12v16h20V56h12v11h19V44h18v18h10V48h16v18"/>
 <path d="M171 184v-54l38-15V76l18-48 19 48v39l37 15v54M202 76h50M205 80h44M226 28V14m-7 7h14M217 110V87h5v23m11 0V87h5v23M162 131l65-26 62 26M203 172v-29q24-35 48 0v29"/>
 <g fill="#123a38">{[[0,86],[95,124],[275,132],[371,95],[469,133],[564,149],[660,167],[757,194]].map(([x,y])=><use key={x} href="#house" x={x} y={y}/>)}</g>
 <path d="M0 175l70-28 122 46 128-30 145 28 108-18 112 37H0Z" fill="#123a38"/>
 </svg>
}
export function Stamp(){
 return <svg className="stamp" viewBox="0 0 112 112" aria-hidden="true">
 <defs><path id="ring" d="M56 56m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"/></defs>
 <circle cx="56" cy="56" r="52"/><circle cx="56" cy="56" r="33"/>
 <text><textPath href="#ring" textLength="238">TBILISI ✦ GEORGIA ✦ TBILISI ✦ GEORGIA ✦ </textPath></text>
 <path d="M34 69h44M40 68V52l10-5v-9l6-12 6 12v9l10 5v16M48 39h16M37 53l19-9 19 9M52 68v-9q4-7 8 0v9M56 28v-6m-3 3h6"/>
 </svg>
}
