import{readFileSync,writeFileSync}from'fs';
let s=readFileSync('_worker.js','utf8');
const g=s.indexOf('function generateHTML');
const he=s.indexOf('</html>',g);
const tls=s.indexOf(String.fromCharCode(10)+'const ',he);
s=s.slice(0,g)+'function generateHTML(x){return "check ok";}'+String.fromCharCode(10)+s.slice(tls+1);
writeFileSync('bundle.js',s);
console.log('built',s.length);
