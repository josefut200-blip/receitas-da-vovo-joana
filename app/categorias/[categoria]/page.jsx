import {notFound} from 'next/navigation';
import {receitas,categorias} from '../../../data/receitas';
import {Editorial,RecipeCards} from '../../editorial';
import {metadataFor} from '../../seo';
export const dynamicParams=false;
export function generateStaticParams(){return categorias.map(({slug})=>({categoria:slug}));}
const find=slug=>categorias.find(c=>c.slug===slug);
export async function generateMetadata({params}){
  const item=find((await params).categoria);
  return item?metadataFor(item.titulo,item.introducao,'/categorias/'+item.slug+'/'):{};
}
export default async function Category({params}){
  const c=find((await params).categoria);
  if(!c)notFound();
  return <Editorial><h1>{c.titulo}</h1><p>{c.introducao}</p><RecipeCards entries={receitas.filter(r=>r.categoria===c.titulo)}/></Editorial>;
}
