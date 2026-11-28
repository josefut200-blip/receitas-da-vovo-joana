'use client';
import {useState} from 'react';
import {RecipeCards} from '../editorial';
const lower=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
export default function Filters({entries,categories}){
  const [query,setQuery]=useState(''),[category,setCategory]=useState('');
  const shown=entries.filter(r=>(!category||r.categoria===category)&&
    lower([r.titulo,...r.ingredientes].join(' ')).includes(lower(query.trim())));
  return <><div className="seo-filters">
    <label>Buscar por nome ou ingrediente<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex.: milho"/></label>
    <label>Categoria<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Todas</option>{categories.map(c=><option key={c.slug}>{c.titulo}</option>)}</select></label>
  </div><p role="status">{shown.length} {shown.length===1?'receita encontrada':'receitas encontradas'}</p><RecipeCards entries={shown}/></>;
}
