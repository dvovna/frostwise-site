"""Crops the French caption off an engraving and trims it; writes a grey picture at most 1000 px a side."""
import sys,os,json
from PIL import Image,ImageFilter
import numpy as np
def bands(rows,gap):
    out=[];start=None;last=None
    for y in np.flatnonzero(rows):
        if start is None: start=y
        elif y-last>gap: out.append((start,last)); start=y
        last=y
    if start is not None: out.append((start,last))
    return out
def prep(f):
    i=Image.open(f); g=np.asarray(i.convert('L')).astype(float); h,w=g.shape
    if 'napa' in f:
        small=i.convert('L').resize((w//8,h//8)); bg=small.filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.GaussianBlur(10)).resize((w,h))
        g=np.clip(g/np.maximum(np.asarray(bg).astype(float),60)*255,0,255); g=np.clip((g-70)/(205-70)*255,0,255)
    elif i.format=='JPEG':
        lo,hi=np.percentile(g,1),np.percentile(g,60)-18
        g=np.clip((g-lo)/(hi-lo)*255,0,255)
    g=g.astype('uint8')
    ink=g<128
    ink[:, :max(2,w//200)]=0; ink[:, -max(2,w//200):]=0; ink[:max(2,h//200)]=0; ink[-max(2,h//200):]=0
    b=bands(ink.sum(1)>max(1,w//600),max(2,h//150))
    cut=[]
    while len(b)>1 and (b[-1][1]-b[-1][0])<h*.075 and b[-1][0]>h*.6: cut.append(b.pop())
    y0,y1=b[0][0],b[-1][1]+1
    c=np.flatnonzero(ink[y0:y1].sum(0)>0); x0,x1=c[0],c[-1]+1
    im=Image.fromarray(g[y0:y1,x0:x1]); im.thumbnail((1000,1000),Image.LANCZOS)
    return im,len(cut)
os.makedirs('grey',exist_ok=True)
if __name__=='__main__':
    for n in sorted(os.listdir('engr')):
        im,c=prep('engr/'+n); im.save('grey/'+n); print(n,im.size,'caption bands',c)
