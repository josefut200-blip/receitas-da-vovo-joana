import {catalogEntries,preparation} from '../app/catalog';
import {ingredients,feijoadaSteps} from './ingredientes';

export const categorias = [
  {slug:'pratos-de-panela',titulo:'Pratos de Panela',introducao:'Feijoada, galinhada e outros pratos para cozinhar com calma e servir à mesa.'},
  {slug:'salgados',titulo:'Salgados',introducao:'Salgados caseiros para o lanche e para a mesa de festa.'},
  {slug:'sopas-caldos',titulo:'Sopas & Caldos',introducao:'Canja e sopa de legumes para dias frios e refeições simples.'},
  {slug:'bolos',titulo:'Bolos',introducao:'Bolos caseiros de chocolate, fubá e banana para acompanhar o café.'},
  {slug:'doces',titulo:'Doces',introducao:'Sobremesas de família, da calda do pudim ao ponto do brigadeiro.'},
  {slug:'paes',titulo:'Pães',introducao:'Pães caseiros e pão de queijo para servir quentinhos.'},
  {slug:'natal',titulo:'Natal',introducao:'Pratos de ceia, acompanhamentos e sobremesas de dezembro, com opções práticas para o verão.'}
];
const minutes=[60,55,20,70,120,70,60,50,50,55,60,45,70,75,240,70,240,90,75,60,90,150,50,45,270,720,150,55,90,40,25,60,25,90,50,40,35,275,280,195,220,80,90,150];
const image=(name)=>/^https?:\/\//i.test(name)?name:'/pratos/'+name.replace(/\.jpg$/i,'.webp');
export const receitas=catalogEntries.map(([titulo,categoria,subtituloAfetivo,foto,tempoTotalLegivel,dificuldade,slug],index)=>({
  slug,titulo,categoria,subtituloAfetivo,tempoTotalLegivel,dificuldade,
  tempoTotalISO:'PT'+minutes[index]+'M',tempoPreparoISO:null,tempoCozimentoISO:null,
  rendimento:null,calorias:null,avaliacao:null,imagem:image(foto),modeloGlbOpcional:null,
  ingredientes:ingredients[slug],
  modoPreparo:slug==='feijoada-de-sabado'?feijoadaSteps:preparation[slug]
}));
receitas.push(
  {slug:'brigadeiro-de-colher',titulo:'Brigadeiro de Colher',categoria:'Doces',subtituloAfetivo:'Chocolate cremoso para servir em copinhos.',tempoPreparoISO:'PT5M',tempoCozimentoISO:'PT12M',tempoTotalISO:'PT17M',tempoTotalLegivel:'17 min',dificuldade:'Fácil',rendimento:'6 copinhos pequenos',calorias:null,avaliacao:null,imagem:'/pratos/brigadeiro-de-colher.webp',modeloGlbOpcional:null,ingredientes:['1 lata de leite condensado','2 colheres de sopa de cacau','1 colher de sopa de manteiga'],modoPreparo:['Misture tudo em uma panela de fundo grosso.','Cozinhe em fogo baixo, mexendo sempre, até engrossar e ainda escorrer da colher.','Distribua em seis copinhos e deixe esfriar antes de servir.']},
  {slug:'milho-na-manteiga',titulo:'Milho na Manteiga',categoria:'Pratos de Panela',subtituloAfetivo:'Um acompanhamento rápido para o almoço de casa.',tempoPreparoISO:'PT5M',tempoCozimentoISO:'PT5M',tempoTotalISO:'PT10M',tempoTotalLegivel:'10 min',dificuldade:'Fácil',rendimento:'2 porções',calorias:null,avaliacao:null,imagem:'/pratos/milho-na-manteiga.webp',modeloGlbOpcional:null,ingredientes:['1 xícara de milho cozido e escorrido','1 colher de sopa de manteiga','Sal a gosto','1 colher de sopa de cheiro-verde'],modoPreparo:['Derreta a manteiga em fogo médio.','Junte o milho escorrido e mexa até aquecer bem.','Ajuste o sal, desligue o fogo e finalize com cheiro-verde.']}
);
