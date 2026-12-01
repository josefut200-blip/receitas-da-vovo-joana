import './style.css';
import './editorial.css';
import './analytics-consent.css';
import {AnalyticsConsent} from './analytics-consent';
import {absolute} from './seo';
const base=process.env.NEXT_PUBLIC_JOANA_BASE_PATH||'';
export const metadata={
  title:'Receitas da Vovó Joana',
  description:'Receitas caseiras para o café, almoço e sobremesa, com ingredientes, dicas da cozinha e modo de preparo.',
  alternates:{canonical:absolute('/')},
  metadataBase:new URL('https://receitas-da-vovo-joana.jose-fut200.chatgpt.site'),
  icons:{icon:base+'/assets/brand/favicon.svg',apple:base+'/assets/brand/icon-192.png'},
  manifest:base+'/manifest.webmanifest',
  verification:{google:'uOCvSZna0fElYc1CYr1GPuV6_aCD3RDt8HGUIc8FwK0'},
  openGraph:{title:'Receitas da Vovó Joana',description:'Receitas caseiras de Minas e da mesa brasileira, com ingredientes, dicas e modo de preparo.',url:absolute('/'),locale:'pt_BR',images:[{url:base+'/assets/brand/compartilhamento.webp',width:1200,height:630,alt:'Receitas da Vovó Joana'}]}
};
export default function Layout({children}){
  return <html lang="pt-BR"><body>{children}<AnalyticsConsent /></body></html>;
}
