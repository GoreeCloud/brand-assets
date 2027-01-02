/**
 * Validate checked-in platform icon derivatives and provenance manifests.
 * This does not certify visual accessibility or a deployed consumer app.
 */
import sharp from 'sharp';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const SIZES=[16,32,48,64,128,192,256,512];
const ICO_SIZES=[16,32,48,256];
const PNG_SIGNATURE=Buffer.from('89504e470d0a1a0a','hex');
const hash=buffer=>createHash('sha256').update(buffer).digest('hex');
const gitBlobId=bytes=>createHash('sha1').update('blob '+bytes.length).update(Buffer.from([0])).update(bytes).digest('hex');
const VERSIONS={'vault-passkey':['dark','light'],'mail':['dark','light'],'dav':['dark','yellow'],'dav-connect':['dark','yellow'],'dav-admin':['dark','yellow'],'context':['dark','light'],'identity':['dark','light'],'identity-admin':['dark','light'],'apk-installer':['dark','light'],'memos':['dark','light'],'support':['dark','light'],'support-desk':['dark','light'],'support-report':['dark','light'],'gallery':['dark','light'],'home':['dark','light'],'files':['dark','light'],'terminal':['dark','light'],'clock':['dark','light'],'gateway':['dark','light'],'work':['dark','light'],'vpn':['dark','light'],'sync':['dark','light'],'dispatch':['dark','light'],'drive':['dark','light'],'family':['dark','light'],'dialer':['dark','light'],'lite-browser':['dark','light'],'app-store':['dark','light'],'app-explorer':['dark','light'],'dictation':['dark','light'],'contacts':['dark','light'],'calendar':['dark','light']};
// Products whose approved favicon is a simpler drawing than the app icon.
const OWN_FAVICON=['vpn','sync','drive','family','dictation','contacts','calendar'];
// Products with two finished Android layers.
const ANDROID=['browser-mobile','drive'];
let checked=0;
for(const product of ['gc-ui','search','music','notify','photos','messenger','browser-mobile','notes','drive','context','ai','identity','identity-admin','commander','open-sync','vault','vault-passkey','codi','interactive-ui','backup','dav','dav-connect','dav-admin','goreeshield','spaces','browser','github-access','mail','apk-installer','memos','support','support-desk','support-report','gallery','home','files','terminal','gateway','clock','work','vpn','sync','dispatch','family','dialer','lite-browser','app-store','app-explorer','shade','settings','dictation','contacts','calendar']){
 const folder=new URL('../products/'+product+'/',import.meta.url);
 const raster=new URL('raster/',folder);
 const manifest=JSON.parse(await readFile(new URL('asset-index.json',raster),'utf8'));
 assert.equal(manifest.schema_version,1);
 assert.equal(manifest.product,product);
 const source=await readFile(new URL('app-icon.svg',folder));
 assert.equal(manifest.source_git_blob_sha,gitBlobId(source));
 assert.equal(Object.keys(manifest.files).length,((ANDROID.includes(product)?11:9)+(product==='drive'?3:0))+(VERSIONS[product]??[]).length*SIZES.length+(OWN_FAVICON.includes(product)?ICO_SIZES.length:0));
 const pngs=new Map();
 for(const size of SIZES){
   const name='icon-'+size+'.png';
   const bytes=await readFile(new URL(name,raster));
   const spec=manifest.files[name];
   assert.ok(bytes.subarray(0,8).equals(PNG_SIGNATURE),name+' invalid PNG header');
   const meta=await sharp(bytes).metadata();
   assert.equal(meta.format,'png');
   assert.equal(meta.width,size);
   assert.equal(meta.height,size);
   assert.equal(spec.width,size);
   assert.equal(spec.height,size);
   assert.equal(spec.mime,'image/png');
   assert.equal(spec.bytes,bytes.length);
   assert.equal(spec.sha256,hash(bytes));
   pngs.set(size,bytes);
   checked++;
 }
 assert.equal(Boolean(manifest.small_sizes),product==='drive');
 for(const [name,blob] of Object.entries(manifest.small_sizes?.sources??{})) assert.equal(blob,gitBlobId(await readFile(new URL(name,raster))));
 if(product==='drive') for(const [name,size] of [['android-background-512.png',512],['maskable-192.png',192],['maskable-512.png',512]]){
   const bytes=await readFile(new URL(name,raster)),spec=manifest.files[name];
   const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
   assert.deepEqual([info.width,info.height,spec.width,spec.height],[size,size,size,size]);
   assert.deepEqual([spec.mime,spec.bytes,spec.sha256],['image/png',bytes.length,hash(bytes)]);
   for(let at=3;at<data.length;at+=4) if(data[at]!==255) assert.fail(name+' must cover the whole surface');
   checked++;
 }
 if(ANDROID.includes(product)){
   for(const name of ['android-foreground-512.png','android-monochrome-512.png']){
     const bytes=await readFile(new URL(name,raster));
     const meta=await sharp(bytes).metadata();
     const spec=manifest.files[name];
     assert.equal(meta.format,'png');
     assert.equal(meta.width,512);
     assert.equal(meta.height,512);
     assert.ok(meta.hasAlpha, name+' must retain transparency for adaptive icon');
     assert.equal(spec.width,512);
     assert.equal(spec.height,512);
     assert.equal(spec.bytes,bytes.length);
     assert.equal(spec.sha256,hash(bytes));
     assert.equal(spec.mime,'image/png');
     checked++;
   }
 }
 for(const version of VERSIONS[product]??[]){
   const drawing=await readFile(new URL('app-icon-'+version+'.svg',folder));
   assert.equal(manifest.versions[version].source_git_blob_sha,gitBlobId(drawing));
   for(const size of SIZES){
     const name='icon-'+version+'-'+size+'.png';
     const bytes=await readFile(new URL(name,raster));
     const spec=manifest.files[name];
     const meta=await sharp(bytes).metadata();
     assert.equal(meta.format,'png');
     assert.equal(meta.width,size);
     assert.equal(meta.height,size);
     assert.equal(spec.width,size);
     assert.equal(spec.height,size);
     assert.equal(spec.mime,'image/png');
     assert.equal(spec.bytes,bytes.length);
     assert.equal(spec.sha256,hash(bytes));
     assert.ok(!bytes.equals(pngs.get(size)),name+' is the standard icon');
     checked++;
   }
 }
 let icoPngs=pngs;
 if(OWN_FAVICON.includes(product)){
   const drawing=await readFile(new URL('favicon.svg',folder));
   assert.equal(manifest.favicon.source_git_blob_sha,gitBlobId(drawing));
   icoPngs=new Map();
   for(const size of ICO_SIZES){
     const name='favicon-'+size+'.png';
     const bytes=await readFile(new URL(name,raster));
     const spec=manifest.files[name];
     const meta=await sharp(bytes).metadata();
     assert.equal(meta.format,'png');
     assert.equal(meta.width,size);
     assert.equal(meta.height,size);
     assert.equal(spec.width,size);
     assert.equal(spec.height,size);
     assert.equal(spec.mime,'image/png');
     assert.equal(spec.bytes,bytes.length);
     assert.equal(spec.sha256,hash(bytes));
     // Drive's simplest drawing is approved for both at 16 pixels, and only there.
     assert.equal(bytes.equals(pngs.get(size)),product==='drive'&&size===16,name+' is the standard icon');
     icoPngs.set(size,bytes);
     checked++;
   }
 }
 const ico=await readFile(new URL('favicon.ico',raster));
 const icoSpec=manifest.files['favicon.ico'];
 assert.equal(icoSpec.sha256,hash(ico));
 assert.equal(icoSpec.bytes,ico.length);
 assert.equal(icoSpec.mime,'image/x-icon');
 assert.equal(ico.readUInt16LE(0),0);
 assert.equal(ico.readUInt16LE(2),1);
 assert.equal(ico.readUInt16LE(4),ICO_SIZES.length);
 for(let i=0;i<ICO_SIZES.length;i++){
   const size=ICO_SIZES[i], at=6+i*16;
   assert.equal(ico[at]||256,size);
   assert.equal(ico[at+1]||256,size);
   assert.equal(ico.readUInt16LE(at+6),32);
   const length=ico.readUInt32LE(at+8),offset=ico.readUInt32LE(at+12);
   assert.ok(ico.subarray(offset,offset+length).equals(icoPngs.get(size)));
 }
 checked++;
}
console.log('PASS '+checked+' PNG/ICO files and provenance hashes across 9 products, including Android adaptive foregrounds');
