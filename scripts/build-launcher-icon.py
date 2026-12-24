#!/usr/bin/env python3
"""Draws every GoreeCloud Launcher icon file from one set of shapes, so that all formats match.

Usage: python3 scripts/build-launcher-icon.py [--check]
The drawing area is the 108 by 108 Android adaptive icon; launchers show the middle 72 by 72.
"""
import math,re,sys
from pathlib import Path
OUT=Path(__file__).resolve().parent.parent/"products/launcher"
SCALE,DY=.86,-1.0
def X(v):return 54+(v-54)*SCALE
def Y(v):return 54+(v-54)*SCALE+DY
def n(v):
    s=f"{v:.2f}".rstrip("0").rstrip(".");return "0" if s in("-0","") else s
def place(d):
    """Absolute path commands M L H V Q C A Z, moved into the drawing area."""
    out=[]
    for c,args in re.findall(r"([MLHVQCAZ])([^MLHVQCAZ]*)",d):
        a=[float(v) for v in re.findall(r"-?\d*\.?\d+",args)]
        if c=="H":a=[X(v) for v in a]
        elif c=="V":a=[Y(v) for v in a]
        elif c=="A":a=[a[0]*SCALE,a[1]*SCALE,a[2],a[3],a[4],X(a[5]),Y(a[6])]
        else:a=[X(v) if i%2==0 else Y(v) for i,v in enumerate(a)]
        out.append(c+" ".join(n(v) for v in a))
    return "".join(out)
HOME="M54 26Q56.6 26 58.7 27.9L78.6 45.4Q81 47.6 81 50.8V73Q81 81 73 81H35Q27 81 27 73V50.8Q27 47.6 29.4 45.4L49.3 27.9Q51.4 26 54 26Z"
def ellipse(x,y,rx,ry):return f"M{x-rx} {y}A{rx} {ry} 0 1 1 {x+rx} {y}A{rx} {ry} 0 1 1 {x-rx} {y}Z"
def app(cx,cy,s):
    """One raised app: its top, and its side as one shape. A square with round corners, seen from above at an angle."""
    w,r,k=13.0,3.6,.5523
    def iso(x,y,z=0):return (cx+((x-6.5)-(y-6.5))*.80*s,cy+((x-6.5)+(y-6.5))*.44*s-z*s)
    def outline(z):
        p=lambda x,y:"%.3f %.3f"%iso(x,y,z);q=r*(1-k)
        return (f"M{p(r,0)}L{p(w-r,0)}C{p(w-q,0)} {p(w,q)} {p(w,r)}L{p(w,w-r)}C{p(w,w-q)} {p(w-q,w)} {p(w-r,w)}"
                f"L{p(r,w)}C{p(q,w)} {p(0,w-q)} {p(0,w-r)}L{p(0,r)}C{p(0,q)} {p(q,0)} {p(r,0)}Z")
    c=r*(1-math.sqrt(.5));right,left=(w-c,c),(c,w-c);h=3.6
    band="M%.3f %.3fL%.3f %.3fL%.3f %.3fL%.3f %.3fZ"%(*iso(*left),*iso(*right),*iso(*right,-h),*iso(*left,-h))
    return outline(0),outline(-h)+band
APPS=((40.2,68,.78,"warm"),(67.8,68,.78,"rose"),(54,71.6,.84,"pale"))
def scene(theme):
    """(path, fill or gradient, opacity) from back to front. The first group is clipped to the home."""
    t=theme;view=[("M20 20H90V62H20Z",("sky",54,26,54,62,t["sky"]),1),(ellipse(54,58,11.5,11.5),("sun",54,44,54,62,[(0,"#FFF6D8"),(1,"#FFE08A")]),1),
        ("M20 60L34 49.5L44 57L50 60L58 60L66 54L76 47.5L90 58V62H20Z","#5B3FA8",.72),("M20 60H90V84H20Z",("sea",54,60,54,81,t["sea"]),1),
        ("M46 60H62L58 70H50Z",("glow",54,60,54,70,[(0,"#FFE9B0",.9),(1,"#FFE9B0",0)]),1)]+[(ellipse(x,y,7,2.2),"#062338",.45) for x,y in ((40.2,73.4),(67.8,73.4),(54,77.2))]
    tops={"warm":([(0,"#FFD884"),(1,"#FFA552")],"#C9702A"),"pale":([(0,"#FFFFFF"),(1,"#D7DEFF")],"#8E97C9"),"rose":([(0,"#FF9FB8"),(1,"#F25A86")],"#A52C58")}
    front=[]
    for x,y,s,kind in APPS:
        top,side=app(x,y,s);front+=[(side,tops[kind][1],1),(top,(kind,x,y-5.7*s,x,y+5.7*s,tops[kind][0]),1)]
    return view,front
