const base=process.env.NEXT_PUBLIC_JOANA_BASE_PATH||'';
export default function Loading(){
  return <div className="brand-loading" role="status" aria-label="Carregando">
    <img src={base+'/assets/brand/logo-simbolo.svg'} alt="" width="80" height="76"/>
    <svg viewBox="0 0 45 22" aria-hidden="true"><path d="M10 20c-9-7 9-8 0-18m14 18c-9-7 9-8 0-18m13 18c-9-7 9-8 0-18"/></svg>
  </div>;
}
