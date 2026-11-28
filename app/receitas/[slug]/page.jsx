import {notFound} from 'next/navigation';
import {receitas,categorias} from '../../../data/receitas';
import {Editorial} from '../../editorial';
import {absolute,local,metadataFor} from '../../seo';
import Kitchen from './kitchen';

export const dynamicParams=false;
export function generateStaticParams(){return receitas.map(({slug})=>({slug}));}
const find=slug=>receitas.find(r=>r.slug===slug);
export async function generateMetadata({params}){
  const r=find((await params).slug);
  if(!r)return {};
  return metadataFor(r.titulo,r.subtituloAfetivo+' Confira os ingredientes e o passo a passo.', '/receitas/'+r.slug+'/',r.imagem);
}
export default async function Recipe({params}){
  const r=find((await params).slug);
  if(!r)notFound();
  const category=categorias.find(c=>c.titulo===r.categoria);
  const schema=r.imagem?{
    '@context':'https://schema.org','@type':'Recipe',name:r.titulo,description:r.subtituloAfetivo,
    url:absolute('/receitas/'+r.slug+'/'),image:[absolute(r.imagem)],author:{'@type':'Person',name:'Vovó Joana'},
    recipeCategory:r.categoria,totalTime:r.tempoTotalISO,prepTime:r.tempoPreparoISO||undefined,
    cookTime:r.tempoCozimentoISO||undefined,recipeYield:r.rendimento||undefined,
    recipeIngredient:r.ingredientes,recipeInstructions:r.modoPreparo.map(text=>({'@type':'HowToStep',text})),
    nutrition:r.calorias?{'@type':'NutritionInformation',calories:r.calorias}:undefined,
    aggregateRating:r.avaliacao?.contagem?{'@type':'AggregateRating',ratingValue:r.avaliacao.nota,ratingCount:r.avaliacao.contagem}:undefined
  }:null;
  return <Editorial><article>
    {schema&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>}
    <p className="seo-label"><a href={local('/categorias/'+category.slug+'/')}>{r.categoria}</a></p>
    <h1>{r.titulo}</h1><p>{r.subtituloAfetivo}</p>
    {r.imagem&&<img className="seo-hero-photo" src={local(r.imagem)} alt={r.titulo} width="960" height="640" fetchPriority="high"/>}
    <dl className="seo-facts"><div><dt>Tempo total</dt><dd>{r.tempoTotalLegivel}</dd></div><div><dt>Dificuldade</dt><dd>{r.dificuldade}</dd></div>{r.rendimento&&<div><dt>Rendimento</dt><dd>{r.rendimento}</dd></div>}</dl>
    <Kitchen recipe={r}/>
  </article></Editorial>;
}
