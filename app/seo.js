export const base=process.env.NEXT_PUBLIC_JOANA_BASE_PATH||'';
const origin=process.env.NEXT_PUBLIC_SITE_ORIGIN||'https://receitas-da-vovo-joana.vercel.app';
export const local=path=>/^https?:\/\//i.test(path)?path:base+path;
export const absolute=path=>new URL(local(path),origin).href;
export function metadataFor(title,description,path,photo){
  const pageTitle=title+' | Receitas da Vovó Joana';
  return {title:pageTitle,description,alternates:{canonical:absolute(path)},
    openGraph:{title:pageTitle,description,url:absolute(path),locale:'pt_BR',type:'website',images:[{url:absolute(photo||'/assets/brand/compartilhamento.webp')}]}}; 
}
