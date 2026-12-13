extends "res://forms.gd"
var fires=[]
var lamps=[]
var current
var ground
var rng=RandomNumberGenerator.new()
var blocked={}
var details={}
const WOOD="743e2b"
const OAK="b36b3e"
const GOLD="e9b963"
const STONE=["8b8581","aea290","b2a18b","858688","afa698"]
var north
var wheel
var drifting=[]
var wisps=[]
const X=11
const Z=7
const FORD_Z=-5
const POINTS={Vector2i(-4,-7):"风铃磨坊  /  水轮转动，窗内飘出新麦的香气。",Vector2i(8,-5):"星门遗址  /  旧路向西，浅滩可绕过主桥。",Vector2i(-8,4):"蜜苹果园  /  今年的果子比去年甜得多。",Vector2i(4,5):"渡船埠头  /  渡船拴在岸边，船夫已经离开。"}
func mill():
	var p=ground
	var x=-4.08
	var z=-6.83
	for i in [-5,-4,-3]:
		for k in [-7,-6]: mark(i,k,POINTS[Vector2i(-4,-7)])
	box(p,x,.345,z,2.91,.75,1.965,"76645a")
	box(p,x,1.36,z,2.738,1.99,1.827,"f5cd8c")
	for i in 6:
		box(p,x-1.181+i*.469,.262,z+.972,.451,.326,.184,pick(STONE))
		box(p,x-1.181+i*.469,.535,z+.968,.455,.18,.177,pick(STONE))
	for y in [.68,1.55,2.294]:
		box(p,x,y,z,2.909,.156,1.995,WOOD)
	for dx in [-1.329,-.476,.476,1.329]:
		box(p,x+dx,1.488,z+.929,.119,1.761,.151,WOOD)
	for side in [-1,1]:
		box(p,x+side*1.356,1.38,z,.144,1.914,.158,WOOD)
		box(p,x+side*1.342,1.368,z-.889,.161,1.987,.164,WOOD)
		rod(p,Vector3(x+side*.497,.727,z+.972),Vector3(x+side*1.285,1.508,z+.972),.1,WOOD)
		var win=x+side*.871
		box(p,win,1.952,z+.946,.578,.592,.083,WOOD)
		box(p,win,1.952,z+1,.49,.496,.044,"ffaf4a",Vector3.ZERO,true)
		box(p,win,1.935,z+1.039,.055,.534,.05,WOOD)
		box(p,win,1.955,z+1.043,.561,.057,.051,WOOD)
		box(p,win,1.655,z+1.041,.722,.076,.21,OAK)
		for i in 6:
			gem(p,win-.247+i*.099,1.738,z+1.09,.16,.178,.177,pick(["4b7644","e65d34","ffd366"]),7)
		for j in 7:
			for i in 7:
				box(p,x+side*(.135+.233*j),3.521-.186*j,z-1.023+.327*i,.341,.119,.342,pick(["31516a","31536a","3c6276","264054"]),Vector3(0,0,-side*.661))
		rod(p,Vector3(x,3.642,z+1.186),Vector3(x+side*1.726,2.211,z+1.186),.139,OAK)
		box(p,x+side*.698,2.589,z+.955,.112,.667,.106,WOOD)
	for j in 10:
		box(p,x,2.39+j*.107,z,2.504-j*.252,.116,1.789,"dab579")
	box(p,x,2.827,z+.947,.166,1.065,.123,WOOD)
	for j in 4:
		box(p,x-.259+j*.171,.804,z+.965,.162,1.581,.075,"8d4d2e")
	for y in [.236,1.307]: box(p,x,y,z+1,.69,.079,.075,LEAD)
	gem(p,x+.185,.811,z+1.042,.083,.088,.09,GOLD,8)
	box(p,x-.812,3.316,z-.379,.416,1.183,.448,"9c6854")
	box(p,x-.812,3.919,z-.379,.527,.174,.563,"713e32")
	for j in 6:
		var n0=group(p,Vector3(x-.812,4,z-.379))
		gem(n0,0,0,0,.312,.269,.324,"beb7ad",7)
		wisps.append(n0)
	wheel=group(p,Vector3(-2.268,.494,z+.402))
	rod(p,Vector3(-3.016,.494,z+.402),Vector3(-1.812,.494,z+.402),.301,WOOD)
	for i in 16:
		var a=i*TAU/16
		for dx in [-.207,.207]:
			var v=Vector3(dx,sin(a),cos(a))
			var u=Vector3(dx,sin(a+.393),cos(a+.393))
			rod(wheel,v,u,.119,"653321")
			if i%2==0: rod(wheel,Vector3(dx,0,0),v,.086,OAK)
		box(wheel,0,sin(a),cos(a),.59,.145,.227,"bc7639",Vector3(-a,0,0))
