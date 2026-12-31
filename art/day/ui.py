# The app's words and the rest of its screen over the drawn scenes, from this folder: python ui.py <folder of the scenes>
import sys,numpy as np
from PIL import Image
W='../../img/'
S=sys.argv[1]+'/'
NAMES={'day':'day','low':'dusk','night':'night'}
C={'day':((38,51,42),(110,75,40),(0,0,0)),'low':((38,51,42),(110,75,40),(0,0,0)),'night':((251,247,238),(242,221,168),(255,255,255))}
for l in ('ru','en'):
    t=Image.open(W+f'{l}/today.webp').convert('RGB');T=np.asarray(t).astype(float);lum=T@[.3,.59,.11]
    def mask(y0,y1,x0,x1,ink):
        m=np.zeros(lum.shape);r=lum[y0:y1,x0:x1];bg=np.percentile(r,75);m[y0:y1,x0:x1]=np.clip((bg-45-r)/(bg-45-ink),0,1);return m
    head=mask(172,242,30,300,46);date=mask(96,130,30,780,85);bar=mask(0,46,20,790,0)
    for g,d in ((g,d) for g in ('beds','berries','orchard') for d in NAMES):
        base=np.asarray(Image.open(f'{S}{l}-{g}-{d}.png').convert('RGB').resize((810,1440),Image.LANCZOS)).astype(float)
        for m,c in zip((head,date,bar),C[d]): base=base*(1-m[...,None])+np.array(c)*m[...,None]
        # The rest of the screen is the app's own picture of it, on the same cream.
        y=np.clip((np.arange(1440)-772)/10,0,1)[:,None,None];base=base*(1-y)+T*y
        i=Image.fromarray(base.clip(0,255).astype('uint8')).resize((540,960),Image.LANCZOS)
        i.save(W+f'{l}/{"" if g=="beds" else g+"-"}{NAMES[d]}.webp',quality=86,method=6)
