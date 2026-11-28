import {Brand} from './brand';
import {local} from './seo';
export const editorialLinks=[['Início','/'],['Receitas','/receitas/'],['Dicas','/dicas/'],['Sobre','/sobre/'],['Contato','/contato/'],['Privacidade','/privacidade/'],['Termos','/termos/']];
export function Editorial({children}){
  return <div className="seo-editorial">
    <a className="sr-only seo-skip" href="#conteudo">Ir para o conteúdo</a>
    <header className="seo-header"><Brand/><nav aria-label="Navegação principal">{editorialLinks.slice(0,5).map(([label,path])=><a key={path} href={local(path)}>{label}</a>)}</nav></header>
    <main id="conteudo" className="seo-main">{children}</main>
    <footer className="seo-footer"><Brand variant="monocromatica"/><nav aria-label="Rodapé">{editorialLinks.map(([label,path])=><a key={path} href={local(path)}>{label}</a>)}</nav><p>Feito com amor e um pouquinho de manteiga.</p></footer>
  </div>;
}
export function RecipeCards({entries}){
  return <ul className="seo-cards">{entries.map(recipe=><li key={recipe.slug}><a href={local('/receitas/'+recipe.slug+'/')}>
    {recipe.imagem&&<img src={local(recipe.imagem)} alt="" width="540" height="360" loading="lazy"/>}
    <div><p className="seo-label">{recipe.categoria} · {recipe.tempoTotalLegivel}</p><h2>{recipe.titulo}</h2><p>{recipe.subtituloAfetivo}</p></div>
  </a></li>)}</ul>;
}
