import sharp from 'sharp';
import fs from 'node:fs/promises';

const source=process.argv[2];
const out=new URL('./public/assets/brand/',import.meta.url);
await fs.mkdir(out,{recursive:true});
const {width,height}=await sharp(source).metadata();
const color=['#B74716','#35461D','#E7A03B'];
const rgb=color.map(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));
async function extract(rect,mono=false){
  const [x,y,w,h]=rect;
  const left=Math.round(x/1448*width),top=Math.round(y/1086*height);
  const pixelsWide=Math.round(w/1448*width),pixelsHigh=Math.round(h/1086*height);
  const {data,info}=await sharp(source).extract({left,top,width:pixelsWide,height:pixelsHigh}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const labels=new Uint8Array(info.width*info.height);
  for(let i=0;i<labels.length;i++){
    const r=data[i*3],g=data[i*3+1],b=data[i*3+2];
    if((r>225&&g>187&&b>132)||Math.max(r,g,b)-Math.min(r,g,b)<28)continue;
    const distances=rgb.map(([a,c,d])=>(r-a)**2+(g-c)**2+(b-d)**2);
    labels[i]=mono?2:1+distances.indexOf(Math.min(...distances));
  }
  function paths(label){
    const stride=info.width+1, edges=new Map();
    const edge=(a,b)=>{if(!edges.has(a))edges.set(a,[]);edges.get(a).push(b);};
    for(let yy=0;yy<info.height;yy++)for(let xx=0;xx<info.width;xx++){
      const i=yy*info.width+xx;
      if(labels[i]!==label)continue;
      const n=yy*stride+xx;
      if(!yy||labels[i-info.width]!==label)edge(n,n+1);
      if(xx+1===info.width||labels[i+1]!==label)edge(n+1,n+1+stride);
      if(yy+1===info.height||labels[i+info.width]!==label)edge(n+1+stride,n+stride);
      if(!xx||labels[i-1]!==label)edge(n+stride,n);
    }
    let d='';
    while(edges.size){
      const start=edges.keys().next().value;
      let current=start;
      const points=[];
      do{
        points.push(current);
        const options=edges.get(current);
        if(!options?.length)break;
        const next=options.pop();
        if(!options.length)edges.delete(current);
        current=next;
      }while(current!==start);
      if(points.length<9||current!==start)continue;
      const turns=points.filter((point,i)=>{
        const previous=points[(i+points.length-1)%points.length],next=points[(i+1)%points.length];
        return point-previous!==next-point;
      });
      if(turns.length)d+='M'+turns.map(point=>point%stride+' '+Math.floor(point/stride)).join('L')+'Z';
    }
    return d;
  }
  const parts=color.map((fill,i)=>({fill,d:paths(i+1)})).filter(part=>part.d);
  return {width:info.width,height:info.height,parts};
}
function svg(asset,ink){
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+asset.width+' '+asset.height+'">'+asset.parts.map(({fill,d})=>'<path fill="'+(ink||fill)+'" fill-rule="evenodd" d="'+d+'"/>').join('')+'</svg>';
}
const principal=await extract([141,120,1176,408]);
const symbol=await extract([146,682,370,350]);
const mono=await extract([679,711,710,260],true);
for(const [name,content] of Object.entries({
  'logo-principal':svg(principal),'logo-simbolo':svg(symbol),'logo-monocromatica':svg(mono),
  'logo-negativa':svg(mono,'#FFF1DC'),'favicon':svg(symbol)
}))await fs.writeFile(new URL(name+'.svg',out),content);
for(const size of [192,512]){
  const logo=await sharp(Buffer.from(svg(symbol))).resize(Math.round(size*.83),Math.round(size*.83),{fit:'inside'}).png().toBuffer();
  await sharp({create:{width:size,height:size,channels:4,background:'#FFF1DC00'}}).composite([{input:logo,gravity:'centre'}]).png().toFile(new URL('icon-'+size+'.png',out).pathname.replace(/^\/(?=[A-Za-z]:)/,''));
}
await sharp({create:{width:1200,height:630,channels:4,background:'#FFF1DC'}})
  .composite([{input:await sharp(Buffer.from(svg(principal))).resize(950,440,{fit:'inside'}).png().toBuffer(),gravity:'centre'}])
  .webp({quality:92}).toFile(new URL('compartilhamento.webp',out).pathname.replace(/^\/(?=[A-Za-z]:)/,''));
