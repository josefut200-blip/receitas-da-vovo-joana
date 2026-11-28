import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root=process.argv[2]||'out';
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const sitemap=read('sitemap.xml');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,url])=>new URL(url));
const homePath=urls[0].pathname.replace(/\/$/,'');
assert.equal(urls.length,29,'sitemap precisa ter 7 páginas, 6 categorias e 16 receitas');
assert.match(read('robots.txt'),/Allow: \//);
assert.ok(read('robots.txt').includes(new URL('sitemap.xml',urls[0]).href));
let schemas=0;
for(const url of urls){
  const relative=url.pathname.slice(homePath.length).replace(/^\//,'');
  const html=read(path.posix.join(relative,'index.html'));
  assert.ok(html.includes('rel="canonical" href="'+url.href+'"'),url.href);
  assert.match(html,/<h1(?:\s|>)/);
  for(const [,json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)){
    const r=JSON.parse(json);
    assert.equal(r['@type'],'Recipe');
    assert.ok(fs.existsSync(path.join(root,new URL(r.image[0]).pathname.slice(homePath.length+1))));
    assert.ok(r.recipeIngredient.length>0);
    assert.ok(r.recipeInstructions.every(step=>step['@type']==='HowToStep'&&step.text));
    assert.ok(!r.aggregateRating);
    schemas++;
  }
}
assert.equal(schemas,16);
assert.match(read('index.html'),/receitas caseiras de família/i);
console.log(`${urls.length} URLs exportadas com canonical, ${schemas} schemas Recipe analisados e imagens verificadas.`);
