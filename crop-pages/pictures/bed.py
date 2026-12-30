import sys
from PIL import Image
R=sys.argv[1]
ROW=[('kale',150),('cabbage',84),('pole-bean',170),('carrot',92),('tomato',140),('lettuce',74),('sweet-corn',130),('beetroot',112),('pea',140),('pumpkin',96),('celery',128),('basil',110),('onion',74),('eggplant',118)]
ims=[]
for i,h in ROW:
    im=Image.open(f'out/{i}.png'); h=round(h*1.5); ims.append(im.resize((round(im.width*h/im.height),h),Image.LANCZOS))
gap=27; W=sum(i.width+gap for i in ims); s=Image.new('RGBA',(W,264)); x=gap//2
for i in ims: s.alpha_composite(i,(x,264-i.height)); x+=i.width+gap
s.save(R+'/img/bed-row.webp',quality=42,alpha_quality=36,method=6); print(s.size)
