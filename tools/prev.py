import subprocess,sys,re,concurrent.futures as cf,urllib.parse,os
from PIL import Image,ImageDraw
A=[l.rstrip('\n').split('\t') for l in open('all.txt')]
def get(r,p,o):
    if not os.path.exists(o):
        os.makedirs(os.path.dirname(o),exist_ok=True)
        subprocess.run(['curl','-sf','--retry','2','-m','120','-o',o,f'https://raw.githubusercontent.com/zuujis-cc0/{r}/HEAD/{urllib.parse.quote(p)}'])
    return os.path.exists(o)
if __name__=='__main__':
    out=sys.argv[1];pat=re.compile(sys.argv[2]);ex=re.compile(sys.argv[3]) if len(sys.argv)>3 else None
    L=[(r,p) for r,p in A if 'previews/' in p and pat.search(r+' '+p) and p.lower().endswith(('png','jpg','webp')) and not(ex and ex.search(p))][:96]
    with cf.ThreadPoolExecutor(16) as e:list(e.map(lambda t:get(t[0],t[1],'prev/'+os.path.basename(t[1])),L))
    W=12;S=Image.new('RGB',(W*130,(len(L)+W-1)//W*145),'white');d=ImageDraw.Draw(S)
    for i,(r,p) in enumerate(L):
        try:im=Image.open('prev/'+os.path.basename(p)).convert('RGB')
        except Exception:continue
        im.thumbnail((130,130));S.paste(im,(i%W*130,i//W*145));d.text((i%W*130,i//W*145+131),os.path.basename(p)[:21],fill='red')
    S.save(out);print(len(L),S.size)
