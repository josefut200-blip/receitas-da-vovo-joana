// Coordinates are percentages of the original image, left/top/width/height.
const link=(label,href,box)=>({label,href,box});
const act=(label,action,box)=>({label,action,box});
const section=(id,title,index,spots)=>({id,title,index,spots});
const recipes='https://receitas-da-vovo-joana.jose-fut200.chatgpt.site/receitas/';
const nav=(mobile=false)=>mobile?[
  act('Buscar receita','search',[70,1,12,6]),act('Menu','menu',[85,1,13,6])
]:[
  link('Início','#inicio',[28,1,5,6]),link('Receitas','#destaques',[34,1,7,6]),
  link('Dicas','@/dicas/',[42,1,5,6]),link('Sobre','@/sobre/',[48,1,5,6])
];
const featured=[
  ['Feijoada de Sábado','feijoada-de-sabado'],['Pudim de Leite Condensado','pudim-de-leite'],
  ['Coxinha de Frango com Catupiry','coxinha-de-frango'],['Pão de Queijo Caseiro','pao-de-queijo-mineiro']
];
const cards=boxes=>boxes.map((box,i)=>link(featured[i][0],'@/receitas/'+featured[i][1]+'/',box));
const categoryNames=['Salgados','Pratos de Panela','Sopas & Caldos','Bolos','Doces','Pães'];
const categorySlugs=['salgados','pratos-de-panela','sopas-caldos','bolos','doces','paes'];
const categories=(boxes,order=categoryNames)=>boxes.map((box,i)=>link(order[i],'@/categorias/'+categorySlugs[categoryNames.indexOf(order[i])]+'/',box));
const notes=boxes=>boxes.map((box,i)=>act(['Psiu… tem segredo aqui','Anotação na margem','Não esquecer'][i],'note:'+i,box));
const tips=boxes=>boxes.map((box,i)=>act(['Escalde o polvilho','Cure sua panela de ferro','Feijão sempre de molho'][i],'tip:'+i,box));
export {featured,recipes};
export const desktop=[
  section('inicio','Comida que abraça e conta histórias',0,[
    link('Início','#inicio',[33,1,5,6]),link('Receitas','@/receitas/',[40,1,7,6]),link('Dicas','@/dicas/',[49,1,5,6]),link('Sobre','@/sobre/',[56,1,5,6]),
    act('Buscar receita','search',[67,1,18,6]),act('Favoritos','favorites',[86.7,1,3.8,6]),link('Ver as receitas','@/receitas/',[11.7,46.8,13.3,5]),
    link('Conheça a vó','@/sobre/',[26.2,46.8,11.6,5]),link('Ver o passo a passo','@/receitas/pao-de-queijo-mineiro/',[36.3,54.3,20.8,12.5]),
    act('Relógio da cozinha','timer',[58,54.3,22,12.5]),act('Começar temporizador','start',[80.8,57.4,8,3.7]),
    act('Recomeçar temporizador','reset',[80.8,61.7,8,3.7]),
    ...[3,0,1].map((dish,i)=>act('Ver foto de '+featured[dish][0],'recipe:'+dish,[85.1+i*1.18,47.6,1.25,2.8]))]),
  section('destaques','Receitas em destaque',1,[link('Ver todas as receitas','@/receitas/',[74,20.8,21,7.4]),...cards([[5,34,30,52],[36,34,29,52],[65.5,34,29.5,52]]),act('Favoritar feijoada','save:0',[30,36,4.2,7])]),
  section('categorias','Escolha por onde começar',2,categories(Array.from({length:6},(_,i)=>[30.8+(i%3)*22,18+Math.floor(i/3)*34.5,21,31.5]))),
  section('sobre','A história da Vovó Joana',3,[link('Ler a nossa história','@/sobre/',[54.5,77,20.5,8])]),
  section('bilhetes','Bilhetes da Vovó',4,notes([[14,39,24,42],[39,41,23,38],[63,42,24,39]])),
  section('dicas','Dicas da cozinha, carta e rodapé',5,[
    ...tips([[30.3,14,20.9,36],[52.3,14,21,36],[74.5,14,21,36]]),
    link('Todas as dicas','@/dicas/',[5.7,44.3,16,6]),
    act('Quero receber','letter',[51.5,57.8,35.4,11.5]),
    link('Início','#inicio',[35,82.5,5,6]),link('Receitas','#destaques',[43,82.5,8,6]),
    link('Dicas','@/dicas/',[53,82.5,6,6]),link('Sobre','@/sobre/',[62,82.5,6,6])
  ])
];
export const mobile=[
  section('inicio','Comida que abraça e conta histórias',0,[...nav(true),link('Ver as receitas','@/receitas/',[4,42,44,6]),link('Conheça a vovó','@/sobre/',[4,48,44,6])]),
  section('destaques','Receitas em destaque',1,[...nav(true),...cards([[3,20,94,20],[3,41,94,18],[3,60,94,17],[3,77,94,18]]),
    ...[21.4,43,61.4,78.8].map((y,i)=>act('Favoritar '+featured[i][0],'save:'+i,[86,y,8,4.5]))]),
  section('categorias','Escolha por onde começar',2,[...nav(true),...categories(Array.from({length:6},(_,i)=>[2+(i%2)*49,32+Math.floor(i/2)*22,46,21]),['Pratos de Panela','Salgados','Sopas & Caldos','Bolos','Doces','Pães'])]),
  section('sobre','A história da Vovó Joana',3,[...nav(true),link('Acompanhe minha história','@/sobre/',[20,88,60,7])]),
  section('bilhetes','Bilhetes da Vovó',4,[...nav(true),...notes([[5,37,48,30],[54,37,40,23],[26,62,55,23]])]),
  section('dicas','Dicas da cozinha, carta da Vovó e rodapé',5,[
    ...tips([[6,18,87,11],[6,30,87,11],[6,42,87,11]]),
    act('Quero receber','letter',[12,69,79,6]),
    link('Início','#inicio',[14,87.6,16,3]),link('Receitas','#destaques',[34,87.6,18,3]),
    link('Dicas','@/dicas/',[54,87.6,13,3]),link('Sobre','@/sobre/',[71,87.6,15,3])
  ])
];
export const aboutDesktop=[section('sobre','Receita boa se divide na mesa',6,[
  link('Início','#inicio',[34,1,5,7]),link('Receitas','#destaques',[41,1,8,7]),
  link('Dicas','@/dicas/',[51,1,6,7]),link('Sobre','@/sobre/',[59,1,7,7]),
  act('Buscar receita','search',[70,1,20,7]),act('Favoritos','favorites',[92,1,4,7]),
  act('Bolo de fubá','detail:bolo-de-fuba-cremoso',[18,51,14,4.5]),
  act('Pudim','detail:pudim-de-leite',[19,55.5,13,3]),
  act('Pão de queijo','detail:pao-de-queijo-mineiro',[20,58.5,14,3.3]),
  act('Feijão','detail:feijao-preto-temperado',[21,62,13,4])
])];
export const aboutMobile=[section('sobre','Receita boa se divide na mesa',6,[
  act('Buscar receita','search',[75.5,1,10,4.6]),act('Menu','menu',[88,1,10,4.6]),
  link('Início','#inicio',[19,6.5,11,3.8]),link('Receitas','#destaques',[35,6.5,14,3.8]),
  link('Dicas','@/dicas/',[54,6.5,11,3.8]),link('Sobre','@/sobre/',[71,6.5,13,3.8]),
  act('Bolo de fubá','detail:bolo-de-fuba-cremoso',[25,43.6,22,2.6]),
  act('Pudim','detail:pudim-de-leite',[27,46.2,22,2.1]),
  act('Pão de queijo','detail:pao-de-queijo-mineiro',[29,48.3,22,2.5]),
  act('Feijão','detail:feijao-preto-temperado',[31,50.9,20,2.5])
])];
