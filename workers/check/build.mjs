import{readFileSync,writeFileSync}from'fs';
let s=readFileSync('_worker.js','utf8');
writeFileSync('bundle.js',s);
console.log('built',s.length);




