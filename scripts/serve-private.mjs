import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const root=resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const archive=new URL('../.private/snapshots/',import.meta.url);
const server=createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 try{
  if(req.headers.host!=='127.0.0.1:4173'&&req.headers.host!=='localhost:4173'){res.writeHead(403);res.end();return;}
  const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  if(path==='/api/latest-snapshot'){
   const manifest=JSON.parse(await readFile(new URL('manifest.json',archive),'utf8'));const file=manifest.snapshots?.[0]?.file;
   if(!/^[\dTZ.-]+\.json$/.test(file||''))throw Error('No snapshot');
   res.setHeader('Content-Type','application/json');res.end(await readFile(new URL(file,archive)));return;
  }
  const file=resolve(root,'.'+(path==='/'?'/index.html':path));
  if(!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}
  res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml'})[extname(file)]||'application/octet-stream');res.end(await readFile(file));
 }catch{res.writeHead(404);res.end('Not found');}
});
server.listen(4173,'127.0.0.1',()=>console.log('Silica personal workspace: http://127.0.0.1:4173 (latest local snapshot loaded on open)'));
