import os
from PIL import Image
import numpy as np
from bake import one
L=["asphalt_02","concrete_pavers","floor_pavement","Grass004","grass_ground","PaintedPlaster017","concrete_slab_wall","red_brick_03","clay_roof_tiles_03","box_profile_metal_sheet","bitumen","gravel_floor","rough_concrete","green_metal_rust","forest_leaves_03","asphalt_04","large_square_pattern_01","roof_09","pavement_02"]
# normalizare: straturile care se colorează din cod devin aproape albe
TINT={"pavement_02":.78,"PaintedPlaster017":.86,"concrete_slab_wall":.62,"box_profile_metal_sheet":.55,"green_metal_rust":.6,"rough_concrete":.7}
O='/home/user/alexandria/tex';os.makedirs(O,exist_ok=True)
for i,n in enumerate(L):
    _,o=one(n);S=(1024,1024)
    d=np.asarray(Image.open(o['d']).convert('RGB').resize(S,Image.LANCZOS)).astype('float32')/255
    if n in TINT:
        g=d.mean(2,keepdims=True);m=g.mean();c=(d/np.maximum(d.mean((0,1)),.01));d=np.clip((g/m)*TINT[n]*(.75+.25*c),0,1)
    nr=np.asarray(Image.open(o['n']).convert('RGB').resize(S,Image.LANCZOS))
    if 'a' in o:a=np.asarray(Image.open(o['a']).convert('RGB').resize(S));ao,r=a[...,0],a[...,1]
    else:r=np.asarray(Image.open(o['r']).convert('L').resize(S));ao=np.asarray(Image.open(o['o']).convert('L').resize(S)) if 'o' in o else 255+0*r
    d=d*(.55+.45*(ao[...,None]/255))
    Image.fromarray((np.clip(d,0,1)*255).astype('uint8')).save(f'{O}/d{i:02}.jpg',quality=86)
    Image.fromarray(np.dstack([nr[...,0],nr[...,1],r])).save(f'{O}/n{i:02}.jpg',quality=88,subsampling=0)
    print(i,n,d.mean((0,1)).round(2))
