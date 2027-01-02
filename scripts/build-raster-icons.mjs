/**
 * Rebuild PNG and ICO delivery assets from the official SVG masters.
 * This script intentionally never edits source identity vectors.
 */
import sharp from 'sharp';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';

const ICON_SIZES=[16,32,48,64,128,192,256,512];
const ICO_SIZES=[16,32,48,256];
const PRODUCTS=['gc-ui','search','music','notify','photos','messenger','browser-mobile','notes','drive','context','ai','identity','identity-admin','commander','open-sync','vault','vault-passkey','codi','interactive-ui','backup','dav','dav-connect','dav-admin','goreeshield','spaces','browser','github-access','mail','apk-installer','memos','support','support-desk','support-report','gallery','home','files','terminal','gateway','clock','lite-browser','work','vpn','sync','app-store','app-explorer','dispatch','family','dialer','shade','settings','dictation','contacts','calendar'];
// Products with a dark and a light version of the approved icon.
const VERSIONS={'vault-passkey':['dark','light'],'mail':['dark','light'],'dav':['dark','yellow'],'dav-connect':['dark','yellow'],'dav-admin':['dark','yellow'],'context':['dark','light'],'identity':['dark','light'],'identity-admin':['dark','light'],'apk-installer':['dark','light'],'memos':['dark','light'],'support':['dark','light'],'support-desk':['dark','light'],'support-report':['dark','light'],'gallery':['dark','light'],'home':['dark','light'],'files':['dark','light'],'terminal':['dark','light'],'clock':['dark','light'],'gateway':['dark','light'],'lite-browser':['dark','light'],'work':['dark','light'],'vpn':['dark','light'],'sync':['dark','light'],'app-store':['dark','light'],'app-explorer':['dark','light'],'dispatch':['dark','light'],'drive':['dark','light'],'family':['dark','light'],'dialer':['dark','light'],'dictation':['dark','light'],'contacts':['dark','light'],'calendar':['dark','light']};
// Products whose approved favicon is a simpler drawing than the app icon.
const OWN_FAVICON=['vpn','sync','drive','family','dictation','contacts','calendar'];
// Products with approved simpler drawings for small sizes: up to 48 pixels, and the favicon drawing at 16.
const SMALL=['drive'];
const requested=process.argv.slice(2);
if(requested.some(slug=>!PRODUCTS.includes(slug))) {
  throw new Error('Unknown or unapproved product slug: '+requested.join(', '));
}
const selected=requested.length? [...new Set(requested)] : PRODUCTS;
const sha256=buffer=>createHash('sha256').update(buffer).digest('hex');
const gitBlobId=buffer=>createHash('sha1')
  .update('blob '+buffer.length).update(Buffer.from([0])).update(buffer).digest('hex');