SKY,SEA=[(0,"#6D5BE8"),(.45,"#F0719B"),(1,"#FFC36B")],[(0,"#2BA6B8"),(1,"#0C4A73")]
THEMES={"app-icon":dict(name="GoreeCloud Launcher",tile=[(0,"#3B2A8C"),(1,"#15204F")],frame="#FFFFFF",sky=SKY,sea=SEA),
 "app-icon-dark":dict(name="GoreeCloud Launcher, dark",tile=[(0,"#0C0A1C"),(1,"#070711")],frame="#B9C2E6",sky=[(0,"#3A2F9C"),(.45,"#C94F86"),(1,"#F59A55")],sea=[(0,"#1B7C93"),(1,"#07294A")]),
 "app-icon-light":dict(name="GoreeCloud Launcher, light",tile=[(0,"#FFFFFF"),(1,"#E1E4FA")],frame="#3A2D93",sky=SKY,sea=SEA)}
FRAME=3.8
def svg(theme):
    defs=[];ids=set()
    def fill(f):
        if isinstance(f,str):return f
        i,x1,y1,x2,y2,stops=f
        if i not in ids:
            ids.add(i);defs.append(f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="{n(X(x1))}" y1="{n(Y(y1))}" x2="{n(X(x2))}" y2="{n(Y(y2))}">'+"".join(f'<stop offset="{s[0]}" stop-color="{s[1]}"'+(f' stop-opacity="{s[2]}"' if len(s)>2 else "")+"/>" for s in stops)+"</linearGradient>")
        return f"url(#{i})"
    def path(p):d,f,o=p;return f'<path d="{place(d)}" fill="{fill(f)}"'+(f' fill-opacity="{o}"' if o!=1 else "")+"/>"
    view,front=scene(theme);a="".join("\n    "+path(p) for p in view);b="".join("\n  "+path(p) for p in front)
    tile="".join(f'<stop offset="{s[0]}" stop-color="{s[1]}"/>' for s in theme["tile"])
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72" width="512" height="512" role="img" aria-label="{theme["name"]}">\n  <defs><linearGradient id="tile" gradientUnits="userSpaceOnUse" x1="18" y1="18" x2="90" y2="90">{tile}</linearGradient>'
            +"".join(defs)+f'<clipPath id="home"><path d="{place(HOME)}"/></clipPath></defs>\n  <rect x="18" y="18" width="72" height="72" rx="16" fill="url(#tile)"/>\n  <g clip-path="url(#home)">{a}\n  </g>\n  <path d="{place(HOME)}" fill="none" stroke="{theme["frame"]}" stroke-width="{n(FRAME*SCALE)}" stroke-linejoin="round"/>{b}\n</svg>\n')
def one_color():
    """Solid parts for one color: the home, a half sun, and water with three apps left open."""
    def sq(x,y,w,r):return f"M{x+r} {y}H{x+w-r}Q{x+w} {y} {x+w} {y+r}V{y+w-r}Q{x+w} {y+w} {x+w-r} {y+w}H{x+r}Q{x} {y+w} {x} {y+w-r}V{y+r}Q{x} {y} {x+r} {y}Z"
    return "M41.5 58A12.5 12.5 0 0 1 66.5 58Z","M31 61.5H77V73Q77 77.2 73 77.2H35Q31 77.2 31 73Z"+"".join(sq(x,65,8.8,2.6) for x in (36,49.6,63.2))
