from PIL import Image,ImageFilter
import numpy as np
D='/home/user/w/assets_raw/rb/Assets/Avatars/Adults/Male_Adult_10/Textures/'
im=Image.open(D+'m024_head_color.tga').convert('RGB').resize((1024,1024),Image.LANCZOS);a=np.asarray(im).astype(np.float32);H=W=1024
y,x=np.mgrid[0:H,0:W]/1024.
piele=np.array([186,138,96],np.float32);lum=a.mean(2)
par=(lum<72)&(y<.49)&((x<.27)|(x>.73))|((lum<72)&(y<.49)&(y>.33)&((x<.30)|(x>.70)))
r=np.random.default_rng(3).random((H,W))
k=np.clip((y-.24)/.17,0,1)*par;k=np.asarray(Image.fromarray((k*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(np.float32)/255
st=(piele*(.62+.30*np.clip((y-.24)/.2,0,1))[...,None])*(1-.28*(r>.5))[...,None]
a=a*(1-k[...,None]*.95)+st*k[...,None]*.95
# barbă de două zile
b=np.exp(-(((x-.5)/.13)**2+((y-.42)/.055)**2)**2)*(y>.375)*(r>.35)*.38;b+=np.exp(-(((x-.5)/.05)**2+((y-.375)/.010)**2))*(r>.3)*.45
a*=(1-np.clip(b,0,.6))[...,None]
Image.fromarray(a.clip(0,255).astype(np.uint8)).save('/tmp/coc_head.jpg',quality=92)