function makeIco(rasters){
 const sizes=[...rasters.keys()];
 const header=Buffer.alloc(6+sizes.length*16);
 header.writeUInt16LE(1,2);
 header.writeUInt16LE(sizes.length,4);
 let offset=header.length;
 for(const [i,size] of sizes.entries()){
   const image=rasters.get(size), at=6+i*16;
   header[at]=size===256?0:size;
   header[at+1]=size===256?0:size;
   header.writeUInt16LE(1,at+4);
   header.writeUInt16LE(32,at+6);
   header.writeUInt32LE(image.length,at+8);
   header.writeUInt32LE(offset,at+12);
   offset+=image.length;
 }
 return Buffer.concat([header,...sizes.map(size=>rasters.get(size))]);
}
for(const slug of selected){
 const folder=new URL('../products/'+slug+'/',import.meta.url);
 const source=await readFile(new URL('app-icon.svg',folder));
 const small=SMALL.includes(slug)&&{
   standard:await readFile(new URL('app-icon-small.svg',folder)),
   dark:await readFile(new URL('app-icon-dark-small.svg',folder)),
   light:await readFile(new URL('app-icon-light-small.svg',folder)),
   tab:await readFile(new URL('favicon.svg',folder))
 };
 const rasters=new Map();
 const files={};
 await mkdir(new URL('raster/',folder),{recursive:true});
 for(const size of ICON_SIZES){
   const png=await sharp(small&&size<=48?(size===16?small.tab:small.standard):source,{density:384})
     .resize(size,size,{fit:'contain'})
     .png({compressionLevel:9})
     .toBuffer();
   const file='icon-'+size+'.png';
   rasters.set(size,png);
   await writeFile(new URL('raster/'+file,folder),png);
   files[file]={sha256:sha256(png),mime:'image/png',width:size,height:size,bytes:png.length};
   console.log('GENERATED '+slug+'/raster/'+file);
 }
 let icoRasters=new Map(ICO_SIZES.map(size=>[size,rasters.get(size)])),favicon;
 if(OWN_FAVICON.includes(slug)){
   const drawing=await readFile(new URL('favicon.svg',folder));
   favicon={source:'../favicon.svg',source_git_blob_sha:gitBlobId(drawing)};
   icoRasters=new Map();
   for(const size of ICO_SIZES){
     const png=await sharp(drawing,{density:384})
       .resize(size,size,{fit:'contain'})
       .png({compressionLevel:9}).toBuffer();
     const file='favicon-'+size+'.png';
     icoRasters.set(size,png);
     await writeFile(new URL('raster/'+file,folder),png);
     files[file]={sha256:sha256(png),mime:'image/png',width:size,height:size,bytes:png.length};
     console.log('GENERATED '+slug+'/raster/'+file);
   }
 }
 const ico=makeIco(icoRasters);
 await writeFile(new URL('raster/favicon.ico',folder),ico);
 files['favicon.ico']={sha256:sha256(ico),mime:'image/x-icon',sizes:ICO_SIZES.map(v=>v+'x'+v),bytes:ico.length};
 // Android adaptive foregrounds use the same approved family silhouettes,
 // padded inside the circular safe zone of the 108dp adaptive icon viewport.
 if(slug==='browser-mobile'){
   for(const [filename,sourceName] of [
     ['android-foreground-512.png','symbol.svg'],
     ['android-monochrome-512.png','monochrome.svg']
   ]){
     const src=await readFile(new URL(sourceName,folder));
     const png=await sharp(src,{density:384})
       .resize(392,392,{fit:'contain'})
       .extend({top:60,bottom:60,left:60,right:60,
         background:{r:0,g:0,b:0,alpha:0}})
       .png({compressionLevel:9}).toBuffer();
     await writeFile(new URL('raster/'+filename,folder),png);
     files[filename]={sha256:sha256(png),mime:'image/png',
       width:512,height:512,bytes:png.length};
     console.log('GENERATED '+slug+'/raster/'+filename);
   }
 }
 // Drive's layers for places that cut the shape themselves already have their margin.
 if(slug==='drive') for(const [layer,size] of [['android-background',512],['android-foreground',512],['android-monochrome',512],['maskable',192],['maskable',512]]){
   const png=await sharp(await readFile(new URL(layer+'.svg',folder)),{density:384})
     .resize(size,size,{fit:'contain'}).png({compressionLevel:9}).toBuffer();
   const file=layer+'-'+size+'.png';
   await writeFile(new URL('raster/'+file,folder),png);
   files[file]={sha256:sha256(png),mime:'image/png',width:size,height:size,bytes:png.length};
   console.log('GENERATED '+slug+'/raster/'+file);
 }
 const versions={};
 for(const version of VERSIONS[slug]??[]){
   const drawing=await readFile(new URL('app-icon-'+version+'.svg',folder));
   versions[version]={source:'../app-icon-'+version+'.svg',source_git_blob_sha:gitBlobId(drawing)};
   for(const size of ICON_SIZES){
     const png=await sharp(small&&size<=48?small[version]:drawing,{density:384})
       .resize(size,size,{fit:'contain'})
       .png({compressionLevel:9}).toBuffer();
     const file='icon-'+version+'-'+size+'.png';
     await writeFile(new URL('raster/'+file,folder),png);
     files[file]={sha256:sha256(png),mime:'image/png',width:size,height:size,bytes:png.length};
     console.log('GENERATED '+slug+'/raster/'+file);
   }
 }
 const manifest={
   schema_version:1,
   product:slug,
   source:'../app-icon.svg',
   source_git_blob_sha:gitBlobId(source),
   ...(VERSIONS[slug]&&{versions}),
   ...(favicon&&{favicon}),
   ...(small&&{small_sizes:{up_to:48,sources:{
     '../app-icon-small.svg':gitBlobId(small.standard),
     '../app-icon-dark-small.svg':gitBlobId(small.dark),
     '../app-icon-light-small.svg':gitBlobId(small.light)}}}),
   generator:'npm run icons:build (sharp '+sharp.versions.sharp+')',
   files
 };
 await writeFile(new URL('raster/asset-index.json',folder),JSON.stringify(manifest,null,2)+'\n');
 console.log('GENERATED '+slug+'/raster/favicon.ico + provenance manifest');
}
