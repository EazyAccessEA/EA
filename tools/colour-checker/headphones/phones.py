"""blender -b -P radio.py -- <outdir> <size> <samples>. Renders shading, one mask per colour part, and the floor shadow."""
import bpy, math, sys, os
out, size, samples = sys.argv[sys.argv.index("--")+1:]; size=int(size); samples=int(samples)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def mat(name, v, rough, metal=0, coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value=(v,v,v,1); b.inputs["Roughness"].default_value=rough; b.inputs["Metallic"].default_value=metal
    if "Coat Weight" in b.inputs: b.inputs["Coat Weight"].default_value=coat; b.inputs["Coat Roughness"].default_value=.12
    return m
A=mat("A",.42,.42,coat=.25); B=mat("B",.42,.5); C=mat("C",.42,.3,coat=.4); Bh=mat("Bhole",.015,.9); N=mat("N",.62,.22,1)
part={"A":"main","B":"second","Bhole":"second","C":"accent","N":"metal"}
def fin(o,m,bev=0,seg=8):
    o.data.materials.clear(); o.data.materials.append(m)
    if bev:
        d=o.modifiers.new("b","BEVEL"); d.width=bev; d.segments=seg; d.limit_method="ANGLE"; d.angle_limit=math.radians(40)
    if hasattr(o.data,"polygons"):
        for p in o.data.polygons: p.use_smooth=True
    n=o.modifiers.new("w","WEIGHTED_NORMAL"); n.keep_sharp=True
    return o
def box(x,y,z,w,d,h,m,bev):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z)); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(location=False,scale=True); return fin(o,m,bev,12)
def cyl(x,y,z,r,d,m,bev=.02,v=128,axis="y"):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,vertices=v,location=(x,y,z),rotation=(math.pi/2,0,0) if axis=="y" else (0,0,0)); return fin(bpy.context.object,m,bev,6)
def ring(x,y,z,R,r,m):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=160,minor_segments=24,location=(x,y,z),rotation=(math.pi/2,0,0)); return fin(bpy.context.object,m)

from math import sin,cos,pi,tau,copysign
def sup(t,a,b,e): c_,s_=cos(t),sin(t); return a*copysign(abs(c_)**(2/e),c_), b*copysign(abs(s_)**(2/e),s_)
def mesh(v,f,m,sub=1):
    me=bpy.data.meshes.new("m"); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new("m",me); sc.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    if sub: k=o.modifiers.new("s","SUBSURF"); k.levels=k.render_levels=sub
    return o
def loft(prof,a,b,e,m,n=128,cap=True):      # rings of one rounded outline: prof = (x, inset)
    v=[];f=[]
    for x,i in prof:
        for k in range(n): y,z=sup(tau*k/n,max(a-i,.001),max(b-i,.001),e); v.append((x,y,z))
    for r in range(len(prof)-1):
        for k in range(n): q=(k+1)%n; f.append((r*n+k,r*n+q,(r+1)*n+q,(r+1)*n+k))
    if cap: L=(len(prof)-1)*n; f.append(tuple(range(L,L+n)))
    return mesh(v,f,m)
def sweep(t0,t1,w,th,off,m,n=96,q=48,e=3,taper=.0):   # a padded strip along the headband arch
    v=[];f=[]; Rx,Rz,cz=1.5,1.92,.5
    for i in range(n+1):
        u=i/n; t=t0+(t1-t0)*u; end=min(u,1-u)*2; cap=min(1,(end*9)**.5) if end<.111 else 1
        nx,nz=cos(t)/Rx,sin(t)/Rz; l=(nx*nx+nz*nz)**.5; nx/=l; nz/=l; px,pz=Rx*cos(t)+nx*off,cz+Rz*sin(t)+nz*off; W=w*(1-taper*(1-end)**2)
        for k in range(q): y,h=sup(tau*k/q,W*max(cap,.02),th*max(cap,.02),e); v.append((px+nx*h,y,pz+nz*h))
    for i in range(n):
        for k in range(q): j=(k+1)%q; f.append((i*q+k,i*q+j,(i+1)*q+j,(i+1)*q+k))
    return mesh(v,f,m,0)
def rod(p,q,r,m,v=64):
    from mathutils import Vector; p,q=Vector(p),Vector(q); bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=(q-p).length,vertices=v,location=(p+q)/2); o=bpy.context.object; o.rotation_euler=(q-p).to_track_quat("Z","Y").to_euler(); return fin(o,m,r*.35,5)
