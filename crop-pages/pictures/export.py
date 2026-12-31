import json,os,sys
from PIL import Image
# Only the pictures in out/ are written; what is said of the others stays.
R=sys.argv[1]; info=json.load(open('info.json')); P=json.load(open(R+'/crop-pages/data/pictures.json')); made=[]
os.makedirs(R+'/img/plants/small',exist_ok=True)
for f in sorted(os.listdir('out')):
    id=f[:-4]; im=Image.open('out/'+f); small=im.copy(); small.thumbnail((132,132),Image.LANCZOS); sq=Image.new('RGBA',(132,132)); sq.paste(small,((132-small.width)//2,(132-small.height)//2)); sq.save(f'{R}/img/plants/small/{id}.webp',quality=70,alpha_quality=70,method=6)
    im.thumbnail((720,720),Image.LANCZOS); im.save(f'{R}/img/plants/{id}.webp',quality=50,alpha_quality=45,method=6)
    v=info[id]; t=v['title']
    book=['Vilmorin-Andrieux, Les plantes potagères',1883 if '1883' in t else 1904]
    if id=='dill': book=['O. W. Thomé, Flora von Deutschland',1885]
    if id=='coriander': book=['The American Cyclopædia',1879]
    if id in ('apple','raspberry','pear'): book=["The Gardener's Assistant",1910]
    if id=='chives': book=['Vilmorin-Andrieux, The Vegetable Garden',1920]
    if id=='sweet-cherry': book=['Giuseppe Pera after D. del Pino, Ciliegia Acquajuola',1832]
    if id=='cherry': book=['John Stockdale, May Duke Cherry',1789]
    if 'book' in v: book=[v['book'],v['year']]
    near={'near':True} if id=='daikon' else {}
    made.append(id); P[id]=dict(near,width=im.width,height=im.height,book=book[0],year=book[1],page=v['page'],licence=None if v['lic']=='Public domain' else v['lic'])
# Lighter copies, for a page that shows many of them.
os.makedirs(R+'/img/plants/middle',exist_ok=True)
MIDDLE=sorted(made)
for id in MIDDLE:
    im=Image.open('out/'+id+'.png'); im.thumbnail((400,400),Image.LANCZOS); im.save(f'{R}/img/plants/middle/{id}.webp',quality=50,alpha_quality=45,method=6); P[id]['middle']=im.size
json.dump(dict(sorted(P.items())),open(R+'/crop-pages/data/pictures.json','w'),ensure_ascii=False,indent=1); print(len(P))