const LEAD="374251"
func shallow():
	for i in range(-2,3):
		var z=FORD_Z+.062*sin(3.9*i)
		var y=height(i)
		var a=rand(-.193,.193)
		cone(ground,i,y-.421,z,1.077,.801,1.062,"574e4e",.863,7,Vector3(0,a,0))
		cone(ground,i,y-.056,z,.933,.111,.948,pick(["baa684","d3bd91","ad9f84"]),.95,7,Vector3(0,a,0))
		for j in 6:
			var angle=j*1.047
			gem(ground,i+.581*cos(angle),-.575,z+.541*sin(angle),.219,.038,.341,"92deca",8)
		details[Vector2i(i,z)]="北岸踏石  /  可从这里过河，绕开石桥。"
func ruins():
	var p=ground
	for i in [6,7,8,9,10]:
		for j in [-6,-5,-4]:
			cone(p,i,.027,j,.921,.048,.95,pick(STONE),.985,7,Vector3(0,rand(0,1),0))
	for dx in [-1,1]:
		var x=8+dx*1.245
		var z=-5.14
		mark(8+dx,-5,POINTS[Vector2i(8,-5)])
		for i in 7:
			var w=.746 if i==0 or i==6 else .592
			box(p,x,.167+i*.349,z,w,.332,w,pick(STONE),Vector3(0,rand(-.038,.031),0))
			if i%2==0: gem(p,x+.199*dx,.284+i*.341,z+.181,.375,.198,.365,"556840")
		for i in 5:
			var a=.135+i*.267
			box(p,8+dx*1.312*cos(a),2.416+1.312*sin(a),z,.542,.338,.556,pick(STONE),Vector3(0,0,a*dx))
		for j in 13:
			var k=Vector3(x+.34*cos(j*.59),.313+.17*j,z+.372*sin(j*.59))
			gem(p,k.x,k.y,k.z,.201,.151,.221,pick(["587439","8d9d46"]),6)
		for i in 6:
			gem(p,x+.073,2.517-i*.161,z+.331,.083,.17,.086,"e84e29",7)
	box(p,8,3.716,-5.14,.508,.684,.721,"787071")
	gem(p,8,3.652,-4.758,.296,.442,.148,GOLD,6)
	gem(p,8,3.652,-4.67,.169,.264,.087,"95ffee",6,Vector3.ZERO,true)
	for j in 13:
		var a=rand(.346,2.758)
		gem(p,8+cos(a)*1.59,2.486+sin(a)*1.55,-5.196,.46,.28,.393,"84953f",7)
func riverbank():
	var p=ground
	for j in 8:
		box(p,2.471,.044,4.531+.241*j,2.379,.132,.233,pick([OAK,"94502e","bc7948"]))
	for x in [1.471,3.292]:
		for z in [4.548,6.179]:
			cone(p,x,-.178,z,.162,1.161,.164,WOOD)
			cone(p,x,.271,z,.196,.115,.198,"dfa559")
	for z in [5,6]: mark(3,z,POINTS[Vector2i(4,5)])
	mark(4,5,POINTS[Vector2i(4,5)])
	for dx in [-1,1]:
		for i in 7:
			var x=.438+dx*(.502-pow((i-3)/3.0,2)*.368)
			box(p,x,-.331,4.114+i*.381,.102,.542,.48,OAK,Vector3(0,dx*(3-i)*.247,-dx*.179))
	for i in 3:
		box(p,.434,-.256,4.712+i*.631,.831,.083,.212,"d49352")
	box(p,.462,-.546,5.214,.712,.068,1.882,WOOD)
	for x in [3.912,4.661]:
		box(p,x,.344,5.158,.681,.668,.612,OAK)
		for y in [.091,.599]: box(p,x,y,5.158,.715,.091,.649,WOOD)
		box(p,x,.354,5.494,.769,.076,.048,WOOD,Vector3(0,0,.768))
	mark(5,5,POINTS[Vector2i(4,5)])
	for j in 34:
		var x=rand(-2.176,-1.227)
		var z=rand(2.432,7.652)
		cone(p,x,-.556,z,rand(.137,.422),.031,rand(.216,.434),"609546",1,7)
		if j%7==0:
			for k in 5: gem(p,x+cos(k*1.257)*.077,-.492,z+sin(k*1.257)*.077,.121,.11,.127,"ffe2da",7)
			gem(p,x,-.471,z,.089,.134,.089,"ffc954")
