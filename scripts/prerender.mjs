import {createServer} from 'vite';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
const server=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const {render}=await server.ssrLoadModule('/scripts/render.tsx');
 const html=(await readFile('dist/index.html','utf8')).replace('<div id="root"></div>','<div id="root">'+render()+'</div>');
 await writeFile('dist/index.html',html);
 await writeFile('dist/.nojekyll','');
 for(const [route,hash] of Object.entries({story:'message',profile:'profile',vision:'vision',journal:'journal',contact:'contact',privacy:'privacy'})){
  await mkdir('dist/'+route,{recursive:true});
  const target='/official-website/#'+hash;
  await writeFile('dist/'+route+'/index.html','<!doctype html><html lang="ja"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url='+target+'"><title>ページへ移動</title><a href="'+target+'">ページへ移動</a></html>');
 }
 console.log('Static HTML and legacy page redirects generated.');
}finally{await server.close();}