for s_ in (-1,1):
    g0=set(sc.objects); X=lambda P:[(s_*x,i) for x,i in P]
    # shell, with a soft domed face
    loft(X([(1.06,.10),(1.065,.045),(1.09,.01),(1.14,0),(1.30,0),(1.40,.012),(1.48,.05),(1.535,.115),(1.565,.20),(1.585,.32),(1.60,.48),(1.605,.6),(1.606,.68)]),.76,.95,2.7,A)
    # accent line round the shell, and a ring set into the face
    loft(X([(1.17,.004),(1.175,-.012),(1.19,-.016),(1.205,-.012),(1.21,.004)]),.76,.95,2.7,C,cap=False)
    loft(X([(1.575,.33),(1.592,.335),(1.602,.35),(1.604,.372),(1.60,.392),(1.585,.40)]),.76,.95,2.7,C,cap=False)
    # cushion: a plump ring with a dark fabric middle
    loft(X([(1.08,.06),(1.05,.015),(.98,-.005),(.88,0),(.79,.03),(.735,.09),(.715,.17),(.735,.25),(.79,.305),(.87,.325),(1.0,.33)]),.75,.94,2.7,B,cap=False)
    loft(X([(.93,.30),(.935,.45),(.94,.6),(.94,.68)]),.75,.94,2.7,Bh)
    # crown and button on top edge, slots for the microphone
    if s_<0:
        cy=cyl(0,0,0,.105,.15,C,.02,96); cy.rotation_euler=(0,0,0); cy.location=(s_*1.3,-.28,.965)
        for k in range(36):
            t=tau*k/36; o=box(s_*1.3+.106*cos(t),-.28+.106*sin(t),.975,.009,.009,.12,C,.002)
    # steel arm
    rod((s_*1.40,0,.84),(s_*1.375,0,1.36),.05,N); cyl(s_*1.39,0,.94,.09,.07,N,.02,64,"z")
    ng=[o for o in sc.objects if o not in g0]; e=bpy.data.objects.new("cup",None); sc.collection.objects.link(e)
    for o in ng:
        if o.type=="MESH": o.parent=e
T0=.385; sweep(T0,pi-T0,.125,.05,.0,N,e=2.6); sweep(.60,pi-.60,.36,.085,-.115,B,e=2.4,taper=.3)
bpy.context.view_layer.update()
root=bpy.data.objects.new("root",None); sc.collection.objects.link(root)
for o in list(sc.objects):
    if o.parent is None and o is not root: o.parent=root
root.rotation_euler=(math.radians(-4),math.radians(7),math.radians(0))
objs=[o for o in sc.objects if o.type in("MESH","CURVE")]

def area(loc,e,s,tz=.5):
    from mathutils import Vector
    l=bpy.data.lights.new("l","AREA"); l.energy=e; l.size=s; o=bpy.data.objects.new("l",l); o.location=loc; o.rotation_euler=(Vector((0,0,tz))-Vector(loc)).to_track_quat("-Z","Y").to_euler(); sc.collection.objects.link(o)
area((-6,-3.5,5.5),560,3.2); area((2.5,-7,2.2),150,4); area((5,3,4.5),420,2.6); area((-4.5,4.5,2),200,2)
w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.75,.75,.75,1); w.node_tree.nodes["Background"].inputs[1].default_value=.35
cam=bpy.data.cameras.new("c"); cam.lens=75; co=bpy.data.objects.new("c",cam); sc.collection.objects.link(co); sc.camera=co; co.location=(-8.6,-9.2,3.1)
t=bpy.data.objects.new("t",None); t.location=(0,0,.72); sc.collection.objects.link(t); k=co.constraints.new("TRACK_TO"); k.target=t; k.track_axis="TRACK_NEGATIVE_Z"; k.up_axis="UP_Y"
sc.render.engine="CYCLES"; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.render.film_transparent=True; sc.render.resolution_x=size; sc.render.resolution_y=size
try:
    pr=bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type="METAL"; pr.get_devices(); [setattr(d,"use",True) for d in pr.devices]; sc.cycles.device="GPU"
except Exception as e: print("CPU",e)
sc.view_settings.view_transform="Standard"; sc.render.image_settings.file_format="PNG"; sc.render.image_settings.color_mode="RGBA"
def go(n): sc.render.filepath=os.path.join(out,n+".png"); bpy.ops.render.render(write_still=True)
go("shade")
# floor shadow: only the catcher is seen by the camera
bpy.ops.mesh.primitive_plane_add(size=40,location=(0,0,-1.22)); pl=bpy.context.object; pl.is_shadow_catcher=True
for o in objs: o.visible_camera=False
go("shadow"); pl.hide_render=True
for o in objs: o.visible_camera=True
# masks: one part white, the rest black, no light involved
sc.cycles.samples=32; sc.cycles.use_denoising=False; sc.view_settings.view_transform="Raw" if "Raw" in [i.identifier for i in sc.view_settings.bl_rna.properties["view_transform"].enum_items] else "Standard"
for p in ("main","second","accent","metal"):
    for m in (A,B,C,Bh,N):
        nt=m.node_tree; o=next(n for n in nt.nodes if n.type=="OUTPUT_MATERIAL"); e=nt.nodes.get("E") or nt.nodes.new("ShaderNodeEmission"); e.name="E"; v=1 if part[m.name]==p else 0
        e.inputs[0].default_value=(v,v,v,1); nt.links.new(e.outputs[0],o.inputs[0])
    go("mask-"+p)
