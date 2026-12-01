'use client';
import {useEffect,useRef,useState} from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {desktop,mobile,featured,aboutDesktop,aboutMobile} from './references';
import {catalogEntries} from './catalog';
import MobileMenu from './mobile-menu';
import RecipeDetail from './recipe-detail';
import {recipePhoto} from './photo';
import {Brand} from './brand';
import BrandIntro from './brand-intro';

const Stage=dynamic(()=>import('./stage'),{ssr:false});
const basePath=process.env.NEXT_PUBLIC_JOANA_BASE_PATH || '';
const models={
  'feijoada-de-sabado':process.env.NEXT_PUBLIC_FEIJOADA_GLB,
  'pudim-de-leite':process.env.NEXT_PUBLIC_PUDIM_GLB||process.env.NEXT_PUBLIC_PRODUCT_GLB,
  'coxinha-de-frango':process.env.NEXT_PUBLIC_COXINHA_GLB,
  'pao-de-queijo-mineiro':process.env.NEXT_PUBLIC_PAO_GLB
};
const dimensions={
  d:[[1672,941],[1672,941],[1672,941],[1672,941],[1752,897],[1536,1024],[1536,1024]],
  m:[[941,1672],[941,1672],[1024,1536],[1024,1536],[1024,1536],[887,1774],[1024,1536]]
};
const emptyImage='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"/%3E';
const repeatedHeader={d:[74,98,105,98,100,93],m:[138,124,125,123,145,108]};
const repeatedPreview={d:[304,0,0,0,0,228],m:[185,0,0,0,0,435]};
const messages={
  note:['Escalde o polvilho antes de misturar os outros ingredientes.','Uma pitada de sal realça o sabor dos doces.','Deixe o feijão de molho antes de cozinhar.'],
  tip:['Leite fervendo sobre o polvilho deixa o pão de queijo elástico por dentro e crocante por fora.','Lave, seque no fogo e passe uma fina camada de óleo.','Oito horas de molho encurtam o cozimento e deixam o grão mais macio.']
};
const normalize=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const categoryCovers={
  'Pratos de Panela':'feijoada.jpg','Salgados':'coxinha.jpg','Sopas & Caldos':'canja.jpg',
  'Bolos':'bolo-chocolate.jpg','Doces':'pudim.jpg','Pães':'pao-de-queijo.jpg',
  'Natal':catalogEntries.find(entry=>entry[1]==='Natal')?.[3]
};
function Frames({items,prefix,open,standalone}){
  const stats=[['RECEITAS',catalogEntries.length],['CATEGORIAS',new Set(catalogEntries.map(entry=>entry[1])).size],['GERAÇÕES',3]];
  return <div className={'frames '+prefix}>
    {items.map(({id,title,index,spots})=>{
      const [width,height]=dimensions[prefix][index];
      const cropTop=standalone?0:(repeatedHeader[prefix][index]||0);
      const cropBottom=standalone?0:(repeatedPreview[prefix][index]||0);
      const visibleSpots=spots.filter(({box:[,top,,boxHeight]})=>top*height/100>=cropTop&&(top+boxHeight)*height/100<=height-cropBottom);
      return <section key={id} id={prefix+'-'+id} className="frame" aria-label={title} style={{'--frame-ratio':width+'/'+(height-cropTop-cropBottom)}}>
      <div className="frame-art" style={{marginTop:-(cropTop/width*100)+'%',marginBottom:-(cropBottom/width*100)+'%'}}>
      <picture>
        <source media={prefix==='m'?'(max-width: 700px)':'(width > 700px)'} srcSet={basePath+'/ref/'+(prefix==='d'?'pc':prefix)+index+'.webp'}/>
        <img src={emptyImage} width={dimensions[prefix][index][0]} height={dimensions[prefix][index][1]}
          alt={title} loading={index===0?'eager':'lazy'} fetchPriority={index===0?'high':'auto'} decoding="async"/>
      </picture>
      {!standalone&&id==='inicio'&&<div className={'live-stats '+prefix} aria-label="Resumo do site">
        {stats.map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}
        {prefix==='m'&&<div><span>DICAS</span><strong>+30</strong></div>}
      </div>}
      {visibleSpots.map(({label,action,href,box:[x,y,w,h]})=>{
        const props={className:'hotspot','aria-label':label,style:{left:x+'%',top:y+'%',width:w+'%',height:h+'%'}};
        return href?<a key={label} {...props} href={href.startsWith('@')?basePath+href.slice(1):href}/>:<button key={label} {...props} type="button" onClick={()=>open(action,label)}/>;
      })}
      </div>
    </section>;})}
  </div>;
}
export default function Page({standalone=false}){
  const root=useRef(null), dialog=useRef(null), opener=useRef(null), searchInput=useRef(null), resultsScroll=useRef(0);
  const [panel,setPanel]=useState(null),[query,setQuery]=useState(''),[minutes,setMinutes]=useState(25);
  const [returnPanel,setReturnPanel]=useState(null);
  const [seconds,setSeconds]=useState(1500),[deadline,setDeadline]=useState(null),[status,setStatus]=useState('');
  const [favorites,setFavorites]=useState([]);
  useEffect(()=>{
    try { const saved=JSON.parse(localStorage.getItem('joana-favoritos')||'[]'); if(Array.isArray(saved))setFavorites(saved); } catch {}
  },[]);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add({desktop:'(width > 700px)',mobile:'(max-width: 700px)',reduce:'(prefers-reduced-motion: reduce)'},({conditions})=>{
      if(conditions.reduce)return;
      const lenis=new Lenis({autoRaf:false,anchors:false});
      const tick=t=>lenis.raf(t*1000);
      lenis.on('scroll',ScrollTrigger.update);
      gsap.ticker.add(tick);
      for(const frame of root.current.querySelectorAll('.frame:not(:first-child)')){
        if(!frame.getClientRects().length)continue;
        gsap.fromTo(frame,{opacity:.94},{opacity:1,ease:'none',scrollTrigger:{
          trigger:frame,start:'top bottom',end:'top 65%',scrub:.35,invalidateOnRefresh:true
        }});
      }
      const move=e=>{
        const hit=e.target.closest?.('.hotspot');
        if(e.pointerType!=='mouse'||!hit)return;
        const rect=hit.getBoundingClientRect();
        gsap.to(hit,{x:(e.clientX-rect.left-rect.width/2)*.04,y:(e.clientY-rect.top-rect.height/2)*.04,duration:.22,overwrite:true});
      };
      const reset=e=>{const hit=e.target.closest?.('.hotspot');if(hit)gsap.to(hit,{x:0,y:0,duration:.25,overwrite:true});};
      document.addEventListener('pointermove',move);
      document.addEventListener('pointerout',reset);
      return ()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerout',reset);gsap.ticker.remove(tick);lenis.destroy();};
    });
    return ()=>media.revert();
  },[]);
  useEffect(()=>{
    if(!deadline)return;
    const tick=()=>{
      const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
      setSeconds(left);
      if(!left){setDeadline(null);setStatus('O tempo terminou.');}
    };
    tick();
    const timer=setInterval(tick,250);
    return ()=>clearInterval(timer);
  },[deadline]);
  useEffect(()=>{
    if(!panel)return;
    if(!dialog.current.open)dialog.current.showModal();
    const frame=requestAnimationFrame(()=>{
      dialog.current.scrollTop=panel.restore?resultsScroll.current:0;
      if(panel.kind==='search'&&matchMedia('(pointer:fine)').matches)searchInput.current?.focus({preventScroll:true});
    });
    return ()=>cancelAnimationFrame(frame);
  },[panel]);
  function open(action,label){
    opener.current=document.activeElement;
    setQuery('');setStatus('');setReturnPanel(null);
    const [kind,...rest]=action.split(':');
    const value=rest.join(':');
    if(kind==='save'){
      const slug=featured[Number(value)][1];
      toggleFavorite(slug);
      setPanel({kind:'favorites',label:'Favoritos'});
      return;
    }
    if(kind==='start')setDeadline(Date.now()+(seconds||minutes*60)*1000);
    if(kind==='reset'){setDeadline(null);setSeconds(minutes*60);}
    setPanel({kind:['start','reset'].includes(kind)?'timer':kind,value,label});
  }
  function toggleFavorite(slug){
    const next=favorites.includes(slug)?favorites.filter(item=>item!==slug):[...favorites,slug];
    setFavorites(next);
    try { localStorage.setItem('joana-favoritos',JSON.stringify(next)); } catch {}
  }
  function showRecipe(entry){
    resultsScroll.current=dialog.current.scrollTop;
    setReturnPanel(panel);
    setPanel({kind:'detail',value:entry[6],label:entry[0]});
  }
  function jump(e){
    const href=e.target.closest('a')?.getAttribute('href');
    if(!href?.startsWith('#'))return;
    const prefix=matchMedia('(max-width: 700px)').matches?'m':'d';
    if(standalone){
      e.preventDefault();
      if(href==='#sobre')return;
      window.location.assign(basePath+'/#'+prefix+'-'+href.slice(1));
      return;
    }
    const target=document.getElementById(prefix+'-'+href.slice(1))||(href==='#carta'?document.getElementById('m-dicas'):null);
    if(!target)return;
    e.preventDefault();
    if(dialog.current.open)dialog.current.close();
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  const search=catalogEntries.filter(entry=>normalize(entry.slice(0,3).join(' ')).includes(normalize(query.trim())));
  const recipeLinks=list=>list.length?<ul className="recipe-choices">{list.map(entry=><li key={entry[6]}>
    <button type="button" onClick={()=>showRecipe(entry)}>
      <img src={recipePhoto(basePath,entry[3])} alt="" width="160" height="96" loading="lazy"/>
      <span>{entry[0]}</span>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
  </li>)}</ul>:<p>Nenhuma receita encontrada.</p>;
  const selectedSlug=panel?.kind==='recipe'?featured[Number(panel.value)]?.[1]:panel?.kind==='detail'?panel.value:null;
  const selected=catalogEntries.find(entry=>entry[6]===selectedSlug);
  const model=selected?models[selected[6]]:null;
  return <main ref={root} onClick={jump}>
    <h1 className="sr-only">Receitas da Vovó Joana</h1>
    {!standalone&&<header className="brand-header">
      <Brand/>
      <nav aria-label="Navegação principal">
        <a href="#inicio">Início</a><a href={basePath+'/receitas/'}>Receitas</a>
        <a href={basePath+'/dicas/'}>Dicas</a><a href={basePath+'/sobre/'}>Sobre</a>
      </nav>
      <div className="brand-tools">
        <button type="button" aria-label="Buscar receita" onClick={()=>open('search','Buscar receita')}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg></button>
        <button type="button" className="brand-favorites" aria-label="Favoritos" onClick={()=>open('favorites','Favoritos')}>♡</button>
        <button type="button" className="brand-menu" aria-label="Abrir menu" onClick={()=>open('menu','Menu')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
      </div>
    </header>}
    {!standalone&&<BrandIntro/>}
    <Frames items={standalone?aboutDesktop:desktop} prefix="d" open={open} standalone={standalone}/>
    <Frames items={standalone?aboutMobile:mobile} prefix="m" open={open} standalone={standalone}/>
    {!standalone&&<footer className="brand-footer"><Brand variant="monocromatica"/><nav aria-label="Rodapé"><a href="#inicio">Início</a><a href={basePath+'/receitas/'}>Receitas</a><a href={basePath+'/dicas/'}>Dicas</a><a href={basePath+'/sobre/'}>Sobre</a></nav><p>© 2026 Receitas da Vovó Joana</p><p>Feito com amor e um pouquinho de manteiga.</p></footer>}
    {!standalone&&<p className="sr-only">Explore receitas caseiras de família, de feijoada de sábado e pão de queijo mineiro a pudim de leite condensado, com listas de ingredientes e modo de preparo.</p>}
    <dialog className={'interaction'+(panel?.kind==='menu'?' menu-sheet':selected?' recipe-dialog':panel?.kind==='search'?' quick-catalog':panel?.kind==='category'?' category-dialog':'')} ref={dialog} onClick={event=>{if(event.target===dialog.current){const bounds=dialog.current.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.current.close();}}} onClose={()=>{setPanel(null);setReturnPanel(null);opener.current?.focus({preventScroll:true});}} aria-labelledby="interaction-title">
      <form method="dialog" className={selected?'recipe-close-form':undefined}><button className="close" aria-label="Fechar">×</button></form>
      {panel?.kind==='menu'
        ? <MobileMenu basePath={basePath} onFavorites={()=>setPanel({kind:'favorites',label:'Favoritos'})}/>
        : panel?.kind==='category'?<header className="category-dialog-cover">
          <h2 id="interaction-title">{panel.label}</h2>
          <img src={recipePhoto(basePath,categoryCovers[panel.value])} width="240" height="180" alt=""/>
        </header>: !selected&&<h2 id="interaction-title">{panel?.kind==='search'?<>Ver todas as <strong>Receitas</strong></>:panel?.label}</h2>}
      {panel?.kind==='search'&&<>
        <label className="quick-search">
          <span className="sr-only">Buscar receita</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.3"/><path d="m15 15 6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"/></svg>
          <input ref={searchInput} type="search" placeholder="Buscar receita..." value={query} onChange={e=>setQuery(e.target.value)}/>
        </label>
        <p className="quick-count" role="status">{search.length===1?'1 receita':search.length+' receitas'}</p>
        {recipeLinks(search)}
      </>}
      {panel?.kind==='favorites'&&recipeLinks(catalogEntries.filter(entry=>favorites.includes(entry[6])))}
      {selected&&<RecipeDetail key={selected[6]} entry={selected} basePath={basePath} headingId="interaction-title" onBack={returnPanel?()=>setPanel({...returnPanel,restore:true}):undefined}
        favorite={favorites.includes(selected[6])} onFavorite={()=>toggleFavorite(selected[6])}
        media={model?<Stage url={model} poster={recipePhoto(basePath,selected[3])}/>:null}/>}
      {panel?.kind==='category'&&recipeLinks(catalogEntries.filter(entry=>entry[1]===panel.value))}
      {['tip','note'].includes(panel?.kind)&&<p>{messages[panel.kind][Number(panel.value)]}</p>}
      {panel?.kind==='timer'&&<>
        <label>Minutos <input type="range" min="1" max="60" value={minutes} disabled={Boolean(deadline)} onChange={e=>{setMinutes(+e.target.value);setSeconds(+e.target.value*60);}}/></label>
        <output className="time">{String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</output>
        <button type="button" onClick={()=>deadline?setDeadline(null):setDeadline(Date.now()+(seconds||minutes*60)*1000)}>{deadline?'Pausar':'Começar'}</button>
        <button type="button" onClick={()=>{setDeadline(null);setSeconds(minutes*60);setStatus('');}}>Recomeçar</button>
      </>}
      {panel?.kind==='letter'&&<form onSubmit={e=>{e.preventDefault();setStatus('O envio da carta ainda não está conectado.');}}>
        <Brand linked={false}/>
        <label>Seu nome (opcional)<input autoComplete="name" name="nome"/></label>
        <label>Seu e-mail<input type="email" autoComplete="email" required name="email"/></label>
        <button type="submit">Quero receber</button>
      </form>}
      <p role="status">{status}</p>
    </dialog>
  </main>;
}