func grove():
	for i in 3:
		var x=-10+i*2
		var z=4+i%2
		tree(x,z,2.55+i*.227)
		for j in 14:
			var a=j*2.399
			var y=rand(1.491,2.272)
			gem(ground,x+cos(a)*.849,y,z+sin(a)*.832,.191,.183,.193,"c22d17",8)
		details[Vector2i(x,z)]=POINTS[Vector2i(-8,4)]
	for i in 57:
		var n0=group(ground,Vector3(rand(-11,11),0,rand(-7,7)))
		gem(n0,0,0,0,.113,.024,.178,pick(["ffa135","de6630","ffdc6d"]),6)
		drifting.append([n0,n0.position])

func rand(a,b): return rng.randf_range(a,b)
func pick(a): return a[rng.randi_range(0,a.size()-1)]
func height(x):
	return max(0,3-abs(x))*.09
func world(v):
	return Vector3(v.x,height(v.x),v.y)
func valid(v):
	return abs(v.x)<=X and abs(v.y)<=Z and (abs(v.x)>=3 or abs(v.y)<=1 or v.y==FORD_Z) and not blocked.has(v)
func mark(x,z,t):
	var v=Vector2i(x,z)
	blocked[v]=true
	details[v]=t

func tree(x,z,h,pine=false):
	var p=ground
	cone(p,x,h*.35,z,.34*h/3,h*.72,.32*h/3,"593624",.5,7)
	for i in 4:
		var a=i*PI/2+rand(0,.4)
		rod(p,Vector3(x,h*.19,z),Vector3(x+.34*cos(a),.025,z+.34*sin(a)),.18,"67452d",.2,5)
	if pine:
		for i in 4:
			var w=h*(.46-i*.075)
			cone(p,x,h*(.39+i*.16),z,w,h*.4,w,["234847","286057","37705b","598557"][i],0,8,Vector3(0,i,0))
	else:
		var pal=pick([["a83e20","d66024","ed8b27","ffc64c"],["ae4a1b","d77b1e","efa731","ffda55"],["932d26","bb3a19","e6511e","fc8735"]])
		for i in 8:
			var a=i*2.4
			var v=Vector3(x,h*(.51+i*.048),z)+Vector3(cos(a),0,sin(a))*h*(.24-i*.021)
			rod(p,Vector3(x,h*.28,z),v,.14,WOOD,.35,6)
			var s=h*rand(.29,.45)
			gem(p,v.x,v.y,v.z,s,s*.93,s,pal[i/2],7,Vector3(.2,a,.16))
			gem(p,v.x+.12,v.y+s*.28,v.z-.12,s*.68,s*.5,s*.69,pal[min(3,i/2+1)],6)
	mark(x,z,"秋林  /  树干挡住了去路")
func lamp(x,z,y):
	var p=group(ground)
	if abs(x)==2: lamps.append(p)
	cone(p,x,y+.4,z,.17,.84,.17,WOOD,.78)
	for k in [0,.67,.98]:
		cone(p,x,y+k+.05,z,.27,.095,.27,"4c4140",1,6)
	cone(p,x,y+.87,z,.21,.27,.21,"ffda64",1,6,Vector3.ZERO,true)
	cone(p,x,y+1.16,z,.36,.25,.36,"986134",.08,6)
	var l=OmniLight3D.new()
	p.add_child(l)
	l.position=Vector3(x,y+.88,z)
	l.light_color=Color("ff902f")
	l.light_energy=.69
	l.omni_range=1.8
	l.omni_attenuation=1.4
