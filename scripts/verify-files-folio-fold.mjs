import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
import sharp from "sharp";
const root="products/files/candidates/folio-fold";
const bytes=readFileSync(root+"/app-icon.svg"), svg=bytes.toString("utf8");
const m=JSON.parse(readFileSync(root+"/manifest.json","utf8"));
assert.equal(m.approved,false);
assert.equal(m.sha256,createHash("sha256").update(bytes).digest("hex"));
assert.equal(existsSync("products/files/app-icon.svg"),false,"candidate must not be promoted by this branch");
assert.match(svg,/viewBox="0 0 128 128"/);
assert.match(svg,/<title id="title">/);
assert.match(svg,/<desc id="desc">/);
const tags=[...svg.matchAll(/<\/?([a-zA-Z][\w:-]*)\b/g)].map(x=>x[1]);
assert.ok(tags.every(x=>["svg","title","desc","rect","path"].includes(x)));
assert.doesNotMatch(svg,/\b(?:href|src|style|on[a-z]+)\s*=|url\s*\(|<!|<\?/i);
const colors=new Set([...svg.matchAll(/#[0-9A-F]{6}/g)].map(x=>x[0]));
assert.deepEqual([...colors].sort(),["#76270F","#A43F1D","#FFB79F","#FFE1D4","#FFFFFF"].sort());
function lum(c){const a=c.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
for(const [fg,bg] of [["#FFE1D4","#76270F"],["#FFFFFF","#76270F"],["#A43F1D","#FFE1D4"]]){
 const contrast=(Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05);
 assert.ok(contrast>=3);console.log("PASS contrast",fg,bg,contrast.toFixed(2));
}
for(const size of [16,24,32,48,64,128,256,512]){
 const {data,info}=await sharp(bytes).resize(size,size).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 assert.equal(info.width,size);assert.equal(info.height,size);assert.equal(info.channels,4);
 const p=(x,y)=>Array.from(data.subarray((y*size+x)*4,(y*size+x)*4+4));
 assert.equal(p(0,0)[3],0);assert.equal(p(size-1,size-1)[3],0);
 assert.equal(p(Math.floor(size/2),Math.floor(size/2))[3],255);
 let opaque=0,pale=0,dark=0;
 for(let i=0;i<data.length;i+=4){
   if(data[i+3]<240)continue;
   opaque++;
   if(data[i]>220&&data[i+1]>185&&data[i+2]>165)pale++;
   if(data[i]<180&&data[i+1]<85&&data[i+2]<70)dark++;
 }
 assert.ok(opaque>size*size*.55&&opaque<size*size*.93);
 assert.ok(pale>size*size*.12&&dark>size*size*.12);
 console.log("PASS",size+"px", "transparent corners, opaque core, pale/dark silhouette");
}
console.log("PASS Folio Fold candidate source and eight raster sizes; human approval remains separate");
