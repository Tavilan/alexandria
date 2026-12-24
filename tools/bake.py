import re,sys,os,concurrent.futures as cf
from PIL import Image,ImageDraw
from prev import get
A=[l.rstrip('\n').split('\t') for l in open('all.txt')]
L=sys.argv[1].split() if len(sys.argv)>1 else []
def files(n):
    r={}
    for k,pat in dict(d=r'(_diff_1k|_Color)\.jpg$',n=r'(_nor_gl_1k|_NormalGL)\.jpg$',a=r'_arm_1k\.jpg$',r=r'(_rough_1k|_Roughness)\.jpg$',o=r'(_ao_1k|_AmbientOcclusion)\.jpg$').items():
        c=[(q,p) for q,p in A if (p.startswith(n+'/1k/') or p.startswith(n+'/1K-JPG/')) and re.search(pat,p)]
        if c:r[k]=c[0]
    return r
os.makedirs('tex',exist_ok=True)
def one(n):
    o={}
    for k,(q,p) in files(n).items():
        f=f'tex/{n}_{k}.jpg'
        if get(q,p,f):o[k]=f
    return n,o
if __name__=='__main__':
    with cf.ThreadPoolExecutor(8) as e:R=list(e.map(one,L))
    W=9;S=Image.new('RGB',(W*170,(len(L)+W-1)//W*185),'white');d=ImageDraw.Draw(S)
    for i,(n,o) in enumerate(R):
        if 'd' in o:S.paste(Image.open(o['d']).convert('RGB').resize((170,170)),(i%W*170,i//W*185))
        d.text((i%W*170,i//W*185+171),n[:22]+' '+''.join(o),fill='red')
    S.save('/tmp/t.png')