func bridge():
	var p=ground
	for i in range(-2,3):
		var h=height(i)
		box(p,i,h-.37,0,.999,.61,3.25,"574e49")
		for j in 6:
			for s in 2:
				box(p,i-.25+s*.5,h-.064,-1.25+j*.5,.486,.125,.485,pick(STONE))
		for side in [-1,1]:
			for j in 2:
				box(p,i-.25+j*.5,h+.078,side*1.59,.49,.22,.29,"756963")
				box(p,i-.25+j*.5,h+.21,side*1.59,.486,.08,.32,pick(STONE))
			if i!=0:
				box(p,i,h-.56,side*1.55,.62,.95,.45,"665d5a")
			if abs(i)==2:
				box(p,i,h+.2,side*1.59,.42,.55,.42,"a99577")
				lamp(i,side*1.59,h+.48)
	for s in [-1,1]:
		for i in range(-4,5):
			var a=i*.275
			box(p,1.38*sin(a),-1.31+1.32*cos(a),s*1.655,.35,.29,.2,pick(STONE),Vector3(0,0,-a))
func campsite():
	var p=ground
	var x=-5
	var z=-2
	mark(x,z,"旅人营火  /  探索中点击可短休，恢复全队生命")
	for i in 12:
		var a=i*.524
		gem(p,x+.52*sin(a),.1,z+.52*cos(a),.33,.29,.28,pick(STONE),6)
		rod(p,Vector3(x+.37*sin(a),.07,z+.37*cos(a)),Vector3(x,.38,z),.12,WOOD)
	for i in 9:
		var n=group(p,Vector3(x+rand(-.19,.19),.18,z+rand(-.18,.18)))
		cone(n,0,.28,0,.29,.75,.3,pick(["ff9e2e","ffd04f","ff5c19"]),0,6,Vector3(.2,0,rand(-.3,.3)),true)
		fires.append(n)
	var l=OmniLight3D.new()
	p.add_child(l)
	l.position=Vector3(x,.68,z)
	l.light_color=Color("ff7226")
	l.light_energy=1.72
	l.omni_range=3.2
	for sx in [-1,1]:
		box(p,-6.5+sx*.55,.7,-4,.075,1.94,1.98,"cf7945" if sx<0 else "f7c883",Vector3(0,0,sx*.64))
		rod(p,Vector3(-6.5+sx*1.1,0,-3),Vector3(-6.5-sx*.14,1.66,-3),.09,WOOD)
		for j in [-4,-3,-5]:
			mark(-6.5+sx*.5,j,"旅人营帐  /  帐篷旁散落着木柴")
	rod(p,Vector3(-6.5,1.5,-5.2),Vector3(-6.5,1.5,-2.8),.1,WOOD)
	for j in 5:
		rod(p,Vector3(-7.8,.12+j*.11,-2.4),Vector3(-6.7,.12+j*.11,-2.4),.16,OAK)
	lamp(-7.8,-3,0)
func cart():
	var p=ground
	for x in [5,6,7]:
		mark(x,-3,"旧货车  /  辎重已被搬空")
	for i in 7:
		box(p,5.1+.3*i,.6,-3,.284,.15,1.3,OAK)
	for s in [-1,1]:
		for j in 3:
			box(p,6,.75+j*.195,-3+.62*s,2.2,.17,.09,["a45d33","c1834e","9a4a28"][j])
		for dx in [-.93,.93]:
			box(p,6+dx,.93,-3+.66*s,.12,.78,.1,WOOD)
		for i in 10:
			var a=i*TAU/10
			var b=(i+1)*TAU/10
			var v=Vector3(6,.49,-3+.81*s)
			var u=v+Vector3(.49*sin(a),.49*cos(a),0)
			rod(p,v,u,.068,OAK)
			rod(p,u,v+Vector3(.49*sin(b),.49*cos(b),0),.135,WOOD)
			gem(p,v.x,v.y,v.z,.28,.28,.33,"4b4442",6)
		box(p,4.2,.42,-3+.44*s,1.55,.12,.12,WOOD,Vector3(0,0,.2))
	for x in [5.48,6.3]:
		cone(p,x,1.1,-3,.62,1,.62,OAK,.95,10)
		for y in [.84,1.39,1.56]:
			cone(p,x,y,-3,.64,.07,.64,"444545",1,10)
