import './recipe-detail.css';
import {preparation} from './catalog';
import {recipePhoto} from './photo';
import {ingredients,feijoadaSteps} from '../data/ingredientes';
import {Brand} from './brand';


export default function RecipeDetail({entry,basePath,favorite,onFavorite,onBack,headingId,media}){
  const [name,category,description,photo,time,difficulty,slug]=entry;
  const steps=slug==='feijoada-de-sabado'?feijoadaSteps:preparation[slug];
  return <article className="recipe-detail">
    <div className="recipe-print-brand"><Brand variant="monocromatica" linked={false}/></div>
    <header className="recipe-cover">
      {media||<img src={recipePhoto(basePath,photo)} alt={name} width="960" height="640"/>}
      {onBack&&<button type="button" className="recipe-back" onClick={onBack}>← Voltar à lista</button>}
      <div className="recipe-cover-copy">
        <p className="recipe-category">{category}</p>
        <h2 id={headingId}>{name}</h2><p>{description}</p>
      </div>
    </header>
    <dl className="recipe-facts">
      <div><dt>Tempo de preparo</dt><dd>{time}</dd></div>
      <div><dt>Dificuldade</dt><dd>{difficulty}</dd></div>
    </dl>
    <section className="recipe-content" aria-labelledby={headingId+'-ingredients'}>
      <h3 id={headingId+'-ingredients'}>Ingredientes</h3>
      <ul className="recipe-checklist">{ingredients[slug]?.map(item=><li key={item}><label><input type="checkbox"/><span>{item}</span></label></li>)}</ul>
    </section>
    <section className="recipe-content" aria-labelledby={headingId+'-steps'}>
      <h3 id={headingId+'-steps'}>Modo de preparo</h3>
      <ol className="recipe-steps">{steps?.map((step,index)=><li key={step}><span aria-hidden="true">{index+1}</span><p>{step}</p></li>)}</ol>
    </section>
    <footer className="recipe-detail-footer">
      <button type="button" className="recipe-favorite" aria-pressed={favorite} onClick={onFavorite}>{favorite?'♥ Remover dos favoritos':'♡ Salvar nos favoritos'}</button>
      <button type="button" className="recipe-print" onClick={()=>window.print()}>Imprimir receita</button>
    </footer>
  </article>;
}
