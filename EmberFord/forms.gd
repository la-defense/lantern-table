extends RefCounted
# Each rigid part shares one draw call per primitive shape, including the landscape.
var shapes={}
var batches={}
var matte=StandardMaterial3D.new()
var lit=StandardMaterial3D.new()
func _init():
	for m in [matte,lit]:
		m.vertex_color_use_as_albedo=true
		m.roughness=0.84
	lit.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED

func group(p,pos=Vector3.ZERO):
	var n=Node3D.new()
	p.add_child(n)
	n.position=pos
	return n

func add(p,shape,pos,size,col,angle,shine=false):
	var k=str(shape)+str(shine)
	if not shapes.has(k):
		var m
		if shape=="box":
			var temp=BoxMesh.new()
			var st=SurfaceTool.new()
			st.create_from(temp,0)
			st.deindex()
			m=st.commit()
		elif shape[0]=="s":
			m=SphereMesh.new()
			m.radius=.5
			m.height=1
			m.radial_segments=int(shape.substr(1))
			m.rings=max(2,int(m.radial_segments/2)-1)
		else:
			m=CylinderMesh.new()
			m.height=1
			var count=int(shape.get_slice("_",0))
			m.radial_segments=24 if count==0 else count
			m.rings=0
			m.bottom_radius=.5
			m.top_radius=float(shape.get_slice("_",1))*.5
		m.surface_set_material(0,lit if shine else matte)
		shapes[k]=m
	if not batches.has(p): batches[p]={}
	if not batches[p].has(k): batches[p][k]=[]
	var b=angle if angle is Basis else Basis.from_euler(angle)
	batches[p][k].append([Transform3D(b.scaled_local(size),pos),Color(col)])

func finish():
	for p in batches:
		for k in batches[p]:
			var a=batches[p][k]
			
			var mm=MultiMesh.new()
			mm.transform_format=MultiMesh.TRANSFORM_3D
			mm.use_colors=true
			mm.mesh=shapes[k]
			mm.instance_count=a.size()
			var n=MultiMeshInstance3D.new()
			n.multimesh=mm
			p.add_child(n)
			for i in a.size():
				mm.set_instance_transform(i,a[i][0])
				mm.set_instance_color(i,a[i][1])
	batches.clear()

func box(p,x,y,z,w,h,d,c,r=Vector3.ZERO,glow=false):
	add(p,"box",Vector3(x,y,z),Vector3(w,h,d),c,r,glow)
func gem(p,x,y,z,w,h,d,c,f=8,r=Vector3.ZERO,glow=false):
	add(p,"s"+str(f),Vector3(x,y,z),Vector3(w,h,d),c,r,glow)
func cone(p,x,y,z,w,h,d,c,t=1.0,f=8,r=Vector3.ZERO,glow=false):
	add(p,str(f)+"_"+str(t),Vector3(x,y,z),Vector3(w,h,d),c,r,glow)
func rod(p,a,b,w,c,t=1.0,f=8,glow=false):
	var v=b-a
	var q=Quaternion(Vector3.UP,v.normalized())
	add(p,str(f)+"_"+str(t),a.lerp(b,.5),Vector3(w,v.length(),w),c,Basis(q),glow)
func ring(p,center,r,w,c,seg=48):
	for i in seg:
		var a=i*TAU/seg
		box(p,center.x+sin(a)*r,center.y,center.z+cos(a)*r,TAU*r/seg*1.04,w,w,c,Vector3(0,a,0),true)
