'use client';
import {useEffect,useState} from 'react';
import dynamic from 'next/dynamic';
import {local} from '../../seo';
const Stage=dynamic(()=>import('../../stage'),{ssr:false});
export default function Kitchen({recipe}){
  const [large,setLarge]=useState(false),[showModel,setShowModel]=useState(false);
  const [awake,setAwake]=useState(false);
  useEffect(()=>{
    let lock,cancelled=false;
    if(large&&navigator.wakeLock)navigator.wakeLock.request('screen').then(value=>{
      if(cancelled)return value.release();
      lock=value;setAwake(true);
      lock.addEventListener('release',()=>setAwake(false));
    }).catch(()=>{});
    return ()=>{cancelled=true;lock?.release().catch(()=>{});};
  },[large]);
  return <section className={'seo-kitchen'+(large?' is-large':'')}>
    <button type="button" className="seo-button" aria-pressed={large} onClick={()=>setLarge(!large)}>{large?'Sair do modo cozinha':'Modo Cozinha'}</button>
    {awake&&large&&<p role="status">Tela ativa enquanto o modo cozinha estiver aberto.</p>}
    {recipe.modeloGlbOpcional&&<><button type="button" className="seo-button" onClick={()=>setShowModel(!showModel)} aria-expanded={showModel}>{showModel?'Fechar visualização':'Ver prato em 3D'}</button>
      {showModel&&<Stage url={local(recipe.modeloGlbOpcional)} poster={recipe.imagem?local(recipe.imagem):undefined}/>}</>}
    <h2>Ingredientes</h2><ul className="seo-check">{recipe.ingredientes.map(item=><li key={item}><label><input type="checkbox"/><span>{item}</span></label></li>)}</ul>
    <h2>Modo de preparo</h2><ol className="seo-steps">{recipe.modoPreparo.map(step=><li key={step}>{step}</li>)}</ol>
  </section>;
}
