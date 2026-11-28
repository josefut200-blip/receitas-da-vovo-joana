const base=process.env.NEXT_PUBLIC_JOANA_BASE_PATH||'';
export function Brand({variant='principal',className='',linked=true}){
  const image=<img className={'brand-image '+className} src={base+'/assets/brand/logo-'+variant+'.svg'} alt="Receitas da Vovó Joana"/>;
  return linked?<a className="brand-link" href={base+'/'}>{image}</a>:image;
}
