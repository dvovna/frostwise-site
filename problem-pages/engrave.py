"""Turns a flat drawing into an engraving: ink outlines, hatching that follows the shading, a light wash of its colours."""
import os,sys,numpy as np
from PIL import Image,ImageFilter
def blur(a,r): return np.asarray(Image.fromarray(np.clip(a,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float)
def smooth(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def engrave(path,per=9.0,quiet=True):
    im=Image.open(path).convert('RGBA'); A=np.asarray(im).astype(float); al=A[...,3]/255; rgb=A[...,:3]
    paper=np.array([243,236,221.]); full=rgb*al[...,None]+paper*(1-al[...,None]); h,w=al.shape
    lum=full@np.array([.299,.587,.114]); Y,X=np.mgrid[0:h,0:w].astype(float)
    # outlines, where the colour changes
    f=np.stack([blur(full[...,k],1.2) for k in range(3)],-1); gx=np.gradient(f,axis=1); gy=np.gradient(f,axis=0); e=np.sqrt((gx**2+gy**2).sum(-1))
    line=smooth(e,7,20)
    # the edge of the drawing itself, or what is white on it would melt into the paper
    aa=blur(al*255,1.2); ea=np.hypot(np.gradient(aa,axis=1),np.gradient(aa,axis=0)); line=np.maximum(line,smooth(ea,14,40)*.85)
    # hatching: its direction bends with the form, its lines swell with the dark
    sm=blur(lum,26); hue=blur(full[...,0]-full[...,1]+128,18)
    form=blur(al*255,34)
    phase=(X*.55+Y*.84)+form*.30+sm*.22+(hue-128)*.35
    saw=np.abs(((phase/per)%1)-.5)*2
    loc=blur(lum,5); dark=np.clip((232-loc)/190,0,1)
    th=1-(.12+.62*dark**.95); hatch=smooth(saw,th-.13,th+.13)*al*smooth(dark,.04,.12)
    phase2=(X*.8-Y*.6)+form*.25-sm*.2; saw2=np.abs(((phase2/per)%1)-.5)*2; d2=np.clip((dark-.55)/.45,0,1); th2=1-.55*d2
    cross=smooth(saw2,th2-.13,th2+.13)*al*smooth(d2,.02,.2)
    ink=np.clip(np.maximum(line,np.maximum(hatch*.9,cross*.8)),0,1)
    # only healthy green tissue is hatched in full: a sign of trouble keeps a clean colour
    r,g,b=(blur(full[...,k],5) for k in range(3)); green=smooth(g-np.maximum(r,b),2,18) if quiet else np.ones_like(al)
    k=.14+.86*green; ink=np.clip(np.maximum(line,np.maximum(hatch*.8,cross*.7)*k),0,1)
    # on what is nearly white, a maggot or a moth, the lines are thin: it must stay white
    pale=smooth(blur(full.min(-1),7),168,205); ink=ink*(1-.45*pale)
    # ink: the drawing's own colour, darkened; wash: the same, thinned on the paper
    base=np.stack([blur(full[...,k],3) for k in range(3)],-1); inkc=base*.42; inkc=np.where(lum[...,None]<70,base*.55,inkc)
    sat=base+(base-base.mean(-1,keepdims=True))*.22; wash=np.clip(sat*(.98-.14*green[...,None])+paper*(.02+.14*green[...,None]),0,255)
    wa=al*(.97-.13*green); a=ink+wa*(1-ink); col=(inkc*ink[...,None]+wash*(wa*(1-ink))[...,None])/np.maximum(a,1e-4)[...,None]
    return Image.fromarray(np.dstack([np.clip(col,0,255),a*255]).astype('uint8'),'RGBA')
if __name__=='__main__':
    # engrave.py <folder of PNG> <img/problems>: each drawing at 1400 px, with a transparent ground
    source,out=sys.argv[1:3]; os.makedirs(out+'/middle',exist_ok=True)
    for f in sorted(os.listdir(source)):
        if not f.endswith('.png'): continue
        im=engrave(f'{source}/{f}')
        # a leaf of the comparison is only ever shown small
        for folder,side in ((out,1016),(out+'/middle',508))[f.startswith('leaf-'):]:
            t=im.copy(); t.thumbnail((side,side),Image.LANCZOS); t.save(f'{folder}/{f[:-4]}.webp',quality=72,alpha_quality=72,method=6); print(f[:-4],t.size)
