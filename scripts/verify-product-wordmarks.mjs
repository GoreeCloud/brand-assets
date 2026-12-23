/** Verify that every official product wordmark is outlined, complete and inside its canvas. */
import assert from "node:assert/strict";
import {existsSync,readdirSync,readFileSync} from "node:fs";
const products=new URL("../products/",import.meta.url);
const LETTERING=/<path fill="(#[0-9A-Fa-f]{6}|white)" d="([^"]+)"\/>/;
const MARGIN=12;

function bounds(data){
  let x=0,y=0,left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity,contours=0;
  const include=()=>{left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);};
  for(const [,command,values] of data.matchAll(/([A-Za-z])([^A-Za-z]*)/g)){
    assert.match(command,/[MLHVQCZ]/,"unexpected path command "+command);
    const numbers=(values.match(/-?(?:\d+\.?\d*|\.\d+)/g)||[]).map(Number);
    if(command==="M")contours++;
    if(command==="H"){x=numbers.at(-1);include();}
    else if(command==="V"){y=numbers.at(-1);include();}
    else for(let i=0;i<numbers.length;i+=2){[x,y]=[numbers[i],numbers[i+1]];include();}
  }
  return {left,right,top,bottom,contours};
}

function lettering(file,lines){
  const svg=readFileSync(new URL(file,products),"utf8");
  assert.doesNotMatch(svg,/<text|<tspan|font-family|@font-face/,file+" must not depend on installed fonts");
  const [,width,height]=svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
  // Lettering is always the last content of the document.
  const tail=svg.match(new RegExp(`(?:${LETTERING.source}\\s*){${lines}}</svg>\\s*$`));
  assert.ok(tail,file+" must end with "+lines+" outlined line(s) of lettering");
  const paths=[...tail[0].matchAll(new RegExp(LETTERING.source,"g"))].map(match=>match[2]);
  for(const data of paths){
    const box=bounds(data);
    assert.ok(box.left>=MARGIN&&box.right<=width-MARGIN&&box.top>=MARGIN&&box.bottom<=height-MARGIN,
      `${file} lettering leaves its canvas: ${JSON.stringify(box)}`);
    assert.ok(box.contours>=2,file+" lettering is incomplete");
  }
  console.log("PASS outlined lettering "+file);
  return paths.join("|");
}

let checked=0;
for(const entry of readdirSync(products,{withFileTypes:true}).filter(item=>item.isDirectory())){
  // GC UI has its own stricter check in verify-gc-ui-wordmarks.mjs.
  const light=entry.name+"/logo.svg",dark=entry.name+"/logo-dark.svg";
  if(!existsSync(new URL(light,products)))continue;
  assert.equal(lettering(light,2),lettering(dark,2),entry.name+" light and dark lettering must share one geometry");
  checked++;
}
lettering("tv-launcher/tv-banner.svg",1);
assert.ok(checked>=8,"expected at least eight product wordmark pairs");
console.log("Product wordmark pairs checked:",checked);
