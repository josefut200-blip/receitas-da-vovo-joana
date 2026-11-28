import {Editorial} from '../editorial';
import {metadataFor} from '../seo';

export const metadata=metadataFor('Dicas de cozinha','Aprenda a escaldar polvilho, cuidar da panela de ferro e preparar o feijão.','/dicas/');
const tips=[
  ['Escalde o polvilho','Despeje o leite fervente sobre o polvilho e mexa. Deixe a mistura amornar antes de adicionar os ovos.'],
  ['Cure sua panela de ferro','Lave, seque no fogo e passe uma camada bem fina de óleo. Retire o excesso com um pano limpo.'],
  ['Feijão sempre de molho','Deixe o feijão de molho por cerca de oito horas. Descarte a água e use água limpa no cozimento.']
];
export default function Tips(){
  return <Editorial><h1>Dicas da cozinha</h1><p>Pequenos cuidados que ajudam na hora de cozinhar.</p>
    <div className="seo-prose">{tips.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <section><h2>Bilhetes da Vovó</h2><ul><li>Uma pitada de sal realça o sabor dos doces.</li><li>Deixe o feijão de molho antes de cozinhar.</li><li>Escalde o polvilho antes de adicionar os demais ingredientes.</li></ul></section>
    </div></Editorial>;
}
