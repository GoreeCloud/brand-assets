import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const dir = 'products/ntfy/candidates/relay-n-v1';
const manifest = JSON.parse(readFileSync(dir + '/manifest.json', 'utf8'));
assert.equal(manifest.founder_visual_approval, false);
assert.equal(manifest.consumer_adoption, 'not-started');
assert.equal(manifest.status, 'unapproved-source-study');
for (const [file, expected] of Object.entries(manifest.files)) {
  assert.match(file, /^[a-z-]+\.svg$/);
  const bytes = readFileSync(dir + '/' + file);
  assert.equal(bytes.length, expected.bytes);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), expected.sha256);
  assert.doesNotMatch(bytes.toString(), /<script\b|<image\b|<foreignObject\b|\bon[a-z]+\s*=|\bhref\s*=/i);
}
const source = readFileSync(dir + '/app-icon.svg');
const luma = c => c.map(x => x / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)
  .reduce((sum,x,i) => sum + x * [.2126,.7152,.0722][i],0);
const base = luma([0,105,122]);
const white = (luma([255,255,255])+.05)/(base+.05);
const cyan = (luma([196,242,244])+.05)/(base+.05);
assert.ok(white >= 4.5 && cyan >= 4.5);
console.log('Contrast on Lagoon:',white.toFixed(2),cyan.toFixed(2));
for (const n of [16,24,32,48,128,512]) {
  const {data,info} = await sharp(source).resize(n,n).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.equal(info.width,n); assert.equal(info.height,n);
  let light=0, outside=0, minX=n,minY=n,maxX=-1,maxY=-1;
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) {
    const i=4*(y*n+x),[r,g,b,a]=data.subarray(i,i+4);
    if(a>240 && r>170 && g>210 && b>210) {
      light++;
      minX=Math.min(minX,x); minY=Math.min(minY,y);
      maxX=Math.max(maxX,x); maxY=Math.max(maxY,y);
      if(Math.hypot(x+.5-n/2,y+.5-n/2)>n*.47) outside++;
    }
  }
  assert.ok(light >= n*n*.075, 'Insufficient visible light mark pixels at '+n);
  assert.ok(minX>=n*.15-1 && minY>=n*.15-1 && maxX<n*.85+1 && maxY<n*.85+1);
  assert.equal(outside,0,'Mark crosses conservative circular crop at '+n);
  console.log('PASS '+n+'px native raster, mark pixels '+light+', bounds '+[minX,minY,maxX,maxY].join(','));
}
console.log('PASS technical raster checks only; founder visual approval remains false');
