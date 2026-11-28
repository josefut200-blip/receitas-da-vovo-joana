import StoryPage from './story';
import './story.css';
import {metadataFor} from '../seo';

export const metadata=metadataFor('Sobre','Conheça o caderno da Vovó Joana, a tradição de família e como as receitas são apresentadas.','/sobre/');

export default function About(){
  return <StoryPage/>;
}
