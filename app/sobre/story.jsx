'use client';

import {useEffect,useRef,useState} from 'react';
import {catalogEntries} from '../catalog';
import RecipeDetail from '../recipe-detail';
import {recipePhoto} from '../photo';
import {Brand} from '../brand';

const base=process.env.NEXT_PUBLIC_JOANA_BASE_PATH||'';
const featured=['bolo-de-fuba-cremoso','pudim-de-leite','pao-de-queijo-mineiro','feijao-preto-temperado']
  .map(slug=>catalogEntries.find(item=>item[6]===slug));
const normalize=value=>value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const nav=[
  ['Início',base+'/'],['Receitas',base+'/receitas/'],['Dicas',base+'/dicas/'],['Sobre','#historia']
];
function Icon({name}){
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name==='heart'?<path d="M20.8 4.6a5.1 5.1 0 0 0-7.2 0L12 6.2l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2l1.6 1.6L12 20.6l7.2-7.2 1.6-1.6a5.1 5.1 0 0 0 0-7.2Z"/>:
      name==='menu'?<path d="M3 6h18M3 12h18M3 18h18"/>:
      name==='pot'?<><path d="M4 10h16l-1 8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2l-1-8ZM2 10h20M8 7h8M10 7a2 2 0 0 1 4 0M9 3V2m6 1V2"/></>:
      <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>}
  </svg>;
}
function Navigation(){
  return <>{nav.map(([label,href])=><a key={label} href={href} aria-current={label==='Sobre'?'page':undefined}>{label}</a>)}</>;
}
export default function StoryPage(){
  const [panel,setPanel]=useState(null),[query,setQuery]=useState('');
  const [favorites,setFavorites]=useState([]);
  const dialog=useRef(null),trigger=useRef(null),menu=useRef(null),input=useRef(null);
  useEffect(()=>{
    try{
      const saved=JSON.parse(localStorage.getItem('joana-favoritos')||'[]');
      if(Array.isArray(saved))setFavorites(saved);
    }catch{}
  },[]);
  useEffect(()=>{
    if(!panel)return;
    if(!dialog.current.open)dialog.current.showModal();
    if(panel.kind==='search')input.current?.focus();
  },[panel]);
  function open(kind,entry){
    trigger.current=document.activeElement;
    setQuery('');
    setPanel({kind,entry});
  }
  function toggle(slug){
    const next=favorites.includes(slug)?favorites.filter(item=>item!==slug):[...favorites,slug];
    setFavorites(next);
    try{localStorage.setItem('joana-favoritos',JSON.stringify(next));}catch{}
  }
  const title=panel?.entry?.[0]||(panel?.kind==='search'?'Buscar receita':'Favoritos');
  const results=panel?.kind==='favorites'
    ?catalogEntries.filter(item=>favorites.includes(item[6]))
    :catalogEntries.filter(item=>normalize(item.slice(0,3).join(' ')).includes(normalize(query.trim())));
  return <div className="story-page">
    <a className="story-skip" href="#historia">Ir para o conteúdo</a>
    <header className="story-header">
      <div className="story-shell story-header-inner">
        <Brand className="story-brand-image"/>
        <nav className="story-desktop-nav" aria-label="Navegação principal"><Navigation/></nav>
        <div className="story-tools">
          <button className="story-search" type="button" onClick={()=>open('search')} aria-label="Buscar receita"><Icon name="search"/><span>Buscar receita…</span></button>
          <button type="button" className="story-icon" onClick={()=>open('favorites')} aria-label="Favoritos"><Icon name="heart"/></button>
          <details className="story-mobile" ref={menu} onKeyDown={event=>{if(event.key==='Escape'&&menu.current.open){menu.current.open=false;menu.current.querySelector('summary').focus();}}}>
            <summary className="story-icon" aria-label="Menu"><Icon name="menu"/></summary>
            <nav aria-label="Navegação móvel" onClick={()=>{menu.current.open=false;}}><Navigation/></nav>
          </details>
        </div>
      </div>
    </header>
    <main id="historia" tabIndex={-1} className="story-shell">
      <section className="story-intro" aria-labelledby="story-title">
        <div className="story-copy">
          <p className="story-kicker">Um caderno de capa gasta</p>
          <h1 id="story-title">Receita boa se <em>divide na mesa.</em></h1>
          <svg className="story-stroke" viewBox="0 0 380 32" preserveAspectRatio="none" aria-hidden="true"><path d="M3 26C104 1 252 1 345 18M347 17c-15-19 20-20 20-6 4-8 17-5 9 6l-12 12Z"/></svg>
          <p>O caderno da Vovó Joana tem manchas de gordura, anotações nas margens e receitas que alimentaram três gerações. Agora ele também é seu.</p>
          <blockquote>“Cozinhar é um jeito de dizer: fica mais um pouco.”</blockquote>
        </div>
        <figure className="story-portrait">
          <img src={base+'/ref/pc6.webp'} alt="Vovó Joana e sua neta preparando massa juntas na cozinha" width="1536" height="1024" fetchPriority="high"/>
        </figure>
      </section>
      <section className="story-paper" id="caderno" aria-labelledby="notebook-title">
        <div className="story-paper-head"><h2 id="notebook-title">Receitas do caderno</h2><p>Por aqui, cada receita vem com passo a passo, segredinho e a vontade de colocar todo mundo perto da mesa.</p></div>
        <ul className="story-grid">
          {featured.map(entry=><li key={entry[6]}><button type="button" className="story-card" onClick={()=>open('recipe',entry)}>
            <img src={recipePhoto(base,entry[3])} alt="" width="400" height="270" loading="lazy"/>
            <span>{entry[0]}</span><span aria-hidden="true">→</span>
          </button></li>)}
        </ul>
      </section>
      <section className="story-kitchen" aria-labelledby="kitchen-title">
        <p>Nossa cozinha</p><h2 id="kitchen-title">Feito em casa, com <em>calma e amor.</em></h2>
        <p>Este site reúne receitas caseiras, dicas simples e memórias de família para você cozinhar no seu ritmo.</p>
      </section>
      <section className="story-paper" aria-labelledby="criterios-title">
        <h2 id="criterios-title">Como as receitas são apresentadas</h2>
        <p>O caderno reúne preparos de família, com ingredientes em medidas caseiras e instruções em ordem. Quando o ponto do alimento importa, ele aparece no passo a passo. Os tempos são referências e podem mudar com o forno, a panela e o tamanho da porção.</p>
        <p>Use a <a href={base+'/contato/'}>página de contato</a> para apontar algo que mereça revisão.</p>
      </section>
    </main>
    <footer className="seo-footer"><Brand variant="monocromatica"/><nav aria-label="Rodapé"><a href={base+'/'}>Início</a><a href={base+'/receitas/'}>Receitas</a><a href={base+'/dicas/'}>Dicas</a><a href={base+'/sobre/'}>Sobre</a><a href={base+'/contato/'}>Contato</a><a href={base+'/privacidade/'}>Privacidade</a><a href={base+'/termos/'}>Termos</a></nav><p>Feito com amor e um pouquinho de manteiga.</p></footer>
    <dialog className={'story-dialog'+(panel?.entry?' recipe-dialog':'')} ref={dialog} aria-labelledby="story-dialog-title" onClose={()=>{setPanel(null);trigger.current?.focus({preventScroll:true});}}>
      <form method="dialog" className={panel?.entry?'recipe-close-form':undefined}><button className="story-icon story-close" aria-label="Fechar">×</button></form>
      {panel?.entry?<RecipeDetail key={panel.entry[6]} entry={panel.entry} basePath={base} headingId="story-dialog-title"
        favorite={favorites.includes(panel.entry[6])} onFavorite={()=>toggle(panel.entry[6])}/>:<>
        <h2 id="story-dialog-title">{title}</h2>
        {panel?.kind==='search'&&<label className="story-search-label">Nome ou categoria<input ref={input} type="search" value={query} onChange={event=>setQuery(event.target.value)}/></label>}
        {results.length?<ul className="story-results">{results.map(entry=><li key={entry[6]}><button type="button" onClick={()=>setPanel({kind:'recipe',entry})}>{entry[0]} <span>{entry[1]}</span></button></li>)}</ul>:<p>{panel?.kind==='favorites'?'Nenhuma receita salva ainda.':'Nenhuma receita encontrada.'}</p>}
      </>}
    </dialog>
  </div>;
}
