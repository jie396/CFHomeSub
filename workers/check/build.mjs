import{readFileSync,writeFileSync}from'fs';
let s=readFileSync('_worker.js','utf8');
const jp=readFileSync('jp.js','utf8').replace('async function jpTlsSocket','async function jpTlsSocketOld');
const oldSock="socket = connect({ hostname: serverHost, port: serverPort }, { secureTransport: 'on', allowHalfOpen: false });";
if(!s.includes(oldSock))throw new Error('sstp connect not found');
s=s.replace(oldSock,'socket = await jpTlsSocket({hostname:serverHost,port:serverPort});');
const g=s.indexOf('function generateHTML');
const he=s.indexOf('</html>',g);
const tls=s.indexOf(String.fromCharCode(10)+'const ',he);
console.log('markers',g,he,tls);
if(g<0||he<g||tls<he)throw new Error('html strip markers not found');
s=s.slice(0,g)+'function generateHTML(x){return "check ok";}'+String.fromCharCode(10)+s.slice(tls+1);
const a=s.indexOf('export default {');
if(a<0)throw new Error('export not found');
s=s.slice(0,a)+jp+String.fromCharCode(10)+s.slice(a);
const h='async fetch(request, env, ctx) {';
if(!s.includes(h))throw new Error('fetch not found');
s=s.replace(h,h+" try{const __jp=await jpHandle(request,env); if(__jp) return __jp;}catch(e){return new Response('JPERR '+(e&&e.stack||e),{status:500});}");
writeFileSync('bundle.js',s);
console.log('built',s.length);

writeFileSync('wrangler.toml',['name = "check"','main = "bundle.js"','compatibility_date = "2026-05-01"','keep_vars = true',''].join(String.fromCharCode(10)));

