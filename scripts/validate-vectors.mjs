import {readdirSync,readFileSync} from 'node:fs';
let issues=0,total=0;
for(const product of ['android-access','spaces','gc-ui','gc-ui/artwork','search','music','music/artwork','notify','photos','messenger','browser-mobile','browser','notes','contacts','github-access','chatgpt-enhancer','dialer','launcher','keyboard','goreeshield','drive','viewer','mobile-commander','context','ai','identity','identity-admin','commander','open-sync','vault','vault-passkey','codi','interactive-ui','backup','dav','dav-connect','dav-admin','goreemark','mail','apk-installer','memos','support','support-desk','support-report','gallery','home','terminal','gateway','work','clock','files','lite-browser','vpn','dispatch','family','sync','app-store','app-explorer','shade','settings','dictation','calendar']){
 const directory=new URL('../products/'+product+'/',import.meta.url);
 for(const file of readdirSync(directory).filter(v=>v.endsWith('.svg'))){
  const svg=readFileSync(new URL(file,directory),'utf8');
  const valid=svg.replace(/^<\?xml[^>]*>\s*/,'').startsWith('<svg xmlns="http://www.w3.org/2000/svg"')
    && svg.includes('viewBox="')
    && (svg.includes('<title')||svg.includes('aria-label='))
    && !svg.includes('<script')
    && !svg.includes('<foreignObject')
    && !svg.includes('<image');
  total++;
  if(!valid){issues++;console.error('FAIL '+product+'/'+file);}
  else console.log('PASS '+product+'/'+file);
 }
}
// Shared preview candidates are deliberately not product identities.
const previewDirectory=new URL('../brand/placeholders/',import.meta.url);
const expectedPreviewFiles=['preview-canvas-dark.svg','preview-canvas-light.svg'];
const actualPreviewFiles=readdirSync(previewDirectory).filter(v=>v.endsWith('.svg')).sort();
if(JSON.stringify(expectedPreviewFiles)!==JSON.stringify(actualPreviewFiles)){
 issues++; console.error('FAIL unexpected placeholder inventory');
}
for(const file of expectedPreviewFiles){
 const svg=readFileSync(new URL(file,previewDirectory),'utf8');
 const elements=[...svg.matchAll(/<\/?([a-zA-Z][\w:-]*)\b/g)].map(m=>m[1]);
 const allowed=new Set(['svg','title','desc','rect','path','circle']);
 const valid=svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')
  && svg.includes('viewBox="0 0 128 128"')
  && svg.includes('aria-labelledby="title desc"')
  && svg.includes('Temporary preview artwork, not an official product icon.')
  && elements.every(name=>allowed.has(name))
  && !/\b(?:href|src|style|on[a-z]+)\s*=|url\s*\(|<!|<\?/i.test(svg);
 total++;
 if(valid) console.log('PASS brand/placeholders/'+file);
 else{issues++;console.error('FAIL brand/placeholders/'+file);}
}
console.log('SVG checks:',total,'failures:',issues);
if(issues)process.exitCode=1;