func river_surface():
	var water=MeshInstance3D.new()
	water.mesh=PlaneMesh.new()
	water.mesh.size=Vector2(5.29,15.99)
	ground.add_child(water)
	water.position.y=-.583
	var shader=Shader.new()
	shader.code="""shader_type spatial;
	render_mode unshaded;
	float hash(vec2 p){
		return fract(52.982*fract(.06711*p.x+.005838*p.y));
	}
	float noise(vec2 xy){
		vec2 i=floor(xy);
		vec2 u=fract(xy);
		u=u*u*(3.-2.*u);
		return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),u.x),u.y);
	}
	void fragment(){
		vec2 p=(UV-.5)*vec2(5.29,15.99);
		float t=TIME*.41;
		float shore=smoothstep(1.22,2.43,abs(p.x)+.18*sin(3.*p.y));
		float v=noise(vec2(p.x*2.,p.y-t));
		vec2 flow=vec2(p.x*5.+sin(p.y*2.-t)*.5+v,p.y*1.77-t*1.4);
		float eddy=mix(noise(flow),noise(flow*1.9-.7*t),.26);
		vec3 base=mix(vec3(.055,.286,.345),vec3(.128,.566,.562),.38*v+.45*eddy+.36*shore);
		base+=vec3(.105,.205,.142)*smoothstep(.38,.98,shore);
		base+=vec3(.089,.166,.129)*(1.-smoothstep(.015,.049,abs(eddy-.74)));
		base+=vec3(.043,.069,.063)*step(.71,v);
		base*=.76+.24*smoothstep(1.25,2.05,abs(p.y));
		ALBEDO=base*vec3(1.22,1.08,1.08);
	}"""
	var sm=ShaderMaterial.new()
	sm.shader=shader
	water.material_override=sm
	water.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
func trails():
	for i in 93:
		var x=i*.247-11.362
		if abs(x)<2.72: continue
		var z=.34*sin(x)
		cone(ground,x,.012+i%5*.003,z,rand(.759,1.35),.013,rand(1.49,2.145),pick(["ae8b53","c29b62","b89256","b58e54"]),1,7)
		for j in 2:
			var sz=rand(.19,.51)
			cone(ground,x,.043,z+rand(-.751,.751),sz,.023,sz*.61,pick(["c7a370","d4b383","e0c28b","bd985e"]),.98,7,Vector3(0,rand(-.67,.67),0))
	for side in [-1,1]:
		for j in 27:
			var x=rand(2.68,2.998)*side
			var z=rand(-7.75,7.85)
			if abs(z)<1.52 or abs(z+5)<.69 or (side>0 and z>4.08 and z<6.42): continue
			for i in 7:
				var d=Vector3(rand(-.18,.18),rand(.126,.487),rand(-.175,.174))
				rod(ground,Vector3(x,-.13,z),Vector3(x,0,z)+d,.047,pick(["97b447","80a243","b3c259"]),.04,5)
	# Rope to moor the skiff and steel straps on the dock.
	rod(ground,Vector3(.553,-.121,4.219),Vector3(1.471,.264,4.544),.047,"c99655")
	for j in range(1,8,2):
		for x in [1.699,3.048]: cone(ground,x,.116,4.531+.241*j,.048,.012,.049,LEAD)

