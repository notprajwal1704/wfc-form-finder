import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),studio=path.resolve(root,'../wfc-studio'),stateFile=path.join(root,'.wfc-shared-config.json');
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.wasm':'application/wasm'};
const allowed=['size','hierarchy','base','middle','top','boundaries','animationSpeed','angleRule','angleMin','angleMax','groupRotations','capBoundary','boundaryMode','outcomeCount','avoidSymmetry','shapeScaleVersion','shapePreset','lastGrid','requireGroundSupport','hierarchyScope','requireBaseContact','showRules','showPalette','linkStems','seedLocked','generationSeed','wfcValencyPool','spatialLinks'];
function cleanSettings(input){const s=Object.fromEntries(allowed.filter(k=>input[k]!==undefined).map(k=>[k,input[k]]));if(!Number.isFinite(s.size)||s.size<1||s.size>10000)throw new Error('Invalid voxel size');const g=s.lastGrid;if(!g||!['nx','ny','nz'].every(k=>Number.isInteger(g[k])&&g[k]>=1&&g[k]<=64)||g.nx*g.ny*g.nz>8192)throw new Error('Invalid grid');if(!['box','pyramid','dome','branching'].includes(s.shapePreset))throw new Error('Invalid shape');return s;}
const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/api/workspace-config'){
  if(req.method==='GET'){json(res,200,fs.existsSync(stateFile)?JSON.parse(fs.readFileSync(stateFile,'utf8')):{revision:0,settings:null});return;}
  if(req.method==='PUT'){
   if(req.headers.origin&&!['http://127.0.0.1:5173','http://localhost:5173'].includes(req.headers.origin)){json(res,403,{error:'Local app requests only'});return;}
   let body='';for await(const chunk of req){body+=chunk;if(body.length>32768){json(res,413,{error:'Configuration too large'});return;}}
   const settings=cleanSettings(JSON.parse(body)),data={revision:Date.now(),settings};fs.writeFileSync(stateFile,JSON.stringify(data,null,2));json(res,200,data);return;
  }json(res,405,{error:'Method not allowed'});return;
 }
 const isStudio=url.pathname.startsWith('/wfc-studio/'),base=isStudio?studio:root,relative=decodeURIComponent(isStudio?url.pathname.slice(12):url.pathname.slice(1)),file=path.resolve(base,relative||'index.html');
 if(relative.startsWith('.')||!file.startsWith(base+path.sep)){res.writeHead(403);res.end();return;}
 const data=fs.readFileSync(file);res.writeHead(200,{'Content-Type':(mime[path.extname(file)]||'application/octet-stream')+'; charset=utf-8','Cache-Control':'no-store'});res.end(data);
 }catch(error){if(req.url.startsWith('/api/'))json(res,400,{error:error.message});else{res.writeHead(404);res.end('Not found');}}}).listen(5173,'127.0.0.1',()=>console.log('WFC Form Finder http://127.0.0.1:5173'));
