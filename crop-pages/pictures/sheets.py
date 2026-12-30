"""sheets.py <drawings> <out png> <out lines> <img/pruning>: renders the missing drawings twelve to a sheet, one Chrome a sheet."""
import os,sys,subprocess,tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
src,png,lines,done=sys.argv[1:5]; H=1059; N=12
CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
for d in (png,lines): os.makedirs(d,exist_ok=True)
names=[f[:-4] for f in sorted(os.listdir(src)) if f.endswith('.svg') and not os.path.exists(f'{done}/{f[:-4]}.webp')]
def sheet(job):
    part,out,css=job
    with tempfile.TemporaryDirectory() as t:
        body=''.join(f'<div>{open(f"{src}/{n}.svg").read()}</div>' for n in part)
        open(t+'/a.html','w').write('<style>html,body{margin:0;background:transparent}div{height:1059px;overflow:hidden}svg{display:block;width:1400px}.stays{opacity:.5}'+css+'</style>'+body)
        subprocess.run([CH,'--headless=new',f'--user-data-dir={t}/p','--hide-scrollbars','--default-background-color=00000000','--force-device-scale-factor=1',f'--window-size=1400,{H*len(part)}',f'--screenshot={t}/a.png',f'file://{t}/a.html'],capture_output=True,timeout=100)
        im=Image.open(t+'/a.png').convert('RGBA'); assert im.size==(1400,H*len(part)),im.size
        for i,n in enumerate(part): im.crop((0,i*H,1400,(i+1)*H)).save(f'{out}/{n}.png')
parts=[names[i:i+N] for i in range(0,len(names),N)]
jobs=[(p,o,c) for p in parts for o,c in((png,'.line{display:none}'),(lines,'path:not(.line){display:none}'))]
with ThreadPoolExecutor(3) as ex: list(ex.map(sheet,jobs))
print(len(names),'drawn')
