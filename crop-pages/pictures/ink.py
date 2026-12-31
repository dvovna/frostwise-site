"""Colours an engraving's ink by zones and leaves the paper transparent.
A zone is [colour, kind, numbers], in shares of the picture: band y0 y1; ellipse cx cy rx ry; poly x y x y ... The later lies over the earlier."""
import json,os,sys
from PIL import Image,ImageDraw,ImageFilter
GREEN='#3f6b35'
def colour(im,zones,base=GREEN,paper=250):
    w,h=im.size; k=Image.new('RGB',im.size,base)
    for c,kind,*n in zones:
        m=Image.new('L',im.size,0); q=ImageDraw.Draw(m)
        if kind=='band': q.rectangle([0,n[0]*h,w,n[1]*h],fill=255)
        elif kind=='ellipse': cx,cy,rx,ry=n; q.ellipse([(cx-rx)*w,(cy-ry)*h,(cx+rx)*w,(cy+ry)*h],fill=255)
        else: q.polygon([(n[i]*w,n[i+1]*h) for i in range(0,len(n),2)],fill=255)
        k.paste(Image.new('RGB',im.size,c),mask=m.filter(ImageFilter.GaussianBlur(max(w,h)*.006)))
    a=im.point(lambda v:0 if v>=paper else min(255,int((paper-v)*255/(paper-20))))
    k=k.convert('RGBA'); k.putalpha(a); return k
if __name__=='__main__':
    z=json.load(open('zones.json')); os.makedirs('out',exist_ok=True)
    for f in sorted(os.listdir('grey')):
        id=f[:-4]; s=z.get(id,{}); g=Image.open('grey/'+f).convert('L'); w,h=g.size; x0,y0,x1,y1=s.get('crop',[0,0,1,1]); g=g.crop((round(x0*w),round(y0*h),round(x1*w),round(y1*h)))
        im=colour(g,s.get('zones',[]),s.get('base',GREEN),s.get('paper',250))
        if s.get('rotate'): im=im.rotate(s['rotate'],expand=True,resample=Image.BICUBIC); im=im.crop(im.getchannel('A').getbbox())
        im.save('out/'+f)
