extends "res://forms.gd"
# Horizontal profiles, curved locks and folded cloth. Rigid parts are batched separately.
var surfaces={}
var paint=StandardMaterial3D.new()
func _init():
	super()
	paint.vertex_color_use_as_albedo=true
	paint.cull_mode=BaseMaterial3D.CULL_DISABLED
	paint.roughness=.69

func strips(p,rows,col,faceted=false,closed=true):
	if not surfaces.has(p):
		var st=SurfaceTool.new()
		st.begin(Mesh.PRIMITIVE_TRIANGLES)
		surfaces[p]=st
	var st=surfaces[p]
	var count=rows[0].size()
	for i in rows.size()-1:
		var tone=Color(col).darkened(.16*(1.0-float(i)/(rows.size()-1)))
		for j in (count if closed else count-1):
			var k=(j+1)%count
			var a=rows[i][j]
			var b=rows[i+1][j]
			var c=rows[i+1][k]
			var d=rows[i][k]
			st.set_color(tone)
			st.set_smooth_group(-1 if faceted else 0)
			for v in [a,b,c,a,c,d]:
				st.add_vertex(v)

# Profile point = height, horizontal radii, optional offsets.
func form(p,points,col,n=16,sharp=false,yaw=0.0):
	var rows=[]
	for pt in points:
		var row=[]
		var x=pt[3] if pt.size()>3 else 0.0
		var z=pt[4] if pt.size()>4 else 0.0
		for j in n:
			var a=TAU*j/n+yaw
			row.append(Vector3(x+sin(a)*pt[1],pt[0],z+cos(a)*pt[2]))
		rows.append(row)
	strips(p,rows,col,sharp)

# Elliptical sections along a quadratic Bezier curve. Front axis follows the surface.
func arc(p,a,b,c,w,col,tip=.001,depth=.75,segments=6,bow=0.0,n=7):
	var rows=[]
	for j in segments+1:
		var u=float(j)/segments
		var dir=(b-a).lerp(c-b,u).normalized()
		var right=dir.cross(Vector3.BACK).normalized()
		if right.length_squared()<.05: right=Vector3.RIGHT
		var front=right.cross(dir).normalized()
		var radius=lerpf(float(w),float(tip),u)+sin(PI*u)*bow
		var mid=a.lerp(b,u).lerp(b.lerp(c,u),u)
		var row=[]
		for k in n:
			var f=k*TAU/n
			row.append(mid+radius*(sin(f)*right+cos(f)*front*depth))
		rows.append(row)
	strips(p,rows,col)

func stitch(p,pts,w,col):
	for i in pts.size()-1:
		rod(p,pts[i],pts[i+1],w,col,1,6)

func finish():
	for p in surfaces:
		var st=surfaces[p]
		st.generate_normals()
		st.index()
		var mi=MeshInstance3D.new()
		mi.mesh=st.commit()
		mi.material_override=paint
		p.add_child(mi)
	surfaces.clear()
	super()
