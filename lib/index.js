const zlib=require('node:zlib');
const pages={...require('./pages-0.js'),...require('./pages-1.js'),...require('./pages-2.js'),...require('./pages-3.js'),...require('./pages-4.js'),...require('./pages-5.js'),...require('./pages-6.js'),...require('./pages-7.js'),...require('./pages-8.js'),...require('./pages-9.js'),...require('./pages-10.js')};
const langs=["ru","pl","en","pt","uk","hi","uz","kk","tg","de","it","es","tr","az","hy","ro-MD","fr"];
function send(res,status,type,body,cache){res.statusCode=status;res.setHeader('Content-Type',type);res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control',cache||'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');res.end(body)}
module.exports=(req,res)=>{
const requestUrl=new URL(req.url,'https://mostbet.social');
const directApi=requestUrl.pathname.startsWith('/api/');
if(directApi)res.setHeader('X-Robots-Tag','noindex, follow');
let p=String(req.query&&req.query.path||'');
p='/'+p.replace(/^\/+|\/+$/g,'')+(p&&!p.includes('.')?'/':'');
if(p==='/'){
const prefs=String(req.headers['accept-language']||'en').split(',').map((s,i)=>{const [tag,...params]=s.trim().split(';');const q=params.find(p=>p.trim().startsWith('q='));return {tag:tag.toLowerCase(),q:q?Number(q.trim().slice(2)):1,i}}).filter(x=>x.q>0).sort((a,b)=>b.q-a.q||a.i-b.i);
let lang='en';for(const pref of prefs){const match=langs.find(x=>x.toLowerCase()===pref.tag)||langs.find(x=>x.split('-')[0].toLowerCase()===pref.tag.split('-')[0]);if(ma¶»§q«^