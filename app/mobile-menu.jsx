import {Brand} from './brand';

const icons={
  home:'M3 11 12 3l9 8m-16-1v11h5v-7h4v7h5V10',
  recipes:'M3 12h15c0 5-3 8-7.5 8S3 17 3 12Zm8 0 7-8c1.8-2 4 .2 2.3 2L15 12M7 21h7',
  tips:'M9 18h6m-5 3h4M8 15a6 6 0 1 1 8 0l-1 3H9l-1-3ZM12 1v2M2 10h2m16 0h2M4 3l2 2m12 0 2-2',
  about:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-1-11h1v6m-2 0h4m-2-10h.01',
  heart:'M20.5 5.8a4.8 4.8 0 0 0-6.8 0L12 7.5l-1.7-1.7a4.8 4.8 0 0 0-6.8 6.8l8.5 8.5 8.5-8.5a4.8 4.8 0 0 0 0-6.8Z',
  pot:'M5 10h14l-1 9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2l-1-9ZM2 10h20M7 7h10m-7 0a2 2 0 0 1 4 0M10 3V1m4 2V1',
  arrow:'m9 5 7 7-7 7'
};
function MenuIcon({name}){
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>;
}
export default function MobileMenu({basePath,onFavorites,onRecipes}){
  const links=[['Início','#inicio','home'],['Receitas',basePath+'/receitas/','recipes'],['Dicas',basePath+'/dicas/','tips'],['Sobre',basePath+'/sobre/','about']];
  return <>
    <div className="sheet-handle" aria-hidden="true"/>
    <h2 className="sheet-brand" id="interaction-title"><Brand linked={false}/><span className="sr-only">Menu</span></h2>
    <div className="sheet-ornament" aria-hidden="true"><span/><MenuIcon name="heart"/><span/></div>
    <nav className="sheet-links" aria-label="Menu principal">
      {links.map(([label,href,icon],i)=>label==='Receitas'&&onRecipes?
        <button type="button" key={label} onClick={onRecipes}><MenuIcon name={icon}/><span>{label}</span><MenuIcon name="arrow"/></button>:
        <a className={i===0?'sheet-current':undefined} key={label} href={href}><MenuIcon name={icon}/><span>{label}</span><MenuIcon name="arrow"/></a>)}
      <button type="button" onClick={onFavorites}><MenuIcon name="heart"/><span>Favoritos</span><MenuIcon name="arrow"/></button>
    </nav>
    <div className="sheet-ornament sheet-end" aria-hidden="true"><span/><MenuIcon name="heart"/><span/></div>
  </>;
}