func build(root):
	rng.seed=591
	ground=group(root)
	var p=ground
	for layer in [[-1.51,18.45,.25,12.45,"302337"],[-1.35,18.52,.065,12.52,"ce9450"],[-1.18,18.34,.29,12.34,"573634"],[-1.035,18.28,.06,12.28,"ae7641"]]:
		box(p,0,layer[0],0,layer[1]+6,layer[2],layer[3]+4,layer[4])
	box(p,0,-.814,0,5.35,.43,16,"196671")
	river_surface()
	current=group(p)
	for i in 145:
		var x=rand(-2.34,2.34)
		var z=rand(-7.84,7.84)
		gem(current,x,-.582,z,rand(.019,.063),.015,rand(.09,.42),pick(["298591","309a9d","71c8b3","207580","227682"]),6)
	for side in [-1,1]:
		box(p,side*7.26,-.55,0,9.47,.89,16,"664535")
		box(p,side*7.26,-.088,0,9.48,.16,16,"849346")
		for i in 63:
			var z=rand(-7.9,7.9)
			var x=rand(2.28,2.73)*side
			gem(p,x,rand(-.54,-.33),z,rand(.48,.97),rand(.63,1.02),rand(.64,1.24),pick(["545457","6b6a6a","7b7967","626059"]),7)
			if abs(z)>1.8:
				gem(p,x-side*.37,-.596,z,.69,.04,.78,"62b8ac",8)
		for i in 790:
			var x=rand(2.64,11.55)*side
			var z=rand(-7.62,7.62)
			var path=abs(z-.38*sin(x))<rand(.65,1.28)
			path=path or (abs(z+5.14)<rand(.28,.83) and x>-4.9 and x<8.1) or (abs(abs(x)-3.56)<rand(.208,.613) and z<5.51 and z>-5.14) or (abs(x+8.722+sin(z*.74))<rand(.365,.711) and abs(z)<4.13)
			var color=pick(["ba955b","d5af70","b99863","c7a86e"]) if path else pick(["819647","93a754","718740","96aa51","84934a"])
			cone(p,x,rand(-.012,.003),z,rand(.56,1.26),.019,rand(.46,1.2),color,.98,7,Vector3(0,rand(0,5),0))
			if path:
				if i%4==0: cone(p,x,.031,z,rand(.18,.63),.021,rand(.19,.38),"d7bc8f",.94,6)
			elif i%2==0:
				for j in 3:
					cone(p,x+j*.065,.085,z,.1,rand(.13,.34),.084,pick(["52783f","9eae43","c2bf56"]),0,5,Vector3(.2,0,.45-j*.46))
				if i%5==0: gem(p,x,.23,z,.118,.12,.12,pick(["ffda66","fff1c7","e36732"]),6)
		for i in 90:
			box(p,rand(2.7,11.88)*side,.065,rand(-7.86,7.86),.095,.024,.15,pick(["edaa3e","b55324","e07829"]),Vector3(.13,rand(0,6),.11))
		for i in 14:
			var x=rand(2.85,11.8)*side
			var z=pick([-1,1])*rand(7.58,7.95)
			gem(p,x,0,z,rand(.45,1.29),rand(.38,1),rand(.53,1),pick(STONE),7)
	trails()
	bridge()
	campsite()
	cart()
	north=group(ground)
	ground=north
	mill()
	shallow()
	ground=p
	ruins()
	riverbank()
	grove()
	for t in [[-11,3,2.2,1],[-11,6,2.1,1],[-11,-4,3.6,1],[-10,-6,3.7],[-9,-5,2.6,1],[-8,-7,3.5,1],[-6,-7,2.6,1],[4,-7,3.4,1],[6,-7,4.1],[11,-7,3.4,1],[11,-6,3.8],[11,-3,3.2,1],[10,4,3.1],[9,5,2.2,1],[7,6,2.14,1],[-5,7,1.97,1],[10,6,2.34,1],[-4,6,2.446]]:
		tree(t[0],t[1],t[2],t.size()==4)
	for x in [-8,7]:
		for i in 3:
			box(p,x+i,.34,2.97,.126,.72,.13,WOOD)
		for y in [.23,.52]: box(p,x+1,y,2.97,2.27,.105,.1,OAK)
		for i in 3: mark(x+i,3,"木栅栏  /  无法穿越")
	for k in batches[ground]:
		for item in batches[ground][k]:
			var v=item[0].origin
			var dim=clamp(.11+.045*sin(v.x*1.2+v.z)+.03*cos(v.z*3),.06,.21)
			item[1]=item[1].darkened(dim)
	finish()
func update(t):
	wheel.rotation.x=t*.435
	for j in wisps.size():
		var q=fmod(t*.229+j*.167,1.0)
		wisps[j].position=Vector3(-4.899+q*q+.051*sin(j+t),3.959+q*1.922,-7.206)
		wisps[j].scale=Vector3.ONE*max(.005,1.23*sin(PI*q))
	for j in drifting.size():
		var d=drifting[j]
		var q=fmod(t*(.113+j*.0008)+j*.618,1.0)
		d[0].position=d[1]+Vector3(1.337*q+.312*sin(9*q),3.261*(1-q),.539*sin(q*6))
		d[0].rotation=Vector3(q*14,j+q*6,q*13)
		d[0].scale=Vector3.ONE*max(.001,sin(PI*q))

	current.position.z=sin(t*.96)*.125
	for i in fires.size():
		fires[i].scale.y=.85+.32*sin(t*7+i*3.2)+.14*cos(t*13+i)