def mono_svg():
    sun,sea=one_color()
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72" width="128" height="128" role="img" aria-label="GoreeCloud Launcher, one color">\n'
            f'  <path d="{place(HOME)}" fill="none" stroke="#1B1F20" stroke-width="{n(4.6*SCALE)}" stroke-linejoin="round"/>\n  <path d="{place(sun)}" fill="#1B1F20"/>\n  <path d="{place(sea)}" fill="#1B1F20" fill-rule="evenodd"/>\n</svg>\n')
HEAD='<vector xmlns:android="http://schemas.android.com/apk/res/android"{} android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">\n'
AAPT=' xmlns:aapt="http://schemas.android.com/aapt"'
def argb(s):return s[1] if len(s)<3 else "#%02X%s"%(round(s[2]*255),s[1][1:])
def gradient(x1,y1,x2,y2,stops):
    return f'<aapt:attr name="android:fillColor"><gradient android:type="linear" android:startX="{n(x1)}" android:startY="{n(y1)}" android:endX="{n(x2)}" android:endY="{n(y2)}">'+"".join(f'<item android:offset="{s[0]}" android:color="{argb(s)}"/>' for s in stops)+"</gradient></aapt:attr>"
def vpath(p,pad):
    d,f,o=p;alpha=f' android:fillAlpha="{o}"' if o!=1 else ""
    if isinstance(f,str):return f'{pad}<path android:fillColor="{f}"{alpha} android:pathData="{place(d)}"/>\n'
    i,x1,y1,x2,y2,stops=f;return f'{pad}<path{alpha} android:pathData="{place(d)}">{gradient(X(x1),Y(y1),X(x2),Y(y2),stops)}</path>\n'
def foreground():
    t=THEMES["app-icon"];view,front=scene(t)
    return ("<!-- A home that opens onto a sunset, with three apps on the water. Drawn by scripts/build-launcher-icon.py in brand-assets. -->\n"+HEAD.format(AAPT)+f'    <group>\n        <clip-path android:pathData="{place(HOME)}"/>\n'
            +"".join(vpath(p,"        ") for p in view)+"    </group>\n"+f'    <path android:strokeColor="{t["frame"]}" android:strokeWidth="{n(FRAME*SCALE)}" android:strokeLineJoin="round" android:pathData="{place(HOME)}"/>\n'+"".join(vpath(p,"    ") for p in front)+"</vector>\n")
def background():return HEAD.format(AAPT)+'    <path android:pathData="M0 0H108V108H0Z">'+gradient(18,18,90,90,THEMES["app-icon"]["tile"])+"</path>\n</vector>\n"
def monochrome():
    sun,sea=one_color()
    return HEAD.format("")+f'    <path android:strokeColor="#FFFFFF" android:strokeWidth="{n(4.6*SCALE)}" android:strokeLineJoin="round" android:pathData="{place(HOME)}"/>\n    <path android:fillColor="#FFFFFF" android:pathData="{place(sun)}"/>\n    <path android:fillColor="#FFFFFF" android:fillType="evenOdd" android:pathData="{place(sea)}"/>\n</vector>\n'
FILES={**{f"{k}.svg":svg(t) for k,t in THEMES.items()},"monochrome.svg":mono_svg(),"android/drawable/launcher_foreground.xml":foreground(),"android/drawable/launcher_background.xml":background(),"android/drawable/launcher_monochrome.xml":monochrome()}
if __name__=="__main__":
    if sys.argv[1:]==["--check"]:
        bad=[p for p,s in FILES.items() if not (OUT/p).is_file() or (OUT/p).read_text()!=s]
        print("Launcher icon files differ from the drawing: "+", ".join(bad) if bad else f"Launcher icon files match the drawing: {len(FILES)}");sys.exit(bool(bad))
    for p,s in FILES.items():(OUT/p).write_text(s)
    print("wrote",len(FILES))
