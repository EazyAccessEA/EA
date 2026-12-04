"""pack.py <in> <out> [width]: turns renders into the layers a browser recolours"""
import sys,os; from PIL import Image, ImageChops, ImageStat, ImageDraw, ImageFilter
i,o=sys.argv[1:3]; W=int(sys.argv[3]) if len(sys.argv)>3 else 900; os.makedirs(o,exist_ok=True); L=lambda n:Image.open(f"{i}/{n}.png").convert("RGBA")
s=L("shade"); a=s.getchannel("A"); S=s.size[0]; x0,y0,x1,y1=a.point(lambda v:255 if v>8 else 0).getbbox(); w=x1-x0
box=(int(x0-.1*w),int(y0-.02*w),int(x1+.14*w),int(y1+.09*w)); cs=(box[2]-box[0],box[3]-box[1]); out=(W,round(W*cs[1]/cs[0])); fit=lambda im:im.crop(box).resize(out,Image.LANCZOS)
M={p:ImageChops.multiply(L("mask-"+p).convert("L"),L("mask-"+p).getchannel("A")) for p in ("main","second","accent","metal")}
g=s.convert("L"); lit=ImageChops.lighter(M["main"],M["accent"]).point(lambda v:255 if v>200 else 0)
p=ImageStat.Stat(g,lit).median[0]/255; print("pivot",round(p,2))            # the typical lit surface becomes mid grey: the colour shows true there
def f(v):
    v/=255; return round(255*(.49*(v/p)**.8 if v<p else .49+.45*((v-p)/(1-p))**1.5))
g=g.point([f(v) for v in range(256)]); Image.merge("RGBA",[fit(g)]*3+[fit(a)]).save(f"{o}/shade.webp",quality=86,method=6)
k=fit(L("shadow").getchannel("A")).point(lambda v:max(0,v-10)); e=Image.new("L",out,0); d=int(out[0]*.07); ImageDraw.Draw(e).rectangle((d,d,out[0]-d,out[1]-d//2*2),fill=255); k=ImageChops.multiply(k,e.filter(ImageFilter.GaussianBlur(d*.45)))
Z=Image.new("L",out,0); Image.merge("RGBA",[Z]*3+[k.filter(ImageFilter.GaussianBlur(9))]).save(f"{o}/shadow.webp",quality=40,alpha_quality=100,method=6)
for n,m in M.items():
  if n!="main": Image.merge("RGBA",[Z]*3+[fit(m)]).save(f"{o}/{n}.webp",quality=20,alpha_quality=70,method=6)
z={f:os.path.getsize(f"{o}/{f}") for f in os.listdir(o) if f.endswith("webp")}; print(out,z,"total KB",sum(z.values())//1024)
