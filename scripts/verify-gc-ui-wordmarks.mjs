/** Verify that the GC UI wordmarks are outlined, complete and inside their canvas. */
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=name=>readFileSync(new URL("../products/gc-ui/"+name,import.meta.url),"utf8");
const [WIDTH,HEIGHT,MARGIN]=[710,180,16];
const TEXT=/<text [^>]*fill="(#[0-9A-F]{6})">[^<]+<\/text>/g;
const PATH=/<path fill="(#[0-9A-F]{6})" d="([^"]+)"\/>/g;
const lettering=[];

for(const [master,source] of [["gc-ui-logo.svg","candidates/aperture-logo.svg"],["gc-ui-logo-dark.svg","candidates/aperture-logo-dark.svg"]]){
  const svg=read(master),approved=read(source);
  assert.doesNotMatch(svg,/<text|<tspan|font-family|@font-face/,master+" must not depend on installed fonts");
  assert.ok(svg.includes(`viewBox="0 0 ${WIDTH} ${HEIGHT}"`),master+" canvas changed");
  // Everything except the two lines of lettering stays byte-identical to the approved source.
  const end=svg.indexOf("</g></svg>")+"</g></svg>".length;
  assert.equal(svg.slice(0,end),approved.slice(0,approved.indexOf("</g></svg>")+"</g></svg>".length),master+" symbol differs from the approved source");
  const paths=[...svg.slice(end).matchAll(PATH)];
  assert.equal(svg.slice(end).replace(PATH,"").trim(),"</svg>",master+" has unexpected content");
  assert.deepEqual(paths.map(match=>match[1]),[...approved.matchAll(TEXT)].map(match=>match[1]),master+" lettering color changed");
  for(const [,,data] of paths){
    let x=0,y=0,left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity,contours=0;
    for(const [,command,values] of data.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)){
      const numbers=(values.match(/-?(?:\d+\.?\d*|\.\d+)/g)||[]).map(Number);
      if(command==="Z")continue;
      if(command==="M")contours++;
      if(command==="H")x=numbers.at(-1);
      else if(command==="V")y=numbers.at(-1);
      else for(let i=0;i<numbers.length;i+=2){
        [x,y]=[numbers[i],numbers[i+1]];
        left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
      }
      left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    assert.ok(left>=180&&right<=WIDTH-MARGIN&&top>=0&&bottom<=HEIGHT-MARGIN,`${master} lettering leaves its canvas: ${[left,right,top,bottom]}`);
    assert.ok(contours>=10,master+" lettering is incomplete");
  }
  lettering.push(paths.map(match=>match[2]).join("|"));
  console.log("PASS outlined wordmark "+master);
}
assert.equal(lettering[0],lettering[1],"light and dark lettering must share one geometry");
