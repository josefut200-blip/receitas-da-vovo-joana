'use client';

import {useEffect,useState} from 'react';
import {Brand} from './brand';

const base=process.env.NEXT_PUBLIC_JOANA_BASE_PATH||'';
export default function BrandIntro(){
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    if(!motion.matches&&document.createElement('video').canPlayType('video/mp4'))setPlaying(true);
    const reduce=event=>{if(event.matches)setPlaying(false);};
    motion.addEventListener('change',reduce);
    return ()=>motion.removeEventListener('change',reduce);
  },[]);
  return <div className="brand-intro" aria-label="Abertura Receitas da Vovó Joana">
    {playing?<video autoPlay muted playsInline disablePictureInPicture preload="metadata"
      src={base+'/assets/brand/abertura-cozinha.mp4'} aria-hidden="true"
      onEnded={()=>setPlaying(false)} onError={()=>setPlaying(false)}/>
    :<Brand linked={false}/>}
  </div>;
}
