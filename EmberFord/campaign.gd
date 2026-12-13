extends Node3D
const Figures=preload("res://figures.gd")
const Icons=preload("res://runes.gd").ICONS
const FONT=preload("res://Ford.ttf")
const MAPS={"forest":preload("res://maps/crossing.webp"),"crypt":preload("res://maps/abbey.webp")}
const SAVE="user://ember-sessions-v3.json"
const WHITE="f6ebd6"
const GOLD="f4c77a"
const MINT="8ee6c7"
const RED="ff9989"
const MUTED="adbbc9"
const TONES={"venom":"92c849","life":"56b895","ice":"6ab8e0","sun":"cd9347","gold":"c2a076","sky":"529cca","violet":"8669d8","lilac":"aa81db","rose":"c5638b","fire":"db6940"}
var server="http://127.0.0.1:8776"
var game={}
var units={}
var stats={}
var actor={}
var prop={}
var tables={}
var session={}
var saved=[]

var ver=0
var busy=false
var dm=true
var tick=0.0
var preclock=0.0
var screen=Vector2(1360,816)
var shift=Vector2.ZERO
var root=CanvasLayer.new()
var hud=Control.new()
var layers=Control.new()
var pane=Control.new()
var notice: Label

var labels={}
var models={}
var fig=Figures.new()
var cam=Camera3D.new()
var board=MeshInstance3D.new()
var anchor=Vector3(15,0,14)
var goal=anchor
var zoom=10.3
var yaw=0.0
var pitch=.975
var tool={}
var hover_at=-1
var preview={}
var prev={}
var costs={}
var view=""
var vdata={}
var fields={}
var icons={}
var weather=DirectionalLight3D.new()
var shots=[]
var clock=0.0
var aim_seq=0
var popup_at=0
var alert=""
var last_note=""
var art=2
var on_web=OS.has_feature("web")
var capture=false


var input_pending=false


var fx_label=[]

var nav_start=-1

var toolbuttons=[]

var host_pid=-1

func _ready():
	if on_web: server=JavaScriptBridge.eval("location.origin")
	elif OS.get_cmdline_user_args().has("standalone-check"):server="http://127.0.0.1:8736"
	scene()
	get_viewport().size_changed.connect(layout)
	layout()
	title_screen("正在连接本机房间服务…")
	var args=OS.get_cmdline_user_args()
	capture=args.size()>=2 and args[0].ends_with(".png")
	if not capture and FileAccess.file_exists(SAVE):
		var data=JSON.parse_string(FileAccess.get_file_as_string(SAVE))
		if data is Array: saved=data
	await connect_service()
	if tables.is_empty(): return
	if capture:
		if args[1]=="selftest":
			await selftest()
			return
		if args[1] in ["loot","camp","spill","campfire"]:pass
		elif args[1] in ["midnight","forge","forge2","snake","snakeaim"]:
			await request("midnight")
			popup_at=0
			if args[1] in ["forge","forge2"]:forge_page(0 if args[1]=="forge" else 7)
			if args[1]=="snake":
				await command({"op":"invoke","order":{"key":toolbuttons[1].item},"x":19,"y":16})
				impact_end=clock+.50
			if args[1]=="snakeaim":
				select_tool(toolbuttons[1])
				hover_at=16*48+19
				await preview_at(hover_at,true)
		elif args[1]=="trial":
			await request("trial")
			popup_at=0
			for e in prop.toolbar:
				if e.key=="燃烧之手":select_tool(e) 
			hover_at=15*48+19
			await preview_at(hover_at,true)
		elif args[1]=="map": await request("demo")
		elif args[1]=="pack": await request("pack")
		elif args[1]=="lobby": pass
		else: await request("practice")
		if args[1]=="pack": panel("bag")
		if args[1] in ["loot","camp","spill","campfire"]:
			await request("pack")
			dismiss()
			popup_at=0
			if args[1]=="loot":loot_window({"target":"practice-loot","key":units["practice-loot"].pack.items.back().id})
			if args[1]=="camp":panel("camp")
			if args[1] in ["spill","campfire"]:
				await command({"op":"bag","x":15,"y":14,"order":{"do":"throw","key":actor.pack.items[0].id}})
				popup_at=0
				flight_time=-1
				field_menu(14*48+15)
		if args[1]=="card": panel("sheet")
		if args[1]=="create": open_builder(false)
		if args[1]=="cast":
			popup_at=0
			hover_at=15*48+17
			for e in prop.toolbar:
				if e.key=="粉碎音波": select_tool(e)
			await preview_at(15*48+17,true)
		if args[1]=="tooltip":
			popup_at=0
			for child in hud.get_children():
				if child is Button and abs(child.position.x-839)<2 and child.position.y>720:
					child.mouse_entered.emit()
					hover_since=0
		for j in 8: await get_tree().process_frame
		await RenderingServer.frame_post_draw
		get_viewport().get_texture().get_image().save_png(args[0])
		get_tree().quit()

func _exit_tree():
	fig.clear()

func connect_service():
	var data=await post({"op":"tables"},1.7)
	if data.has("jobs") and data.get("schema")!=7:
		title_screen("请先退出旧版房间服务。")
		return
	if not data.has("jobs") and not on_web:
		var dir=ProjectSettings.globalize_path("res://room") if OS.has_feature("editor") else OS.get_executable_path().get_base_dir().path_join("room")
		var node=dir.path_join("node.exe")
		if not FileAccess.file_exists(node): node="node"
		if FileAccess.file_exists(dir.path_join("host.cjs")):
			host_pid=OS.create_process(node,[dir.path_join("host.cjs"),server.get_slice(":",2),(OS.get_environment("APPDATA").path_join("LanternTable/rooms") if OS.get_environment("APPDATA")!="" else OS.get_user_data_dir().path_join("rooms")),dir.get_base_dir(),str(OS.get_process_id())],false)
			for i in 8:
				await get_tree().create_timer(.36).timeout
				data=await post({"op":"tables"},1.3)
				if data.has("jobs"): break
	if data.has("jobs"):
		tables=data
		title_screen("")
	else: title_screen("房间服务未连接。请保留 room 文件夹，或启动配套服务后重试。")

func post(body,seconds=7.0):
	var http=HTTPRequest.new()
	add_child(http)
	http.timeout=seconds
	var error=http.request(server+"/api/room",["Content-Type: application/json"],HTTPClient.METHOD_POST,JSON.stringify(body))
	var result=null
	if error==OK:
		var r=await http.request_completed
		if r[1]>0 and r[3].size()>0:
			var parser=JSON.new()
			if parser.parse(r[3].get_string_from_utf8())==OK: result=parser.data
	http.queue_free()
	if result is Dictionary: return result
	return {"error":"连接中断，正在重试。"}

func packet(op,data={}):
	var body=session.duplicate()
	body.merge({"op":op,"native":true,"version":ver,"selected":actor.get("id","")},true)
	body.merge(data,true)
	return body

func request(op,data={},after="",payload={}):
	if busy: return
	var polling=op=="sync" and data.is_empty()
	if not polling: busy=true
	var orig=ver
	var rev_id=session.get("token","")
	var body=packet(op,data)
	if op in ["create","demo","practice","pack","trial","midnight","join"] or data.has("token"):
		body.selected=""
		body.version=-1
	var r=await post(body)
	if polling and (busy or orig!=ver or session.get("token","")!=rev_id): return
	busy=false
	if r.has("error"):
		message(r.error)
		return
	if not r.has("game"): return
	if polling and dm and game.turn!=r.game.turn and r.game.current and r.active!=r.game.current:
		await request("sync",{"selected":r.game.current,"version":-1})
		return
	var first=game.is_empty() or session.get("token")!=r.token
	var change=first or game.turn!=r.game.turn or game.scene.map!=r.game.scene.map or game.round!=r.game.round
	var old=units
	var oldmap=game.get("scene",{}).get("map","")
	ver=r.version
	session={"code":r.code,"who":r.who,"token":r.token}
	game=r.game
	dm=r.who=="DM"
	if first:
		saved=saved.filter(func(s):return s.token!=r.token)
		saved.push_front(session.merged({"name":game.title,"kind":op}))
		saved=saved.slice(0,18)
		var file=FileAccess.open(SAVE,FileAccess.WRITE) if not capture else null
		if file and not capture: file.store_string(JSON.stringify(saved))
		art=2
		yaw=0
		pitch=.975
		zoom=11.3 if op in ["trial","midnight"] else 9.7 if op=="pack" else (10.3 if game.round else 14.3)
	stats=r.stats
	prev=r.prev
	costs=r.dist
	units={}
	for u in game.units: units[u.id]=u
	actor=units.get(r.active,{})
	prop=stats.get(r.active,{})
	if change or op!="sync" or data.has("selected") or game.has("pending"): clear_tool()
	if change or op!="sync" or game.has("pending"): dismiss()
	elif view=="loot":loot_window(vdata)
	elif view=="floor":field_menu(float_cell)
	elif view=="camp":panel("camp",vdata)
	if game.has("pending"): after=""
	render_board(old,first or oldmap!=game.scene.map)
	if change or data.has("selected"):
		center(true)
	draw_ui()
	if after!="": panel(after,payload)
	elif op=="pack": panel("bag")
	if op=="create": open_builder(false)
	if op=="pack":message("凯恩受伤了。把治疗药水投向他正上方的空格，再点击药液饮用。")
	if first and op=="practice": message("演练  ·  按 0 选择粉碎音波，瞄准灰狼。红格会波及友军。")
	if not first and view=="" and not game.get("pending") and game.log and game.log.back().get("type") in ["chat","story","combat","roll","system"] and game.log.back().text!=last_note:
		message((game.log.back().get("by","")+"  "+game.log.back().text).left(42))
	if game.log:last_note=game.log.back().text
	if first and op=="midnight":message("按 1 放出灵蛇，点右侧的灰狼。按 2 记录锚点。J 遗物工坊。")
	if first and op=="trial":message("按 5 瞄准右侧油迹，或选蕾娜按 1 射断吊索。Alt 查看机关。")
	if first and op=="demo": message("探索  ·  点击地面移动。按住 Alt 查看交互点，右键拖动旋转，中键平移。")

func command(data,after="",payload={}):
	if busy or input_pending: return
	var c={"id":actor.get("id",""),"map":game.scene.map,"turn":game.turn}
	c.merge(data,true)
	await request("act",{"cmd":c,"selected":"" if c.op in ["start","end","travel","remove","stop","react"] else actor.get("id","")},after,payload)

func pick(id):
	if not busy and units.has(id):
		await request("sync",{"version":-1,"selected":id})
func message(s):
	alert=s
	popup_at=Time.get_ticks_msec()+3200
	if is_instance_valid(notice):
		notice.text=s
		notice.show()
func clear_tool():
	tool={}
	nav_start=-1
	preview={}
	aim_seq+=1
	hover_at=-1

func _process(dt):
	clock+=dt
	if game.is_empty():
		if is_instance_valid(info_box):update_hover()
		if is_instance_valid(notice):notice.visible=popup_at>Time.get_ticks_msec()
		return
	tick+=dt
	if tick>.86 and not busy and not input_pending and not capture:
		tick=0
		request("sync")
	if not anchor.is_equal_approx(goal):
		anchor=anchor.lerp(goal,1-exp(-dt*13))
		update_cam()
	if not capture:
		var pos=get_viewport().get_mouse_position()
		var h=-1 if minimal or view!="" or get_viewport().gui_get_hovered_control()!=null else cell(pos)
		if hover_at!=h:
			hover_at=h
			preview={}
			aim_seq+=1
			preclock=.045
		elif preclock>0:
			preclock-=dt
			if preclock<=0 and h>=0 and (tool.get("mode","").begins_with("cast|") or tool.get("mode")=="invoke"):
				preview_at(h)
	if is_instance_valid(notice):
		notice.text=alert if popup_at>Time.get_ticks_msec() else ""
		notice.visible=not notice.text.is_empty()
	animate_all(dt)
	layers.queue_redraw()
	update_hover()

func scene():
	var env=WorldEnvironment.new()
	env.environment=Environment.new()
	env.environment.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
	env.environment.ambient_light_color=Color("f5f0e7")
	env.environment.ambient_light_energy=.49
	add_child(env)
	weather.rotation_degrees=Vector3(-52,-36,0)
	weather.light_energy=.64
	weather.shadow_enabled=true
	weather.directional_shadow_max_distance=90
	add_child(weather)
	var mesh=PlaneMesh.new()
	mesh.size=Vector2(48,32)
	board.mesh=mesh
	board.position=Vector3(23.5,-.043,15.5)
	board.material_override=StandardMaterial3D.new()
	board.material_override.albedo_texture=MAPS.forest
	board.material_override.roughness=1.0
	add_child(board)
	cam.projection=Camera3D.PROJECTION_ORTHOGONAL
	add_child(cam)
	add_child(root)
	for n in [layers,hud,pane]:
		root.add_child(n)
		n.mouse_filter=Control.MOUSE_FILTER_IGNORE
	layers.draw.connect(draw_layer)
	setup_hover()
func layout():
	screen=get_viewport().get_visible_rect().size
	shift=(screen-Vector2(1360,816))*.5
	hud.position=shift
	pane.position=shift
	layers.size=screen
	update_cam()
	if not game.is_empty(): draw_ui()
func center(snap=false):
	if actor.is_empty(): return
	goal=at(actor)+Vector3(0,0,.039*zoom).rotated(Vector3.UP,yaw)
	if snap:
		anchor=goal
		update_cam()
func update_cam():
	cam.size=zoom
	cam.position=anchor+Vector3(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch))*46
	cam.look_at(anchor)
func at(u): return Vector3(u.x,0,u.y)
func point(i): return Vector3(int(i)%48,0,int(i)/48)
func idx(u): return int(u.y)*48+int(u.x)
func xy(i): return {"x":int(i)%48,"y":int(i)/48}
func xy2(i): return {"x2":int(i)%48,"y2":int(i)/48}
func screen_pt(i): return cam.unproject_position(point(i))
func cell(pos):
	var v=Plane(Vector3.UP,0).intersects_ray(cam.project_ray_origin(pos),cam.project_ray_normal(pos))
	if v==null or v.x<-.5 or v.x>=47.5 or v.z<-.5 or v.z>=31.5: return -1
	return roundi(v.z)*48+roundi(v.x)
func person(i):
	for u in units.values():
		if idx(u)==i:return u
	return {}
func object_at(i):
	for item in game.scene.items:
		if idx(item)==i and (not item.get("concealed") or dm and Input.is_key_pressed(KEY_ALT)):return item
	return {}
func render_board(old,reset):
	var fx=game.get("fx",{})
	if fx.get("id","")!=fx_key:
		fx_key=fx.get("id","")
		if not reset and fx.has("center") and fx.has("origin") and fx.get("effect")!="投掷":
			impact_end=clock+(.86 if fx.get("effect")=="viper" else .56)
			var source=person(fx.origin)
			if source and models.has(source.id):models[source.id].swing=1.0
		if not reset and fx.get("effect")=="投掷":
			flight_start=int(fx.origin)
			flight_end=int(fx.center)
			flight_time=clock+.43
	board.material_override.albedo_texture=MAPS[game.scene.map]
	board.material_override.albedo_color=Color({"night":"8894cd","rain":"afbac8","day":"cfcbc4"}.get(game.scene.sky,"ffffff"))
	for id in models.keys():
		if not units.has(id) or reset:
			models[id].node.queue_free()
			models.erase(id)
	for u in units.values():
		var f=stats[u.id].p
		var kit=2 if "弓" in f.attack else (1 if f.attack in ["火焰箭","魔能爆"] or (stats[u.id].job in [1,6,10,11] and f.range<=5) else 0)
		var kind=(2 if int(u.k)==4 else 3) if u.k>=4 else (1 if stats[u.id].job in [1,2,3,6,9,10] else 0)
		var key=str(kind)+str(kit)+str(art)
		if models.has(u.id) and models[u.id].key!=key:
			models[u.id].node.queue_free()
			models.erase(u.id)
		if not models.has(u.id):
			var m=fig.make(self,kind,art,kit)
			m.node.scale=Vector3.ONE*.736
			m.node.position=at(u)
			m.node.rotation.y=-.41 if u.k>=4 else .265
			m.key=key
			m.route=[]
			m.swing=0.0
			models[u.id]=m
		var a=models[u.id]
		if old.has(u.id) and not reset:
			var before=old[u.id]
			if before.hp!=u.hp:
				fx_label.append([at(u),clock,u.hp-before.hp])
				if models.has(game.current): models[game.current].swing=1.0
			if idx(before)!=idx(u):
				a.route.clear()
				for n in u.get("trail",[]):
					if int(n)!=idx(before): a.route.append(point(n))
				if a.route.is_empty() or a.route.back()!=at(u):a.route.append(at(u))
				if a.route.size()>16:a.route=[at(u)]
func animate_all(dt):
	for id in models:
		var m=models[id]
		if not m.route.is_empty():
			var dest=m.route.front()
			var diff=dest-m.node.position
			m.node.rotation.y=atan2(diff.x,diff.z)
			m.node.position=m.node.position.move_toward(dest,dt*max(6.68,m.route.size()*3.0))
			if m.node.position.is_equal_approx(dest):m.route.pop_front()
		m.swing=maxf(0,m.swing-dt*2.8)
		fig.animate(m,clock+abs(hash(id))%13,not m.route.is_empty(),sin(m.swing*PI),units[id].hp<=0 or units[id].get("conditions",[]).has("倒地"))

func tile(i,c,edge="",thick=1.4):
	var p=point(i)
	var corners=PackedVector2Array()
	for v in [Vector3(-.48,0,-.48),Vector3(.48,0,-.48),Vector3(.48,0,.48),Vector3(-.48,0,.48)]:
		corners.append(cam.unproject_position(p+v))
	layers.draw_colored_polygon(corners,Color(c))
	if edge!="":
		corners.append(corners[0])
		layers.draw_polyline(corners,Color(edge),thick,true)
func ink(p,s,c,size=15):
	var v=FONT.get_string_size(s,HORIZONTAL_ALIGNMENT_LEFT,-1,size)
	var rect=Rect2((p-v*.5).round()-Vector2(6,2),v+Vector2(12,5))
	layers.draw_rect(rect,Color("101924ed"))
	layers.draw_rect(rect,Color(c).darkened(.43),false,1.2)
	layers.draw_string(FONT,(p+Vector2(-v.x*.5,size*.39)).round(),s,HORIZONTAL_ALIGNMENT_LEFT,-1,size,Color(c))
	return rect

func draw_layer():
	if game.is_empty(): return
	var s=game.scene
	if s.sky=="rain":
		for j in 128:
			var v=Vector2(fmod(j*78.34-clock*118+100000,screen.x),fmod(j*193.26+clock*731,screen.y))
			layers.draw_line(v,v+Vector2(-4,16),Color("afdfff60"),1.1)
	for v in s.walls: tile(v,"293143cf","d3b378bd")
	for v in s.hidden:
		if screen_pt(v).distance_squared_to(screen*.5)<screen.length_squared()*.33:
			tile(v,"4e345971" if dm else "131927ff")
	if not dm and s.fog:
		for v in s.seen:
			if not s.lit.has(v):tile(v,"15182777")
	draw_fields()
	if tool.get("mode") in ["throw","supply","invoke"] and actor:
		var r=int(tool.reach/5)
		for x in range(-r,r+1):
			for z in range(-r,r+1):
				if max(abs(x),abs(z))==r and actor.x+x>=0 and actor.x+x<48 and actor.y+z>=0 and actor.y+z<32:
					tile(idx(actor)+x+z*48,"ffbd6324","ebc471")
	if nav_start>=0 and hover_at>=0 and tool.get("mode")=="brush":
		var a0=xy(nav_start)
		var a1=xy(hover_at)
		var corners=PackedVector2Array()
		for v in [Vector3(mini(a0.x,a1.x)-.5,0,mini(a0.y,a1.y)-.5),Vector3(maxi(a0.x,a1.x)+.5,0,mini(a0.y,a1.y)-.5),Vector3(maxi(a0.x,a1.x)+.5,0,maxi(a0.y,a1.y)+.5),Vector3(mini(a0.x,a1.x)-.5,0,maxi(a0.y,a1.y)+.5)]:
			corners.append(cam.unproject_position(v))
		layers.draw_colored_polygon(corners,Color("77dbcf47"))
		corners.append(corners[0])
		layers.draw_polyline(corners,Color(MINT),2,true)
	if actor.has("id") and not minimal:
		if tool.is_empty() and game.round>0 and actor.id==game.current and prop.allowed:
			for k in costs:
				if costs[k]<=game.move: tile(int(k),"65f7bb0b","98ead03c",1)
		if hover_at>=0:
			if tool.is_empty() and costs.has(str(hover_at)):
				var v=hover_at
				for j in 128:
					if not prev.has(str(v)):break
					layers.draw_circle(screen_pt(v),3.4,Color("ff8c67" if game.round and costs[str(v)]>game.move else "f9de98"))
					v=int(prev[str(v)])
			tile(hover_at,"ffcf751c","ffe0aa",2)
		if nav_start>=0:tile(nav_start,"e1913daa","ffc050")
		for v in preview.get("cells",[]):
			var t=person(v)
			var risk=not t.is_empty() and preview.get("friends",[]).has(t.id)
			tile(v,"ec394f70" if risk else "c089ff44","ff6354" if risk else "d6b2ff",2)
		for id in tool.get("legal",{}):
			if tool.legal[id] and units.has(id):tile(idx(units[id]),"f2c35729","e6b160")
		var origin=cam.unproject_position(models[actor.id].node.position)
		layers.draw_arc(origin,screen.y/zoom*.405,0,TAU,36,Color(GOLD),2.6,true)
	if hover_at>=0 and tool.get("mode") in ["attack","bolt","off"] and actor:
		var dest=screen_pt(hover_at)
		layers.draw_dashed_line(screen_pt(idx(actor)),dest,Color("ffd995cf"),2,6)
		layers.draw_arc(dest,14+sin(clock*4),0,TAU,36,Color("ffe4a7"),2,true)
		if object_at(hover_at).get("device")=="cord":tile(hover_at+48,"ec394f70","ff6354",2)
	var show_all=Input.is_key_pressed(KEY_ALT) and not minimal
	for o in s.items:
		if o.get("concealed") and not show_all:continue
		var i=idx(o)
		if not minimal and (show_all or i==hover_at or not o.get("fixed",false)):
			if o.kind in ["trap","story"] and not dm and not o.get("revealed"):continue
			tile(i,"d4ba4536","f3d38b")
			if o.get("device"):draw_device(o,i)
			if i==hover_at or show_all: ink (screen_pt(i)+Vector2(0,-17),o.name+(" · 锁" if o.get("locked") else ""),GOLD,13)
			elif not o.get("device") and not o.get("fixed",false) and o.kind in ["chest","prop","trap"]:field_prop(screen_pt(i),o)
	for d in game.get("store",{}).get("drops",[]):
		if not minimal and d.map==s.map:
			var lp=screen_pt(idx(d))
			if idx(d)==hover_at or show_all:ink(lp,"拾取",MINT,12)
			else:
				layers.draw_circle(lp,13,Color("10212cde"))
				layers.draw_arc(lp,13,0,TAU,32,Color(MINT),1.45,true)
				layers.draw_polyline(PackedVector2Array([lp+Vector2(-6,-2),lp+Vector2(0,4),lp+Vector2(6,-2)]),Color(MINT),2,true)
				layers.draw_line(lp+Vector2(0,-7),lp+Vector2(0,4),Color(MINT),2)
				layers.draw_line(lp+Vector2(-6,7),lp+Vector2(6,7),Color(MINT),2)
	if game.get("mark") and abs(Time.get_unix_time_from_system()*1000-game.mark.at)<8500:
		layers.draw_arc(screen_pt(idx(game.mark)),19+sin(clock*7)*5,0,TAU,36,Color(GOLD),3)
	labels.clear()
	for u in units.values():
		var m=models[u.id]
		var p=cam.unproject_position(m.node.position+Vector3.UP*((2.021 if m.key[1]=="1" else 1.718) if u.hp else .43))
		if minimal or not Rect2(-32,40,screen.x+64,screen.y-90).has_point(p):continue
		var tracked=is_instance_valid(hover_icon) and hover_icon.get_meta("unit","")==u.id
		if tracked:
			layers.draw_arc(cam.unproject_position(m.node.position),screen.y/zoom*(.47+.03*sin(clock*5)),0,TAU,48,Color(GOLD),3,true)
		if not tracked and not show_all and idx(u)!=hover_at and not tool.get("legal",{}).get(u.id,""):
			if u.hp<=0:layers.draw_circle(p,4.0,Color(RED))
			continue
		var c=GOLD if u.id==actor.get("id") else (MINT if u.k<4 else RED)
		var txt=("隐 · " if u.get("veiled") else "")+u.name+" "+str(int(u.hp))
		if u.hp==0:txt=u.name+" · "+("搜身" if u.k>=4 else "倒地")
		if tool.get("legal",{}).get(u.id,""):txt+="  "+tool.legal[u.id]
		for rect in labels.values():
			if abs(p.y-rect.get_center().y)<23 and abs(p.x-rect.get_center().x)<90:p.y-=24
		labels[u.id]=ink(p,txt,c,13 if zoom>13 else 14)
	for f in fx_label.duplicate():
		if clock-f[1]>1.3:fx_label.erase(f)
		else: ink(cam.unproject_position(f[0]+Vector3.UP*(.69+clock-f[1])),"%+d"%f[2],MINT if f[2]>0 else RED,21)

func clean(n):
	for child in n.get_children():
		n.remove_child(child)
		child.queue_free()
func skin(bg,border,r=7,w=1):
	var style=StyleBoxFlat.new()
	style.bg_color=Color(bg)
	style.border_color=Color(border)
	style.set_corner_radius_all(r)
	style.set_border_width_all(w)
	return style
func place(n,p,x,y,w,h):
	n.position=Vector2(x,y)
	n.size=Vector2(w,h)
	if n is Button or n is Label or n is LineEdit:
		n.add_theme_font_override("font",FONT)
	p.add_child(n)
	return n
func slab(p,x,y,w,h,color="101924f5",border="756044",r=9):
	var q=place(Panel.new(),p,x,y,w,h)
	q.add_theme_stylebox_override("panel",skin(color,border,r))
	return q
func txt(p,s,x,y,w,h,sz=16,c=WHITE,align=1):
	var q=place(Label.new(),p,x,y,w,h)
	q.mouse_filter=Control.MOUSE_FILTER_IGNORE
	q.horizontal_alignment=align
	q.vertical_alignment=VERTICAL_ALIGNMENT_CENTER
	q.clip_text=true
	q.add_theme_font_size_override("font_size",sz)
	q.add_theme_color_override("font_color",Color(c))
	q.text=str(s)
	return q
func btn(p,s,x,y,w,h,cb,on=false,off=false,sz=16):
	var q=place(Button.new(),p,x,y,w,h)
	q.focus_mode=Control.FOCUS_NONE
	q.mouse_default_cursor_shape=Control.CURSOR_POINTING_HAND
	q.text=s
	q.clip_text=true
	q.disabled=off
	q.add_theme_font_size_override("font_size",sz)
	q.add_theme_color_override("font_color",Color(GOLD if on else WHITE))
	q.add_theme_color_override("font_disabled_color",Color("8d99a2"))
	q.add_theme_color_override("font_hover_color",Color("fff3c8"))
	q.add_theme_stylebox_override("normal",skin("563b24" if on else "22313f","e7b46b" if on else "445260"))
	q.add_theme_stylebox_override("pressed",skin("745635","ffdfa5"))
	q.add_theme_stylebox_override("hover",skin("47403a","f6c075"))
	q.add_theme_stylebox_override("disabled",skin("19232f","314050"))
	q.pressed.connect(cb)
	return q
func tip(b,s):return tell(b,s.split(" · ")[0],s)
func title_screen(info):
	minimal=false
	hud.show()
	info_box.hide()
	clear_tool()
	dismiss()
	clean(hud)
	game={}
	session={}
	units={}
	actor={}
	prop={}
	labels={}
	for m in models.values():m.node.queue_free()
	models={}
	anchor=Vector3(21,0,14)
	goal=anchor
	zoom=26
	yaw=0
	pitch=1.13
	update_cam()
	board.material_override.albedo_texture=MAPS.forest
	board.material_override.albedo_color=Color("82766a")
	layers.queue_redraw()
	slab(hud,0,0,1360,816,"060e1c67","00000000",0)
	slab(hud,205,104,950,602,"0c1621f7","b28c56",16)
	txt(hud,"暮 火 纪 事",250,132,860,68,43,GOLD)
	txt(hud,"L A N T E R N    T A B L E      /      G O D O T    0.7",240,200,880,32,15,MUTED)
	txt(hud,"选 择 冒 险",259,265,395,35,17,MINT,0)
	txt(hud,"最近房间    ·    仅在本机保存身份",713,265,384,35,16,MINT,0)
	if not tables.is_empty():
		for j in 5:
			var entry=[["midnight","午夜当铺   ·   新","灵蛇戒指、亡者耳语与遗物工坊"],["trial","无声渡口","探索施法、悬石、符文与双持"],["practice","战斗演练","三级法师先手，试试范围法术和反应"],["demo","完整冒险","主持四名冒险者，探索渡口与地窖"],["pack","行囊演练","投掷、药液、搜身与扎营"]][j]
			var b=btn(hud,"",258,298+j*49,394,46,request.bind(entry[0]),j==0)
			txt(b,entry[1],15,0,359,24,16,GOLD if j==0 else WHITE,0)
			txt(b,entry[2],15,21,369,22,13,MUTED,0)
		btn(hud,"创建房间  ·  DM",258,548,190,47,panel.bind("host"),true)
		btn(hud,"车卡加入",459,548,193,47,open_builder.bind(true))
		for j in min(saved.size(),5):
			var r=saved[j]
			var role="主持人" if r.who=="DM" else "玩家"
			btn(hud,r.name.left(9)+"   "+r.code+"   / "+role,707,312+j*55,391,46,request.bind("sync",r))
		if saved.is_empty():
			txt(hud,"暂无存档。新建后自动保存进度。",706,366,390,42,16,MUTED)
	else:
		btn(hud,"重试连接",259,326,393,55,connect_service)
	txt(hud,info if info!="" else "本机服务  ·  多窗口可同房，未开放公网",260,615,515,53,15,MUTED,0)
	btn(hud,"进入微缩渡口  ·  0.2",803,616,296,49,diorama)
	toast()
func diorama():
	get_tree().change_scene_to_file("res://main.tscn")
func toast():
	if is_instance_valid(notice):notice.queue_free()
	notice=txt(hud,"",331,74-shift.y,698,32,14,GOLD)
	notice.add_theme_stylebox_override("normal",skin("101824f5","ac8853",16))
	notice.hide()
func back_lobby():
	if not busy:
		popup_at=0
		title_screen("")
# Small, monochrome glyphs for table controls. Paths share a 24-unit grid.
const MARKS={
	"viper":"M13 8 C19 9 19 14 13 14 L8 14 C2 14 2 21 9 21 H15 C23 21 23 11 20 8 M13 8 L10 9 L5 5 L9 2 L15 3 L16 6 Z M8 7 L7 10 M11 9 L10 11 M5 5 L2 5 M10 5 h.3 M9 18 H16",
	"hour":"M5 3 H19 M5 21 H19 M7 3 V6 C7 10 17 14 17 18 V21 M17 3 V6 C17 10 7 14 7 18 V21 M10 7 H14 M10 18 L12 16 L14 18 Z",
	"echo":"M5 19 Q0 11 9 6 Q13 0 18 5 L22 9 L17 8 Q17 16 8 20 L3 22 Z M5 17 L12 10 M14 6 h.1 M11 19 L14 22 M17 15 Q22 16 20 21",
	"mirror":"M3 8 Q8 1 17 6 L20 9 M20 4 V9 H15 M21 16 Q16 23 7 18 L4 15 M4 20 V15 H9 M12 8 L15 12 L12 16 L9 12 Z",
	"rain":"M5 14 Q0 12 4 8 Q6 7 7 8 C7 1 17 1 17 8 Q24 8 20 14 H5 M8 17 L6 21 M13 17 L11 21 M18 17 L16 21",
	"portal":"M5 21 V10 A7 7 0 0 1 19 10 V21 M9 18 V10 A3 3 0 0 1 15 10 V18 M12 15 V21 M10 19 L12 21 L14 19",
	"nova":"M12 2 L14 8 L21 4 L17 11 L23 14 L16 15 L17 22 L12 17 L6 22 L7 15 L1 13 L7 10 L4 4 L10 8 Z M12 10 V14 M10 12 H14",
	"bloom":"M12 21 Q3 20 2 11 Q10 11 12 19 Q14 11 22 11 Q21 20 12 21 M8 10 Q7 7 12 2 Q17 7 16 10 L12 15 Z",
	"shell":"M12 2 L21 6 Q21 18 12 22 Q3 18 3 6 Z M12 6 L16 11 L12 17 L8 11 Z",
	"eye":"M2 12 Q12 0 22 12 Q12 24 2 12 Z M16 12 A4 4 0 1 0 8 12 A4 4 0 1 0 16 12 M12 2 V4 M12 20 V22",
	"moon":"M20 15 A9 9 0 1 1 10 3 A8 8 0 0 0 20 15 Z M17 2 L18 6 L22 7 L18 8 L17 12 L16 8 L12 7 L16 6 Z",
	"oath":"M12 22 L4 13 C-2 5 9 1 12 8 C15 1 26 5 20 13 Z M3 12 H8 L10 9 L13 16 L15 12 H21",
	"quill":"M3 22 L15 10 M6 18 Q4 4 21 2 L19 9 L14 11 H18 Q15 18 6 18 Z M12 21 H21",
	"sheet":"M12 2 L20 6 L19 15 L12 22 L5 15 L4 6 Z M12 6 V17 M8 10 H16",
	"team":"M3 19 Q3 14 8 14 H15 Q20 14 20 19 M15 7 A4 4 0 1 1 7 7 A4 4 0 1 1 15 7 M18 5 Q22 8 18 11 M2 11 Q-1 8 3 5",
	"log":"M12 2 L22 8 L20 18 L12 22 L3 17 L2 7 Z M2 7 L12 9 L22 8 M12 9 L12 22 M12 2 L7 8 L3 17 L12 9 L20 18 L17 8 Z",
	"dm":"M2 6 L7 11 L12 3 L17 11 L22 6 L19 17 H5 Z M6 20 H18 M12 12 V14",
	"room":"M4 21 H20 M6 21 V9 A6 6 0 1 1 18 9 V21 M10 21 V9 L18 6 M13 14 H14",
	"store":"M3 10 V8 Q3 5 6 5 H18 Q21 5 21 8 V19 H3 Z M3 10 H21 M10 10 V14 H14 V10 M7 5 V10 M17 5 V10",
	"start":"M3 21 L20 4 M20 4 L15 5 M20 4 L19 9 M5 14 L10 19 M21 21 L4 4 L5 9 M4 4 L9 5 M14 19 L19 14",
	"stop":"M5 22 V3 Q9 1 13 4 T21 4 V14 Q17 16 13 14 T5 13",
	"end":"M5 4 L13 12 L5 20 M13 4 L21 12 L13 20",
	"center":"M12 2 V7 M12 17 V22 M2 12 H7 M17 12 H22 M20 12 A8 8 0 1 1 4 12 A8 8 0 1 1 20 12 M11 12 H13",
	"declare":"M3 4 H21 V16 H13 L8 21 V16 H3 Z M7 8 H17 M7 12 H13",
	"up":"M4 12 L12 4 L20 12 M4 20 L12 12 L20 20",
	"down":"M4 4 L12 12 L20 4 M4 12 L12 20 L20 12",
	"wolf":"M3 3 L9 7 H15 L21 3 L19 14 L12 21 L5 14 Z M7 11 L10 13 M17 11 L14 13 M11 17 H13",
	"foe":"M3 8 L7 9 Q12 0 17 9 L21 8 L18 14 L15 20 H9 L6 14 Z M8 12 L10 13 M16 12 L14 13 M10 17 H14"
}
var minimal=false

var hover_icon=null
var hover_detail=""
var hover_head=""
var hover_since=0
var hover_warn=""
var info_box
var info_title
var info_text
var info_warn
var hint_chip
var activity_y=0.0
func sigil(b,key,side=26,offset=Vector2.ZERO,tint="ffffff"):
	if not icons.has(key):
		var svg=Icons.get(key,Icons.book)
		if MARKS.has(key):
			svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48"><path d="'+MARKS[key]+'" fill="none" stroke="#fff0cf" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>'
		var bitmap=Image.new()
		if bitmap.load_svg_from_string(svg,1.5)!=OK:return
		icons[key]=ImageTexture.create_from_image(bitmap)
	var p=place(TextureRect.new(),b,0,0,side,side)
	p.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	p.texture=icons[key]
	p.position=((b.size-Vector2.ONE*side)*.5+offset).round()
	p.modulate=Color(tint)
	p.mouse_filter=Control.MOUSE_FILTER_IGNORE
func dot(parent,x,y,w,h,c,r=2):
	var p=slab(parent,x,y,w,h,c,c,r)
	p.mouse_filter=Control.MOUSE_FILTER_IGNORE
	return p
func medallion(u):
	if u.k>=4:return "wolf" if u.k==5 else "foe"
	return ["sheet","粉碎音波","dash","治愈真言","rage","激励","燃火","气","lay","bow","龙息","脆弱诅咒"][int(stats[u.id].job)]
func glass(p,x,y,w,h,cb,lit=false,r=7,base="0c1724df",line="ae9268ac"):
	var b=btn(p,"",x,y,w,h,cb)
	b.add_theme_stylebox_override("normal",skin("634529ec" if lit else base,"ffd68b" if lit else line,r,2 if lit else 1))
	b.add_theme_stylebox_override("hover",skin("644d32f3","ffdb94",r,2))
	b.add_theme_stylebox_override("pressed",skin("302933f0","fff1bb",r,2))
	return b
func icon_button(x,y,key,title,detail,action,w=39,lit=false):
	var b=glass(hud,x,y,w,w,action,lit,10)
	sigil(b,key,round(w*.6))
	return tell(b,title,detail)
func tell(b,title,detail="",warn=""):
	b.mouse_entered.connect(func():
		hover_icon=b
		hover_head=title
		hover_detail=detail
		hover_warn=warn
		hover_since=Time.get_ticks_msec())
	b.mouse_exited.connect(func():
		if hover_icon==b:hover_icon=null)
	return b
func setup_hover():
	info_box=slab(root,0,0,306,94,"0b1521f7","b59c78",10)
	info_box.z_index=30
	info_box.mouse_filter=Control.MOUSE_FILTER_IGNORE
	info_title=txt(info_box,"",14,8,278,27,17,GOLD,0)
	info_text=txt(info_box,"",14,39,278,40,14,WHITE,0)
	info_text.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
	info_warn=txt(info_box,"",14,78,278,23,14,RED,0)
	info_box.hide()
func update_hover():
	move_float()
	info_box.hide()
	if minimal and view=="":return
	if is_instance_valid(hover_icon) and hover_icon.is_inside_tree() and hover_icon.is_visible_in_tree() and (view=="" or paper.is_ancestor_of(hover_icon)):
		if Time.get_ticks_msec()-hover_since<105:return
		info_title.text=hover_head
		info_text.text=hover_detail
		info_warn.text=hover_warn
		var height=ceili(FONT.get_multiline_string_size(hover_detail,HORIZONTAL_ALIGNMENT_LEFT,276,14).y)+8
		info_text.size.y=height
		info_warn.position.y=39+height
		info_box.size.y=46+height+(25 if hover_warn else 0)
		var rect=hover_icon.get_global_rect()
		var top=rect.position.y-info_box.size.y-12
		if view=="" and rect.position.y>screen.y*.68:top=minf(top,activity_y+shift.y-info_box.size.y-14)
		if top<8:top=rect.end.y+12
		info_box.position=Vector2(clamp(rect.get_center().x-153,8,screen.x-314),top)
		info_box.show()
	if game.is_empty() or view!="" or not is_instance_valid(hint_chip):return
	var h=""
	if not is_instance_valid(hover_icon) and not game.get("pending") and (not capture or hover_at>=0):
		if tool:
			h=preview.get("error","")
			if not h:h=preview.get("caution","")
			if not h and preview.has("cells"):
				var aim_name=tool.get("name","")
				var victims=preview.get("targets",[]).size()
				var oils=game.scene.get("zones",[]).filter(func(z):return z.kind=="oil" and preview.cells.has(float(idx(z)))).size()
				var impact="范围内 %d 人"%victims if victims else "空地"
				if aim_name=="燃烧之手" and oils:impact+="   ·   引燃 %d 处灯油"%oils
				if tool.get("mode")=="invoke":impact={"viper":"体质豁免 DC 13   ·   中毒 3 轮","swap":"尝试交换位置","echo":"聆听遗言","blink":"瞬移至此","tale":"交由主持人裁定"}.get(tool.effect,impact)
				if aim_name=="沉默术":impact="压制声控符文   ·   言语施法受阻"
				if tool.get("shape")=="单体" and not victims:impact="将落空，仍消耗法术位"
				h=aim_name+"   ·   "+impact
			if not h:
				h=tool.get("name","选择目标")+"   ·   Esc 取消"
				if tool.get("mode") in ["attack","bolt","off"] and hover_at>=0:
					var obj=object_at(hover_at)
					var t=person(hover_at)
					var aim_range=5*maxi(abs(int(actor.x)-hover_at%48),abs(int(actor.y)-hover_at/48))
					var what=t.name+"  "+tool.get("legal",{}).get(t.id,"") if t else (obj.get("name","空地"))
					h=tool.name+"  →  "+what+"   ·   %d 尺"%aim_range
					if obj.get("device")=="cord":h+="   ·   断裂后落石"
					if obj.get("device")=="wall":h+="   ·   耐久 %d"%obj.get("integrity",12)
				if tool.has("reach") and hover_at>=0:
					var distance=5*maxi(abs(int(actor.x)-hover_at%48),abs(int(actor.y)-hover_at/48))
					h=tool.name+"    %d / %d 尺"%[distance,tool.reach]+("   ·   超出距离" if distance>tool.reach else "")
		elif hover_at>=0:
			var unit=person(hover_at)
			if local_zones(hover_at):h=ZONE_NAMES[local_zones(hover_at)[0].kind]+"   ·   点击互动"
			elif unit:
				var a=stats[unit.id]
				h="%s    %d / %d HP   ·   AC %d   %s"%[unit.name,unit.hp,a.p.hp,a.ac,a.state]
			elif object_at(hover_at):h=object_at(hover_at).name+"   ·   互动"
			elif costs.has(str(hover_at)) and costs[str(hover_at)]>0:h="%d 尺"%costs[str(hover_at)]
	hint_chip.visible=h!=""
	if h:
		hint_chip.text=h
		var w=clampf(FONT.get_string_size(h,HORIZONTAL_ALIGNMENT_LEFT,-1,14).x+30,60,640)
		hint_chip.size.x=w
		var p=(screen_pt(hover_at) if capture and hover_at>=0 else get_viewport().get_mouse_position())-shift
		hint_chip.position=Vector2(clampf(p.x+15,4-shift.x,1355+shift.x-w),clampf(p.y+16,62-shift.y,activity_y-39))
func card_hint(u):
	var a=stats[u.id]
	var traits=""
	for item in u.get("pack",{}).get("items",[]):
		if item.get("magic") and item.get("worn") and item.magic.when>=2 and not item.get("unknown") and (not item.get("bind") or item.get("bound")):
			traits+="\n%s  ·  %s  %d/%d"%[item.name,tables.forge.triggers[int(item.magic.when)],item.charges,item.max]
	return "%s   ·   %d 级   ·   %s\n生命 %d / %d    护甲 %d    先攻 %d\n%s"%[a.p.title,a.lv,"队友" if u.k<4 else "敌方",u.hp,a.p.hp,a.ac,u.get("init",0),a.state if a.state else a.zone]+traits
func draw_ui():
	if game.is_empty():return
	clean(hud)
	hud.visible=not minimal or game.has("pending")
	hover_icon=null
	toolbuttons=[]
	var fight=game.round>0
	var left=15-shift.x
	var top=13-shift.y
	var edge=1345+shift.x
	var bottom=802+shift.y
	if not fight:
		var camp=glass(hud,left+207,top,166,39,panel.bind("camp"),false,18)
		txt(camp,time_now()+"   ·   扎营",3,0,160,38,14,GOLD)
		tell(camp,"营地与时间   C","查看每人补给、昼夜与休息。"+(" 火把余 %d 分钟"%ceili((actor.get("torch",0)-game.world.tick)/10.0) if actor.get("torch",0)>game.world.tick else ""))
	var badge=glass(hud,left,top,199,39,panel.bind("room"),false,18)
	txt(badge,game.scene.name.left(6),9,1,102,36,16,WHITE)
	txt(badge,"第 %d 轮"%game.round if fight else "探索",110,1,78,36,15,GOLD)
	dot(badge,111,10,1,19,"aa8c63")
	tell(badge,"房间    "+session.code,("主持人" if dm else "玩家")+"   ·   "+prop.get("zone","")+"\nTab 房间设置     H 隐藏界面     Alt 名牌")
	if fight:
		var order=game.order
		var amount=mini(16,order.size())
		var ww=mini(54,740/maxi(1,amount))
		var start=clampi(order.find(game.current)-7,0,order.size()-amount)
		for j in amount:
			var u=units.get(order[start+j],{})
			if not u:continue
			var active=u.id==game.current
			var x=680-ww*amount*.5+j*ww
			var q=glass(hud,x,top,ww-5,44,pick.bind(u.id),active,18,"0c1724d9","ceaa71cc" if actor.get("id")==u.id else "6f797e99")
			var c=MINT if u.k<4 else RED
			q.set_meta("unit",u.id)
			sigil(q,medallion(u),24,Vector2(0,-3),"b1f6ee" if u.k<4 else "ff9382")
			var length=(ww-21)*clampf(u.hp/maxf(1,stats[u.id].p.hp),0,1)
			dot(q,8,35,ww-21,3,"543a3a")
			if length>0:dot(q,8,35,length,3,c)
			if active:dot(q,ww*.5-5,48,6,6,GOLD,3)
			tell(q,u.name+("   ·   行动中" if active else ""),card_hint(u))
	for j in 5:
		var key=["center","team","log","dm" if dm else "sheet","room"][j]
		var cb=center if j==0 else panel.bind(key)
		icon_button(edge-(5-j)*44,top,key,["居中   F","队伍与先攻","骰桌与战报   Enter","主持工具   M" if dm else "角色卡   I","房间   Tab"][j],["V 切换远近视角，中键平移，右键旋转。","切换角色，查看队伍生命与状态。","掷骰、聊天、查阅战斗结果和声明行动。","场景、裁定、休息与物品。" if dm else "查看技能、属性和职业。","房间码、棋子造型和返回大厅。"][j],cb)
	activity_y=bottom-60
	if not actor:
		if dm:btn(hud,"＋  创建冒险者",568,bottom-49,224,46,open_builder.bind(false),true)
	else:
		var u=actor
		var a=prop
		var q=glass(hud,left,bottom-57,191,57,panel.bind("sheet"),false,15)
		sigil(q,medallion(u),30,Vector2(-67,0))
		txt(q,u.name,51,3,92,25,15,GOLD,0)
		txt(q,"%d / %d"%[u.hp,a.p.hp],51,26,94,19,14,MINT,0)
		txt(q,"AC\n%d"%a.ac,145,3,41,46,13,WHITE)
		dot(q,50,48,91,3,"683f3b")
		if u.hp>0:dot(q,50,48,91*minf(1,u.hp/maxf(1,a.p.hp)),3,MINT)
		tell(q,u.name+"    ·    角色卡   I",card_hint(u))
		draw_bar(bottom)
	hint_chip=txt(hud,"",0,0,100,28,14,WHITE)
	hint_chip.add_theme_stylebox_override("normal",skin("081523dc","a88b60aa",10))
	hint_chip.hide()

	if game.get("pending"):
		var p=game.pending
		var owner=units.get(p.by,{})
		var allowed=dm or owner.get("owner")==session.who
		slab(hud,345,162,670,103,"11192bf7","e7b771")
		txt(hud,owner.get("name","")+"   ·   反应窗口    "+p.kind,357,166,646,38,18,GOLD)
		btn(hud,"使用反应",389,209,279,43,react.bind(true),true,not allowed)
		btn(hud,"放弃",685,209,279,43,react.bind(false),false,not allowed)
	toast()
func react(yes):
	command({"op":"react","target":game.pending.key,"value":int(yes)})
func draw_bar(bottom):
	var own=actor.id==game.current and prop.allowed
	var choices=[{"key":"move","icon":"move","name":"移动","cost":"移动","tone":"life","desc":"点地面移动，离开敌人身边可能引发借机攻击。"}]
	choices.append_array(prop.toolbar)
	if not game.round:
		for k in [["store","共享仓库","队伍共同保管的物品"],["book","法术书","查看与更换准备法术"],["declare","自由声明","提出行动并由主持人裁定"]]:
			choices.append({"key":k[0],"icon":k[0],"name":k[1],"cost":"自由","desc":k[2],"tone":"gold"})
	var cols=mini(18,choices.size())
	var step=mini(53 if game.round else 48,886/cols)
	var rows=ceili(choices.size()/float(cols))
	var start=680-cols*step*.5
	var y=bottom-rows*step
	activity_y=y-28
	var rail=slab(hud,start-5,y-4,cols*step+6,rows*step+6,"07111cbc","bf9b62ae",12)
	for j in choices.size():
		var ch=choices[j]
		var x=start+(j%cols)*step
		var k=y+(j/cols)*step
		var chosen=tool.get("key","move")==ch.key
		var why=ch.get("why","")
		var color=Color(TONES.get(ch.tone,"bc9358"))
		var b=glass(hud,x,k,step-4,step-4,select_tool.bind(ch),chosen,7,color.darkened(.76).to_html(false)+"da",color.darkened(.18))
		sigil(b,ch.icon,29,Vector2(1,0),color.lightened(.64).to_html())
		if ch.get("mode")=="invoke":
			dot(b,step*.31,step-7,step*.32,2,color.lightened(.18),1)
		if j>0 and j<=10:txt(b,str(j%10),1,-1,12,16,11,"f5e7cf")
		var accent={"附赠":GOLD,"反应":"98cfff","自由":"b7afd5","移动":MINT}.get(ch.cost,MINT)
		if ch.has("uses"):
			dot(b,step-20,step-21,16,16,"081620",6)
			txt(b,str(int(ch.uses)),step-20,step-22,16,18,12,GOLD)
		elif ch.get("rank",0)>0:txt(b,["","Ⅰ","Ⅱ"][int(ch.rank)],step-20,step-21,15,16,11,"e4cbff")
		else:dot(b,step-14,step-14,5,5,accent,3)
		if why:b.modulate=Color(.54,.57,.62,.97)
		if ch.key=="attack" and "弓" in prop.p.attack and prop.has("ammo"):
			txt(b,str(int(prop.ammo)),step-28,step-24,23,20,12,GOLD)
		var cost=ch.cost if game.round or ch.cost=="自由" else "探索"
		if ch.get("rank",0)>0:cost+="   ·   %d 环"%ch.rank
		if ch.has("uses"):
			cost="遗物 · 余 %d 次"%ch.uses
		tell(b,ch.name+"     "+cost,ch.desc,why)
		toolbuttons.append(ch)
	if not game.round:
		var counter=""
		for j in 2:
			if prop.maximum[j]>0:counter+=["Ⅰ","Ⅱ"][j]+" %d/%d   "%[actor.get(["slots","upper"][j],0),prop.maximum[j]]
		if actor.get("focus"):counter+=actor.focus.name+" · "+str(int(actor.focus.left))+" 轮"
		if counter!="":
			var wide=clampf(FONT.get_string_size(counter,HORIZONTAL_ALIGNMENT_LEFT,-1,13).x+22,90,360)
			var info=slab(hud,680-wide/2,y-32,wide,25,"081526d9","a181527e",11)
			txt(info,counter.strip_edges(),0,0,wide,24,13,"dfd3ff")
			tell(info,"探索资源","攻击或施法推进 6 秒。法术位照常消耗，专注持续至到期或中断。")
		if tool.get("base",0)==1 and prop.maximum[1]>0:icon_button(1239+shift.x,bottom-47,"up" if tool.rank==1 else "down","切换环阶","改用另一个环阶。",upcast,43,true)
		if dm:icon_button(1294+shift.x,bottom-51,"start","掷先攻 · 进入战斗","探索中可以自由出手，由主持人决定何时进入回合制。",command.bind({"op":"start"}),51,true)
		return
	var strip=slab(hud,498,y-32,364,28,"081526df","a181527e",11)
	var resources=[["动作",own and game.action,MINT],["附赠",own and game.bonus,GOLD],["反应",not actor.get("reacted",false),"98cfff"]]
	for j in 3:
		var r=resources[j]
		dot(strip,12+54*j,11,7,7,r[2] if r[1] else "5a595a",4)
		txt(strip,r[0],22+54*j,0,32,27,13,r[2] if r[1] else "87898d")
	txt(strip,"%d 尺"%(game.move if actor.id==game.current else 0),170,0,52,27,14,MINT)
	var counter=""
	for j in 2:
		if prop.maximum[j]>0:counter+=["Ⅰ","Ⅱ"][j]+" %d/%d   "%[actor.get(["slots","upper"][j],0),prop.maximum[j]]
	txt(strip,counter if counter else "移动余量",225,0,131,27,13,"d9c2ff")
	tell(strip,"本轮资源","绿灯表示动作，金色表示附赠动作，蓝色表示反应。暗色表示已用或不可用。\n尺数为剩余移动距离，罗马数字标明法术环阶。")
	var edge=1345+shift.x
	icon_button(edge-154,bottom-47,"stop" if dm else "declare","结束战斗" if dm else "声明行动","返回自由探索。" if dm else "向主持人提出行动。",confirm_cmd.bind("结束本次战斗并返回探索？",{"op":"stop"}) if dm else panel.bind("log"),43)
	if tool.get("base",0)==1 and prop.maximum[1]>0:
		icon_button(edge-106,bottom-47,"up" if tool.rank==1 else "down","改用二环" if tool.rank==1 else "改用一环","切换本次施法的法术位。",upcast,43,true)
	else:icon_button(edge-106,bottom-47,"book","法术书","查看当前法术与准备列表。",panel.bind("spells"),43)
	icon_button(edge-56,bottom-56,"end","结束回合   Space" if own else "定位当前行动者","按先攻顺序交给下一位。" if own else "切回正在行动的单位。",turn_end,56,true)

func turn_end():
	if not game.round or game.get("pending"):return
	if actor.id!=game.current or not prop.allowed:pick(game.current)
	else:command({"op":"end"})

func upcast():
	var rank=3-int(tool.rank)
	if not (actor.slots if rank==1 else actor.get("upper",0)):
		message("该环法术位已用尽。")
		return
	tool=tool.duplicate()
	tool.rank=rank
	tool.name=tool.key
	tool.desc="使用 %d 环    "%rank+tool.desc.get_slice("    ",tool.desc.count("    "))
	draw_ui()

func cancel_aim():
	clear_tool()
	draw_ui()
func select_tool(ch):
	if view!="" or busy:return
	if ch.key in ["store","book","declare"]:panel({"store":"store","book":"spells","declare":"log"}[ch.key]);return
	if ch.key=="bag":panel("bag");return
	if ch.get("why",""):message(ch.why);return
	if ch.get("mode")=="invoke" and ch.reach==0:
		command({"op":"invoke","order":{"key":ch.item}})
		return
	if ch.key=="swap":bag_action("equip",prop.swap,"");return
	if ch.cost=="反应":message("满足触发条件时会自动弹出反应窗口。");return
	if ch.key=="move" or tool.get("key")==ch.key:cancel_aim();return
	var mode=ch.get("mode","")
	if ch.key=="potion":
		for v in actor.pack.items:
			if v.base=="治疗药水":aim({"key":"potion","name":"治疗药水","mode":"drink","item":v.id});return
	if mode.begins_with("manual|"):
		aim(ch)
	elif mode=="" or mode=="release":
		command({"op":"disengage" if ch.key=="quick" else ch.key,"value":ch.get("value",0)})
	else:aim(ch)
func aim(ch):
	dismiss()
	clear_tool()
	tool=ch.duplicate()
	if tool.get("mode","").begins_with("cast|") and not tool.has("rank"):tool.rank=0
	draw_ui()
func preview_at(i,force=false):
	var stamp0=aim_seq
	var req={"name":tool.name,"id":actor.id}
	if tool.get("mode")=="invoke":req.item=tool.item
	var r=await post(packet("preview",req.merged(xy(i))))
	if stamp0==aim_seq and (i==hover_at or force):preview=r
	return r
func target(i):
	if busy or input_pending:return
	var t=person(i)
	var mode=tool.get("mode","")
	if mode=="invoke":
		input_pending=true
		var selected_item=tool.item
		var r=await preview_at(i,true)
		input_pending=false
		if tool.get("item")!=selected_item:return
		if r.get("error",""):message(r.error);return
		var cmd=xy(i).merged({"op":"invoke","order":{"key":selected_item}})
		if r.get("confirm",""):
			cmd.confirm=r.confirm
			confirm_cmd(r.caution+"  ·  "+"、".join(r.friends.map(func(id):return units.get(id,{}).get("name","同伴"))),cmd)
		else:command(cmd)
	elif mode.begins_with("cast|"):
		input_pending=true
		var r=await preview_at(i,true)
		input_pending=false
		if r.get("error",""):message(r.error);return
		if not tool.has("rank"):return
		var cmd=xy(i).merged({"op":"cast","text":tool.name,"value":int(tool.rank),"target":r.targets.front() if r.targets else ""})
		if r.get("confirm",""):
			cmd.confirm=r.confirm
			var list=[]
			for id in r.targets+r.friends.filter(func(f):return not r.targets.has(f)):
				if units.has(id):list.append(units[id].name)
			confirm_cmd(r.caution+"    ·    "+"、".join(list),cmd)
		else:command(cmd)
	elif mode.begins_with("manual|"):
		command(xy(i).merged({"op":"slot" if tool.rank else "cantrip","text":tool.name,"value":tool.rank}))
	elif mode in ["attack","bolt","off"]:
		var cmd=xy(i).merged({"op":mode})
		var obj=object_at(i)
		var risk=t
		if t and (t.hp>0 or t.k<4):cmd.target=t.id
		elif obj.get("device")=="cord":risk=person(i+48)
		if risk and (actor.k>=4)==(risk.k>=4) and (actor.id!=risk.id or obj.get("device")=="cord"):
			cmd.confirm=risk.id
			confirm_cmd(("落石会波及 " if obj.get("device")=="cord" else "攻击友方  ·  ")+risk.name,cmd)
		else:command(cmd)
	elif mode=="brush":
		if nav_start<0:nav_start=i;message("已选第一个角，再点另一个角。点同一格即可只修改一格。")
		else:command({"op":"brush","text":tool.paint}.merged(xy(nav_start)).merged(xy2(i)))
	elif mode=="place":
		var cmd=tool.cmd.duplicate(true)
		if cmd.op=="item":cmd.item.merge(xy(i),true)
		else:cmd.merge(xy(i),true)
		command(cmd)
	elif mode in ["throw","supply"]:
		var cmd=xy(i).merged(tool.cmd if mode=="supply" else {"op":"bag","order":{"do":"throw","key":tool.item}})
		if t and (t.k>=4)==(actor.k>=4) and ((mode=="throw" and t.id!=actor.id) or cmd.get("name")=="bind"):
			cmd.confirm=t.id
			confirm_cmd("目标是 "+t.name+"  ·  "+("碰撞可能造成伤害，药液不会自动治疗。" if mode=="throw" else "将尝试捆绑这位同伴。"),cmd)
		else:command(cmd)
	elif mode!="":
		if not t:message("点选角色脚下的格子或名牌。");return
		var cmd={"op":mode,"target":t.id}
		if mode=="drink":cmd.merge({"order":{"do":"drink","key":tool.item}});cmd.op="bag"
		var assist=mode in ["drink","lay"]
		if ((actor.k>=4)==(t.k>=4))!=assist and mode!="aid":
			cmd.confirm=t.id
			confirm_cmd(("治疗敌方  ·  " if assist else "攻击友方  ·  ")+t.name,cmd)
		else:command(cmd)
	elif local_zones(i) and not Input.is_key_pressed(KEY_SHIFT):field_menu(i)
	elif t and not Input.is_key_pressed(KEY_SHIFT):
		if t.hp<=0 and t.id!=actor.get("id"):loot_window({"target":t.id})
		elif ground_items(i) or t.get("tied"):field_menu(i)
		elif game.round and actor.id==game.current and t.k>=4 and actor.k<4 and prop.allowed:
			command({"op":"attack","target":t.id})
		else:pick(t.id)
	else:
		var item=object_at(i)
		if not Input.is_key_pressed(KEY_SHIFT):
			for d in game.get("store",{}).get("drops",[]):
				if d.map==game.scene.map and idx(d)==i:
					loot_window({"cell":i});return
			if item:
				panel("object",item)
				return
		if prop.get("allowed",false):command(xy(i).merged({"op":"move"}))
		else:message("请选择自己控制的英雄。")
func confirm_cmd(s,c):panel("confirm",{"text":s,"cmd":c})
var drag=0.0
func _unhandled_input(e):
	if e is InputEventKey and e.pressed and not e.echo and e.keycode==KEY_ESCAPE:
		if view!="":dismiss()
		elif minimal:
			minimal=false
			hud.show()
		elif game:cancel_aim()
		return
	if not game:return
	if minimal and view =="":
		if e is InputEventKey and e.pressed and e.keycode in [KEY_H,KEY_ESCAPE]:
			minimal=false
			hud.show()
		if not e is InputEventMouseMotion and not (e is InputEventMouseButton and e.button_index in [MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]):return
	if view!="":
		if e is InputEventKey and e.pressed and not e.echo and e.keycode==KEY_L and view=="loot":loot_take("",1,false)
		return
	if e is InputEventKey and e.pressed and not e.echo:
		match e.keycode:
			KEY_H:
				if not game.get("pending"):
					minimal=not minimal
					hud.visible=not minimal
					labels.clear()
			KEY_F:center()
			KEY_B:panel("bag")
			KEY_C:panel("camp")
			KEY_I:panel("sheet")
			KEY_SPACE:turn_end()
			KEY_J:
				if dm:panel("forge")
			KEY_M:panel("dm" if dm else "team")
			KEY_TAB:panel("room")
			KEY_ENTER:panel("log")
			KEY_V:zoom=12.0 if zoom>19 else 27.0;update_cam()
		if e.keycode>=KEY_0 and e.keycode<=KEY_9:
			var index=e.keycode-KEY_0 if e.keycode!=KEY_0 else 10
			if index<toolbuttons.size():select_tool(toolbuttons[index])
	if e is InputEventMouseMotion:
		if e.button_mask & MOUSE_BUTTON_MASK_RIGHT:
			drag+=e.relative.length()
			yaw-=e.relative.x*.008
			pitch=clamp(pitch+e.relative.y*.006,.49,1.42)
			update_cam()
		elif e.button_mask & MOUSE_BUTTON_MASK_MIDDLE:
			goal-=(Vector3.RIGHT*e.relative.x+Vector3.BACK*e.relative.y/sin(pitch)).rotated(Vector3.UP,yaw)*zoom/screen.y
			goal=goal.clamp(Vector3.ZERO,Vector3(47,0,31))
			anchor=goal
			update_cam()
	if e is InputEventMouseButton:
		var i=cell(e.position)
		if e.button_index==MOUSE_BUTTON_RIGHT:
			if e.pressed:drag=0.0
			elif drag<5 and i>=0:
				if tool:cancel_aim()
				elif local_zones(i) or ground_items(i) or (person(i) and (person(i).get("tied") or person(i).id==actor.get("id") or person(i).hp==0)):field_menu(i)
				elif object_at(i):panel("object",object_at(i))
				elif person(i):pick(person(i).id)
				else:command(xy(i).merged({"op":"ping"}))
		elif e.pressed:
			if e.button_index==MOUSE_BUTTON_LEFT:
				if not e.shift_pressed and Input.is_key_pressed(KEY_ALT):
					for id in labels:
						if labels[id].has_point(e.position):i=idx(units[id]);break
				if i>=0:target(i)
			elif e.button_index in [MOUSE_BUTTON_WHEEL_UP,MOUSE_BUTTON_WHEEL_DOWN]:
				zoom=clamp(zoom*(.89 if e.button_index==MOUSE_BUTTON_WHEEL_UP else 1.12),5.4,31.0)
				update_cam()

var paper
var draft={}
var prepare=[]
var page_index=0
var dice_mode=0
var saved_name=""
var pick_join=false
var join_code=""
func dismiss():
	hover_icon=null
	if is_instance_valid(notice) and notice.get_parent()==root:
		notice.queue_free()
		toast()
	view=""
	clean(pane)
	fields={}
func panel(type,context={}):
	dismiss()
	view=type
	vdata=context
	page_index=int(context.get("page",0))
	if type=="gear":
		gear_window(context)
		return
	var titles={"forge":"遗物工坊    /    DM","camp":"营火与补给","free":"其他用途","furniture":"场景互动","atlas":"地图物件与宝箱","guide":"操作指南","challenge":"设置联合检定","steal":"主持人裁定","record":"冒险者档案","relic":"队伍遗物","host":"开设新房间","room":"房间与存档","builder":"创建角色    /    PHB 2014","sheet":"角色与检定","team":"队伍和先攻","spells":"法术书","log":"骰桌与冒险日志","bag":"随身行囊","store":"共享仓库","kit":"套组清单","loot":"搜身与战利品","dm":"主持人工具","object":"场景互动","newitem":"添加场景物件","confirm":"确认行动","deal":"转交与交易","give":"发放物品","requests":"自由行动与裁定","status":"角色状态","deals":"待处理交易","gear":"物品操作","upgrade":"提升等级"}
	slab(pane,-shift.x,-shift.y,screen.x,screen.y,"050b16ae","00000000",0)
	paper=slab(pane,209,93,942,630,"101c29fc","a88859",14)
	txt(paper,titles.get(type,"冒险"),31,13,484,49,24,GOLD,0)
	txt(paper,("" if type=="builder" else actor.get("name",""))+"    "+session.get("code",""),514,16,307,41,15,MUTED,2)
	btn(paper,"关闭",841,18,78,39,dismiss)
	slab(paper,24,68,894,1,"65513a","65513a",0)
	match type:
		"host":
			desc("房间保存在本机。可在另一个窗口输入房间码，以玩家身份加入。",133)
			input("title","冒险名称",37,199,865,"余烬渡口")
			option("party",["空房间 · 玩家自行车卡","预设四人队伍 · 可立即探索"],39,264,860)
			btn(paper,"创建并成为 DM",37,363,865,59,new_room,true)
		"room":
			desc(game.title+"   /   "+("主持人" if dm else "玩家")+"    ·    在本机另一窗口输入此码加入",100)
			txt(paper,session.code,41,143,570,60,34,MINT,0)
			btn(paper,"复制房间码",641,149,252,49,copy_code)
			desc("按 H 隐藏界面，按住 Alt 查看名牌与物件。房间由本机服务自动存档。",235)
			btn(paper,"主持工具" if dm else "查看队伍",37,284,418,56,panel.bind("dm" if dm else "team"),true)
			btn(paper,"操作指南",475,284,423,56,panel.bind("guide"))
			for j in 4:btn(paper,["写实比例","二次元","彩绘微缩","低多边形"][j],37+j*217,381,204,46,set_art.bind(j),art==j)
			desc("上方仅更改本机的棋子造型。房间每次操作后自动存档。",446)
			btn(paper,"返回大厅",38,527,859,53,back_lobby)
		"confirm":
			desc(vdata.text,179,GOLD)
			desc("该操作将按当前房间状态结算。",228)
			btn(paper,"返回",45,353,405,57,dismiss)
			btn(paper,"确认执行",470,353,425,57,confirmed,true)
		"team":
			for j in range(page_index*10,min((page_index+1)*10,units.size())):
				var u=game.units[j]
				var a=stats[u.id]
				btn(paper,"%s  ·  %s    HP %d/%d   AC %d     %s"%[u.name,a.p.title,u.hp,a.p.hp,a.ac,a.state],28,83+(j%10)*45,882,40,choose_unit.bind(u.id),actor.get("id")==u.id)
			pager(units.size(),10)
			if dm:btn(paper,"车卡",368,554,171,45,open_builder.bind(false),true,game.round>0)
		"camp","free","furniture":expedition_panel(type)
		"forge":workshop()
		"builder":builder()
		"atlas","guide","challenge","steal","record","relic":reference_panel(type)
		"sheet":sheet()
		"spells":spell_panel()
		"log":log_panel()
		"dm","status","object","newitem","give","upgrade":dm_panel(type)
		"bag","store","kit","loot","gear","deals","deal":inventory_panel(type)
		"requests":request_panel()
	if is_instance_valid(notice):notice.queue_free()
	notice=txt(root,"",233+shift.x,744+shift.y,894,43,16,GOLD)
	notice.add_theme_stylebox_override("normal",skin("101824fe","bd9a5d",13))
	notice.hide()
func desc(s,y,c=WHITE):
	return txt(paper,s,39,y,866,35,16,c,0)
func pager(n,limit):
	if n<=limit:return
	btn(paper,"上一页",30,556,117,42,paginate.bind(-1),false,page_index==0)
	txt(paper,"%d / %d"%[page_index+1,ceili(float(n)/limit)],157,556,87,42,16,MUTED)
	btn(paper,"下一页",790,556,119,42,paginate.bind(1),false,n<=(page_index+1)*limit)
func paginate(d):
	var x=vdata.duplicate()
	x.page=page_index+d
	panel(view,x)
func input(key,placeholder,x,y,w,value=""):
	var ed=place(LineEdit.new(),paper,x,y,w,43)
	ed.placeholder_text=placeholder
	ed.text=value
	ed.max_length=280
	ed.add_theme_font_size_override("font_size",16)
	ed.add_theme_stylebox_override("normal",skin("0b1420","45596b"))
	fields[key]=ed
	return ed
func option(key,opts,x,y,w,index=0):
	var q=place(OptionButton.new(),paper,x,y,w,43)
	q.add_theme_font_override("font",FONT)
	q.add_theme_font_size_override("font_size",16)
	q.add_theme_stylebox_override("normal",skin("233542","536675"))
	q.fit_to_longest_item=false
	q.clip_text=true
	q.get_popup().add_theme_font_override("font",FONT)
	q.get_popup().add_theme_font_size_override("font_size",16)
	for item in opts:q.add_item(str(item))
	q.select(index)
	fields[key]=q
	return q
func val(k):return fields[k].text.strip_edges()
func num(k):return fields[k].selected
func names_of(a):
	return a.map(func(i):return i.name)
func new_room():request("create" if num("party")==0 else "demo",{"title":val("title")})
func copy_code():
	DisplayServer.clipboard_set(session.code)
	message("已复制房间码。")
func set_art(j):
	art=j
	render_board({},true)
	panel("room")
func confirmed():
	var cmd=vdata.cmd
	dismiss()
	command(cmd)
func choose_unit(id):
	dismiss()
	pick(id)
const PAGES=["身份","血统与职业","属性","技能","语言与工具","核对"]
const STANDARD=[15,14,13,12,10,8]
var details={}
var generated=""
var build_page=0
var draft_id=0
var score_values=[]
var ability_text
func open_builder(joining):
	pick_join=joining
	join_code=""
	draft=tables.templates[0].duplicate(true)
	generated=""
	details={}
	build_page=0
	panel("builder")
func save_main():
	if view!="builder" or build_page!=0 or not fields.has("name"):return
	draft.name=val("name")
	draft.bio=val("bio")
	if pick_join:join_code=val("code").to_upper()
	for k in ["race","bg","alignment","branch"]:
		draft[k]=num(k)
func job_change(j):
	save_main()
	var old=draft
	draft=tables.templates[j].duplicate(true)
	for k in ["name","bio","alignment","race","face","extra","bg","trick","dragon","layered"]:
		draft[k]=old[k]
	if old.method!=0:
		for k in ["method","base","dice"]:draft[k]=old[k]
	generated=""
	panel("builder")
func change_race(j):
	draft.face=0
	save_main()
	panel("builder")
func title_at(s,x,y,w=266):
	txt(paper,s,x,y,w,24,14,MUTED,0)
func to_page(p):
	save_main()
	if p>=3:
		if not (await resolve_build()):return
	build_page=p
	panel("builder")
func resolve_build():
	draft_id+=1
	var ticket=draft_id
	var signature=JSON.stringify([draft.job,draft.race,draft.bg,draft.branch,draft.school,draft.nature,draft.tongue])
	var r=await post({"op":"build","build":draft})
	if ticket!=draft_id or view!="builder":return false
	if r.has("error"):message(r.error);return false
	details=r
	if generated!=signature:
		generated=signature
		for k in ["trained","flex","expert","languages","tools"]:draft[k]=r.card[k]
	return true
func builder():
	var j=tables.jobs[draft.job]
	var race=tables.races[draft.race]
	for i in PAGES.size():btn(paper,PAGES[i],30+i*148,82,141,37,to_page.bind(i),i==build_page,false,15)
	match build_page:
		0:
			if pick_join:input("code","8 位房间码",34,143,278,join_code)
			else:txt(paper,"主持人添加冒险者",33,143,268,42,17,MINT,0)
			input("name","角色名  ·  最多 12 字",331,143,572,draft.name).max_length=12
			for i in 3:title_at(["职业","种族与亚种","背景"][i],35+i*296,202)
			option("job",names_of(tables.jobs),33,230,277,draft.job).item_selected.connect(job_change)
			option("race",names_of(tables.races),329,230,277,draft.race).item_selected.connect(change_race)
			option("bg",names_of(tables.backgrounds),625,230,277,draft.bg)
			title_at("职业分支   ·   %d 级启用"%j.branchAt,35,293,441)
			title_at("阵营",482,293)
			option("branch",j.branches,33,319,424,draft.branch)
			option("alignment",tables.alignments,480,319,422,draft.alignment)
			desc("初始装备   ·   "+j.gear,380,GOLD)
			input("bio","身世与冒险动机（可选）",33,430,869,draft.bio).max_length=220
			desc("可直接使用推荐属性与熟练，也可通过上方标签自选。切换职业会重排推荐值。",487,MUTED)
		1:
			desc(race.name+"   ·   "+race.traits,132,GOLD)
			var opts=[["face","面容",tables.faces[draft.race]]]
			if draft.race==11:
				opts.append(["extra","半精灵加值  +1",tables.abilities.slice(0,5),0])
				opts.append(["extra","半精灵加值  +1",tables.abilities.slice(0,5),1])
			if draft.race==8:opts.append(["dragon","龙裔先祖",tables.dragons])
			if draft.race==3:opts.append(["trick","高等精灵戏法",tables.arcana])
			if tables.styles[draft.job]:opts.append(["style","战斗风格",tables.styles[draft.job]])
			if draft.job==10 and draft.branch==0:opts.append(["lineage","龙族血脉",tables.dragons])
			if draft.job==9:
				opts.append_array([["terrain","偏好地形",tables.terrains],["foe","宿敌",tables.favored],["tongue","宿敌语言",tables.langs]])
				if draft.foe==13:opts.append_array([["people","类人宿敌 I",tables.peoples,0],["people","类人宿敌 II",tables.peoples,1]])
			if draft.job==3 and draft.branch==2:
				for i in 2:opts.append(["school","知识领域熟练",skill_names([4,5,7,8]),i,[4,5,7,8]])
			if draft.job==3 and draft.branch==3:
				opts.append_array([["nature","自然领域熟练",skill_names([9,7,13]),-1,[9,7,13]],["natureSpell","德鲁伊戏法",tables.natureMagic]])
			var sets=tables.spellSets.get(str(int(draft.job)),[])
			if sets:opts.append(["kit","初始法术",["第一套","第二套"]])
			opts.append(["layered","角色卡外观偏好",["简约","二次元"]])
			for i in opts.size():
				var e=opts[i]
				var x=33+295*(i%3)
				var y=181+83*(i/3)
				title_at(e[1],x,y)
				var ix=e[3] if e.size()>3 else -1
				var values=e[4] if e.size()>4 else (tables.langs if e[0]=="tongue" else range(e[2].size()))
				build_option(e[0],ix,e[2],values,x,y+25)
			if sets:
				desc("戏法    "+sets[draft.kit][0],436,MINT)
				desc("一环    "+sets[draft.kit][1],472)
			else:desc("角色卡保存外观选择。桌面仍使用房间中选择的立体棋子。",479,MUTED)
		2:ability_page()
		3:skills_page()
		4:
			desc("固定语言   ·   "+"、".join(details.fixed),135,GOLD)
			var languages=tables.langs.filter(func(l):return not details.fixed.has(l))
			var n=0
			for k in ["languages","tools"]:
				for i in draft[k].size():
					var pool=languages if k=="languages" else details.pools[i]
					var x=33+295*(n%3)
					var y=181+80*(n/3)
					title_at(("额外语言" if k=="languages" else "工具熟练")+"  "+str(i+1),x,y)
					build_option(k,i,pool,pool,x,y+25)
					n+=1
			if not n:desc("此组合没有额外语言或工具选择。",201,MUTED)
		5:
			desc("%s    ·    %s %s    /    %s    ·    %s"%[draft.name,race.name,j.name,tables.backgrounds[draft.bg].name,tables.alignments[draft.alignment]],137,GOLD)
			desc("分支    "+j.branches[draft.branch]+"     ·     "+j.features[0],179)
			var line=""
			for i in 6:line+=tables.abilities[i]+" "+str(int(details.total[i]))+"     "
			desc(line,225,MINT)
			desc("熟练    "+"、".join(skill_names(details.locked+draft.trained+draft.flex)),270)
			desc("工具    "+"、".join(draft.tools),311)
			desc("语言    "+"、".join(details.fixed+draft.languages),352)
			desc("装备    "+j.gear,395,GOLD)
			var l=desc(draft.bio,442,MUTED)
			l.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
			l.size.y=85
	btn(paper,"上一步",33,554,158,47,to_page.bind(build_page-1),false,build_page==0)
	btn(paper,"下一步",200,554,158,47,to_page.bind(build_page+1),false,build_page==5)
	btn(paper,"以新角色加入" if pick_join else "加入队伍",496,554,405,47,submit_card,true)
func build_option(k,index,labels,values,x,y):
	var value=draft[k][index] if index>=0 else draft[k]
	var selected=0
	for j in values.size():
		if (k=="layered" and int(value)==j) or (k!="layered" and values[j]==value):selected=j
	var q=option(k+str(index),labels,x,y,275,selected)
	q.item_selected.connect(change_choice.bind(k,index,values))
func change_choice(i,k,index,values):
	var next=values[i]
	if index<0:
		draft[k]=bool(next) if k=="layered" else next
	else:
		var previous=draft[k][index]
		for j in draft[k].size():
			if j!=index and draft[k][j]==next:
				if k=="tools" and not details.pools[j].has(previous):
					message("此工具已经选过。")
					panel("builder")
					return
				draft[k][j]=previous
		draft[k][index]=next
		if k in ["trained","flex"]:
			var valid=details.locked+draft.trained+draft.flex+[18]
			for j in draft.expert.size():
				if not valid.has(draft.expert[j]):draft.expert[j]=next
	panel("builder")
func skill_names(list):
	var out=[]
	for i in list:out.append(tables.skills[i] if i<18 else "盗贼工具")
	return out
func skills_page():
	desc("固定熟练    "+"、".join(skill_names(details.locked)),137,GOLD)
	var n=0
	for k in ["trained","flex","expert"]:
		var pool=[]
		if k=="expert":pool=details.locked+draft.trained+draft.flex+[18]
		else:
			for i in (tables.jobs[draft.job].pool if k=="trained" else range(18)):
				var locked=false
				for other in details.locked+draft["flex" if k=="trained" else "trained"]:
					if i==other:locked=true
				if not locked:pool.append(i)
		for i in draft[k].size():
			var x=33+295*(n%3)
			var y=181+83*(n/3)
			title_at({"trained":"职业技能","flex":"自由技能","expert":"专精"}[k]+"  "+str(i+1),x,y)
			build_option(k,i,skill_names(pool),pool,x,y+25)
			n+=1
	desc("从列表中改选。已选的同组技能会自动交换。",476,MUTED)
func score_mode(i):
	draft.method=i
	draft.dice=[]
	draft.base=tables.templates[draft.job].base.duplicate()
	if i==2:
		var totals=[]
		for j in 6:
			var dice=[randi_range(1,6),randi_range(1,6),randi_range(1,6),randi_range(1,6)]
			draft.dice.append(dice)
			totals.append(dice[0]+dice[1]+dice[2]+dice[3]-dice.min())
		totals.sort()
		for j in 6:draft.base[int(tables.jobs[draft.job].priority[j])]=totals[5-j]
	panel("builder")
func ability_page():
	for j in 3:btn(paper,["标准数组","27 点购点","4d6 去最低"][j],33+295*j,148,276,44,score_mode.bind(j),draft.method==j)
	score_values=range(8,16) if draft.method==1 else (draft.base.duplicate() if draft.method==2 else STANDARD)
	for i in 6:
		var x=34+146*i
		title_at(tables.abilities[i],x,228,133)
		var idx0=i if draft.method==2 else score_values.find(int(draft.base[i]))
		option("s"+str(i),score_values,x,262,131,idx0).item_selected.connect(swap_ability.bind(i))
		fields["s"+str(i)].set_meta("previous",idx0)
		if draft.method==2:
			var dice=draft.dice[i]
			txt(paper,"%d · %d · %d · %d"%dice,x,435,130,30,14,MUTED)
	ability_text=desc("",338,MINT)
	ability_text.size.y=74
	ability_summary()
	if draft.method==2:btn(paper,"重新掷骰",34,477,274,41,score_mode.bind(2))
	else:desc("种族加值在分配后计算。上方为基础值，下方为最终属性。",448,MUTED)
func ability_summary():
	var cost=0
	var line=""
	for i in 6:
		var v=int(draft.base[i])
		if draft.method==1:cost+=[0,1,2,3,4,5,7,9][v-8]
		v+=int(tables.races[draft.race].bonus[i])
		if draft.race==11 and (draft.extra[0]==i or draft.extra[1]==i):v+=1
		line+="%s %d (%+d)    "%[tables.abilities[i],v,floori((v-10)*.5)]
	ability_text.text=line+("\n剩余 %d / 27 点"%(27-cost) if draft.method==1 else "")
	ability_text.add_theme_color_override("font_color",Color(RED if cost>27 else MINT))
func swap_ability(choice,index):
	if draft.method!=1:
		var previous=int(fields["s"+str(index)].get_meta("previous",score_values.find(int(draft.base[index]))))
		for i in 6:
			if i!=index and num("s"+str(i))==choice:
				fields["s"+str(i)].select(previous)
				fields["s"+str(i)].set_meta("previous",previous)
				draft.base[i]=score_values[previous]
				break
	fields["s"+str(index)].set_meta("previous",choice)
	draft.base[index]=score_values[choice]
	ability_summary()
func submit_card():
	if busy:return
	save_main()
	if not (await resolve_build()):return
	if pick_join:await request("join",{"code":join_code,"card":draft})
	else:
		var previous=units.keys()
		await command({"op":"recruit","card":draft})
		for u in game.units:
			if not previous.has(u.id) and u.k<4:
				await request("sync",{"version":-1,"selected":u.id},"team")
				break
func sheet():
	var a=prop
	desc("%s    %s  %d 级   ·   HP %d / %d    AC %d    %s"%[a.p.race,a.p.title,a.lv,actor.hp,a.p.hp,a.ac,a.state],82,MINT)
	if actor.k<4:btn(paper,"冒险者档案与遗物",33,120,233,40,open_record,true)
	txt(paper,"选择下方属性、豁免或技能以检定",283,124,406,35,15,MUTED,0)
	option("mode",["劣势","普通","优势"],705,117,189,dice_mode+1).item_selected.connect(func(i):dice_mode=i-1)
	for i in 6:
		var x=30+i*148
		var bonus=floori((a.p.stats[i]-10)/2)
		btn(paper,"%s %d (%+d)"%[tables.abilities[i],a.p.stats[i],bonus],x,171,140,43,roll.bind({"op":"roll","die":20,"count":1,"ability":i,"value":bonus}),true)
		btn(paper,"豁免 %+d"%a.saves[i],x,219,140,37,roll.bind({"op":"save","value":i}))
	for j in 18:
		btn(paper,"%s  %+d"%[tables.skills[j],a.skills[j]],30+(j%3)*296,268+(j/3)*42,284,37,roll.bind({"op":"skill","value":j}))
	btn(paper,"法术书",32,550,207,48,panel.bind("spells"))
	btn(paper,"背包",251,550,208,48,panel.bind("bag"))
	btn(paper,"角色升级",471,550,207,48,panel.bind("upgrade"),false,not dm or a.lv>=3 or actor.k>=4 or game.round>0)
	btn(paper,"死亡豁免" if actor.hp<=0 else "队伍",687,550,212,48,command.bind({"op":"death"}) if actor.hp<=0 else panel.bind("team"))
func roll(c):
	c.mode=dice_mode
	command(c,"log")
func spell_panel():
	var b=prop.book
	if not b:
		desc("该角色当前没有法术书。",149)
		return
	desc("法术攻击  %+d      豁免 DC %d     一环 %d / %d      二环 %d / %d"%[b.hit,b.dc,actor.slots,prop.maximum[0],actor.get("upper",0),prop.maximum[1]],93,MINT)
	desc("戏法    "+b.cantrip,142)
	if not vdata.has("keep"):prepare=prop.known.filter(func(s):return not b.granted.split(" ").has(s))
	desc("已准备  %d  /  %d      天赋法术   %s"%[prepare.size(),b.ready,b.granted],191,GOLD)
	var all_names=[]
	for name in b.book.split(" ")+b.first.split(" "):
		if name!="" and not all_names.has(name) and not b.granted.split(" ").has(name):all_names.append(name)
	for s in prop.spellList:
		if s.base and not all_names.has(s.name) and not b.granted.split(" ").has(s.name):all_names.append(s.name)
	for j in min(24,all_names.size()):
		var n=all_names[j]
		btn(paper,n,31+(j%4)*220,253+(j/4)*45,210,40,switch_spell.bind(n),prepare.has(n),game.round>0 or not b.ready)
	btn(paper,"保存准备列表" if not game.round else "仅探索时可更换法术",32,543,863,54,command.bind({"op":"prepare","spells":prepare}),true,game.round>0 or not b.ready)
func switch_spell(n):
	if prepare.has(n):prepare.erase(n)
	else:prepare.append(n)
	panel("spells",{"keep":true})
func log_panel():
	var entries=game.log.duplicate()
	entries.reverse()
	for j in range(page_index*10,min(entries.size(),page_index*10+10)):
		var e=entries[j]
		var s=e.get("by","")+"    "+e.text+("   →   "+str(int(e.total)) if e.has("total") else "")
		var line=txt(paper,s,32,81+j%10*33,878,32,15,GOLD if e.has("total") else MINT if e.type=="story" else WHITE,0)
		line.tooltip_text=s
		line.mouse_filter=Control.MOUSE_FILTER_PASS
	option("die",["d4","d6","d8","d10","d12","d20","d100"],31,421,112,5)
	input("amount","骰数",151,421,89,"1")
	input("bonus","加值",248,421,84,"0")
	option("mode",["普通","优势","劣势"],344,421,115)
	btn(paper,"投骰",472,421,119,43,custom_roll,true)
	btn(paper,"检定",598,421,126,43,panel.bind("sheet"),false,not actor)
	btn(paper,"行动裁定",734,421,170,43,panel.bind("requests"))
	input("say","输入叙事、聊天或声明行动",31,484,595).text_submitted.connect(func(_s):say(false))
	btn(paper,"发言",641,484,108,44,say.bind(false))
	btn(paper,"声明行动",761,484,141,44,say.bind(true),true,not actor)
	pager(entries.size(),10)
	btn(paper,"刷新日志",365,553,196,44,panel.bind("log"))
func say(declare):
	command({"op":"declare" if declare else "chat","text":val("say")},"requests" if declare else "log")
func custom_roll():
	command({"op":"roll","die":[4,6,8,10,12,20,100][num("die")],"mode":[0,1,-1][num("mode")],"value":int(val("bonus")),"count":int(val("amount"))},"log")
func request_panel():
	var list=game.get("requests",[])
	if not list:desc("暂无待裁定的行动。可在骰桌输入自由行动。",146)
	for j in range(page_index*3,min(list.size(),page_index*3+3)):
		var r=list[j]
		var y=91+j%3*146
		var k=r.key
		desc(units.get(r.id,{}).get("name","")+"    "+r.text,y,GOLD)
		if r.get("results"):desc("、".join(r.results),y+37,MINT)
		elif r.get("tests"):btn(paper,"执行检定",33,y+42,237,43,command.bind({"op":"resolve","target":k},"requests"))
		elif dm:
			option(k,tables.skills,34,y+42,198)
			input(k+"dc","DC",246,y+42,91,"12")
			btn(paper,"发起检定",350,y+42,156,43,challenge.bind(k))
			btn(paper,"多项检定与叙事",33,y+91,473,38,panel.bind("challenge",r))
		if dm:
			input(k+"r","裁定文字",530,y+42,223)
			btn(paper,"裁定",761,y+42,133,43,rule.bind(k))
	pager(list.size(),3)
	btn(paper,"返回骰桌",346,554,238,47,panel.bind("log"))
func challenge(k):
	command({"op":"challenge","target":k,"tests":[{"skill":num(k),"dc":int(val(k+"dc")),"mode":0}]},"requests")
func rule(k):
	command({"op":"close","text":val(k+"r"),"target":k},"requests")

func bag_action(op,key,after="bag",target_id="",opts={}):
	var next={"target":target_id} if after=="loot" else {}
	if after=="kit":next={"key":key}
	command({"op":"bag","target":target_id,"order":{"do":op,"key":key}.merged(opts)},after,next)
func right_item(e,item):
	if e is InputEventMouseButton and e.pressed and e.button_index==MOUSE_BUTTON_RIGHT:panel("gear",item)
func gear_window(d):
	var v=d.v
	var actions=[]
	if d.from=="store":
		actions.append(["取回一件",bag_action.bind("withdraw",v.id,"store")])
		if dm and v.get("unknown"):actions.append(["鉴定",bag_action.bind("identify",v.id,"store","",{"where":"store"})])
	else:
		if v.slot:actions.append(["卸下" if v.get("worn")==v.slot else ("装备主手" if v.slot=="主手" else "装备"),bag_action.bind("equip",v.id)])
		if v.get("light"):actions.append(["卸下副手" if v.get("worn")=="副手" else "装备副手",bag_action.bind("unequipOff" if v.get("worn")=="副手" else "offhand",v.id)])
		if v.partsList:actions.append(["打开套组",panel.bind("kit",{"key":v.id})])
		if v.tag:
			actions.append([USES[v.tag],use_supply.bind(v)])
			if v.tag=="water":actions.append(["浇水灭火",use_supply.bind(v,{},"pour")])
			if v.tag=="rope":actions.append(["捆绑目标",use_supply.bind(v,{},"bind")])
		elif v.get("supply",{}).get("use"):actions.append(["消耗一份",bag_action.bind("use",v.id)])
		if v.base=="治疗药水":actions.append(["使用 · 选择目标",aim.bind({"mode":"drink","name":"药水","item":v.id})])
		if v.get("bind"):actions.append(["解除同调" if v.get("bound") else "同调",bag_action.bind("bind",v.id)])
		if v.get("charges") and not v.has("magic"):actions.append(["使用充能",bag_action.bind("charge",v.id)])
		if dm and v.get("unknown"):actions.append(["鉴定",bag_action.bind("identify",v.id)])
		actions.append(["其他用途   ·   自由声明",panel.bind("free",{"item":v.id,"label":v.label})])
		actions.append([("投掷  ·  %d 尺"%v.reach)+("   /   碎裂" if v.base=="治疗药水" or v.tag=="oil" else ""),aim.bind({"mode":"throw","name":v.label,"item":v.id,"desc":"点击落点，最多 %d 尺"%v.reach,"reach":v.reach})])
		actions.append(["放在脚边",bag_action.bind("drop",v.id)])
		actions.append(["存入仓库",bag_action.bind("deposit",v.id)])
		actions.append(["转交、交易、放入",panel.bind("deal",v)])

	if v.get("magic"):
		if d.from=="bag" and v.magic.when<2 and v.get("worn") and not v.get("unknown") and (not v.get("bind") or v.get("bound")):actions.push_front(["发动遗物",use_relic.bind(v.id)])
		if dm and not game.round and v.charges<v.max:actions.append(["DM · 补满充能",bag_action.bind("recharge",v.id,d.from,"",{"where":d.from})])
	var rows=ceili(actions.size()/2.0)
	var extra=68 if v.get("magic") else 0
	var height=177+rows*46+extra
	var cover=place(Control.new(),pane,-shift.x,-shift.y,screen.x,screen.y)
	cover.gui_input.connect(close_local)
	paper=slab(pane,411,408-height*.5,538,height,"0b1723fa","b7945e",13)
	txt(paper,v.label+"   × %d"%v.qty,19,12,310,32,19,GOLD,0)
	txt(paper,str(v.lbs)+" 磅    "+v.get("rarity",""),309,13,166,32,14,WHITE,2)
	btn(paper,"×",489,12,32,32,dismiss)
	var text=v.get("desc","")
	if text=="":
		text={"water":"喝水或用于灭火。留下的空水袋可在水源旁装满。","rope":"可架设 50 尺绳索、收回绳索或尝试捆绑。","torch":"随身照亮周边 60 分钟，点击灯油可引燃。","oil":"可泼洒或投掷，遇火燃烧 3 轮。","ball":"铺开 10 尺区域，经过时需要敏捷豁免。","tools":"选取附近的锁或陷阱，熟练时检定 +2。","bed":"扎营自动使用，每日首次短休可恢复 2 HP。"}.get(v.tag,"可选择目标，或描述用途交由主持人裁定。")
		if v.base=="治疗药水":text="饮用或喂服恢复 2d4+2 HP。投出会碎裂，地上药液须主动饮用。"
	if v.get("enchant"):text={"余烬":"命中 +1d4 火焰","霜纹":"命中 +1d4 寒冷","避火":"火焰抗性","守雷":"雷鸣抗性","护体":"钝击抗性"}.get(v.enchant,"")+"  ·  "+text
	if v.get("proficient",true)==false:text="不熟练，攻击不加熟练加值。"+text
	if v.get("ability"):text=v.ability+"\n"+text
	var details=txt(paper,text,20,50,493,46+extra,14,WHITE,0) 
	details.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
	details.mouse_filter=Control.MOUSE_FILTER_PASS
	tell(details,v.label,text)
	var sub="加值 %+d    充能 %d/%d   "%[v.get("bonus",0),v.get("charges",0),v.get("max",0)]
	if dm and v.get("secret"):sub+="秘密 · "+v.secret
	elif game.round:sub+="投掷与使用物品需要动作"
	var spec=txt(paper,sub,20,97+extra,496,24,13,MUTED,0)
	spec.mouse_filter=Control.MOUSE_FILTER_PASS
	tell(spec,"物品信息",sub)
	for j in actions.size():
		btn(paper,actions[j][0],17+j%2*255,126+extra+j/2*46,248,40,actions[j][1],j==0,false,15)
	btn(paper,"返回列表",17,128+extra+rows*46,503,35,panel.bind(d.from,{"target":d.target,"page":d.get("page",0)}),false,false,14)
func inventory_panel(type):
	if actor.is_empty():return
	var store=game.store
	var bag=actor.get("pack",{})
	var arr=bag.get("items",[])
	var d=vdata
	if type in ["store","bag","loot"]:
		var is_loot=type=="loot"
		var vault=type=="store"
		var holder=units.get(d.get("target",""),{})
		if vault: bag=store
		if is_loot:bag=holder.get("pack",{})
		arr=bag.get("items",[])
		var title=holder.get("name","")+"  ·  需要相邻 5 尺" if is_loot else ("全队共享  ·  探索时存取，不计入角色负重" if vault else "角色随身携带  ·  单击看详情，右键操作物品" )
		if type=="bag" and prop.get ("armor"):title=prop.armor+" · 攻击劣势，无法施法"
		desc(title,85,MINT)
		txt(paper,"金币 %d    ·   %s 磅"%[bag.get("gold",0),str(bag.get("load",0))],610,84,291,34,16,GOLD,2)
		for j in range(page_index*10,min(arr.size(),page_index*10+10)):
			var v=arr[j]
			var x=32+(j%2)*444
			var y=137+((j%10)/2)*68
			var data={"v":v,"page":page_index,"from":type,"target":d.get("target","")}
			var cb=panel.bind("gear",data)
			if v.partsList and type=="bag":cb=panel.bind("kit",{"key":v.id})
			var b=btn(paper,"",x,y,432,60,cb,v.has("worn"))
			b.gui_input.connect(right_item.bind(data))
			txt(b,v.label+"   × "+str(int(v.qty)),11,5,301,26,17,WHITE,0)
			txt(b,v.get("worn",v.get("slot",""))+"   "+str(v.lbs)+" 磅 / 件"+("    ·    查看内容" if v.partsList else ("   ·   %s  %d/%d"%[tables.forge.triggers[int(v.magic.when)],v.charges,v.max] if v.has("magic") and not v.get("unknown") else "")),10,31,322,23,14,MUTED,0)
			txt(b,"搜取" if is_loot else ("取回" if vault else ("已装备" if v.has("worn") else "详情")),333,14,89,31,15,GOLD)
		if arr.is_empty():desc("没有可见物品。",186,MUTED)
		if is_loot:
			btn(paper,"全部拾取  L",33,487,426,51,bag_action.bind("lootAll","","bag",holder.id),true)
			btn(paper,"全部存入仓库",477,487,424,51,bag_action.bind("lootAll","","store",holder.id,{"where":"store"}),false,game.round>0)
		else:
			tip(btn(paper,"背包",34,482,151,48,panel.bind("bag"),not vault),"随身携带，计入负重")
			tip(btn(paper,"仓库",197,482,151,48,panel.bind("store"),vault),"全队共享，不计入随身负重")
			btn(paper,"交互 %d"%store.deals.size(),360,482,149,48,panel.bind("deals"))
			input("coins","金币数",524,484,132,"1")
			btn(paper,"取回金币" if vault else "存入金币",670,482,232,48,transfer_coin.bind(vault),false,game.round>0)
		pager(arr.size(),10)
		btn(paper,"返回地图",371,552,196,46,dismiss)
	elif type=="kit":
		var found=arr.filter(func(v):return v.id==d.key)
		if not found:desc("物品已移动。",155);return
		var v=found[0]
		desc(v.label+"   /   原有、消耗、取出和剩余分别记录。",83,MINT)
		for j in range(page_index*9,mini(v.partsList.size(),page_index*9+9)):
			var q=v.partsList[j]
			var y=127+j%9*45
			txt(paper,"%s    %d / %d    ·    已耗 %d   已取 %d"%[q.name,q.left,q.count,q.used,q.out],36,y,491,38,15,WHITE if q.left else MUTED,0)
			btn(paper,"取出",539,y,109,36,bag_action.bind("extract",v.id,"kit","",{"index":j}),false,not q.left)
			if q.tag:btn(paper,USES[q.tag],658,y,234,36,use_supply.bind(v,q),false,not q.left,14)
			elif q.get("use"):btn(paper,"消耗",658,y,234,36,bag_action.bind("use",v.id,"kit","",{"index":j}),false,not q.left)
		pager(v.partsList.size(),9)
		btn(paper,"返回行囊",346,556,237,44,panel.bind("bag"))
	elif type=="deal":
		desc("物品   ·   "+vdata.label+"    /    目标应在相邻格",110)
		option("to",names_of(game.units),35,172,393)
		input("qty","数量",447,172,202,"1")
		input("price","要价",667,172,213,"0")
		for i in 4:
			btn(paper,["赠送","发起交易","悄悄放入","尝试窃取"][i],38+i*217,251,198,48,deal.bind(["give","trade","plant","steal"][i]))
	elif type=="deals":
		if not store.deals:desc("暂无交互请求。",112)
		for j in range(page_index*7,min(page_index*7+7,store.deals.size())):
			var deal=store.deals[j]
			var y=119+j%7*56
			txt(paper,"%s → %s   %s   %d 金币"%[units[deal.from].name,units[deal.to].name,deal.label,deal.price],34,y,577,41,16,WHITE,0)
			if deal.kind!="trade" and dm:
				tell(btn(paper,"选取" if deal.kind=="steal" else "允许",626,y,126,42,panel.bind("steal",deal) if deal.kind=="steal" else bag_action.bind("answer",deal.id,"deals")),"巧手 %d / DC %d"%[deal.roll,deal.dc],"由主持人判断本次交互是否成功。")
			elif deal.kind=="trade":btn(paper,"接受",626,y,126,42,bag_action.bind("answer",deal.id,"deals"))
			btn(paper,"取消",769,y,125,42,bag_action.bind("cancel",deal.id,"deals"))
		pager(store.deals.size(),7)
		btn(paper,"返回行囊",353,551,227,44,panel.bind("bag"))
func transfer_coin(vault):
	bag_action("withdraw" if vault else "deposit","gp",view,"",{"qty":int(val("coins"))})
func deal(op):
	bag_action(op,vdata.id,"deals",game.units[num("to")].id,{"qty":int(val("qty")),"price":int(val("price"))})

const KINDS=["prop","npc","chest","trap","story","light"]
func dm_panel(type):
	if type=="dm":
		var active=game.round>0
		var tools=[
			["团队短休",command.bind({"op":"shortRest"})],["扎营与长休",panel.bind("camp")],
			["前往地窖" if game.scene.map=="forest" else "返回渡口",command.bind({"op":"travel"})],
			["添加角色",open_builder.bind(false)],["布置物件",panel.bind("newitem")],["发放物品",panel.bind("give")],
			["迷雾  "+("开" if game.scene.fog else "关"),command.bind({"op":"fog","value":int(not game.scene.fog)},"dm")],
			["撤销编辑",command.bind({"op":"undo"},"dm")],["移除选中单位",confirm_cmd.bind("移除 "+actor.get("name",""),{"op":"remove"})],
			["调整生命与状态",panel.bind("status")],["行动裁定",panel.bind("requests")],["队伍列表",panel.bind("team")]]
		for j in tools.size():btn(paper,tools[j][0],31+j%3*296,85+j/3*53,282,46,tools[j][1],false,(active and j<9) or (not actor and j in [8,9]))
		desc("地图笔刷    ·    点击两个对角格。按 Esc 退出布置。",302,MINT)
		for j in 4:
			var label=["筑墙","擦除墙","隐藏区域","揭开迷雾"][j]
			btn(paper,label,31+j*222,346,211,47,aim.bind({"name":label,"mode":"brush","paint":["wall","erase","hide","reveal"][j]}),false,active)
		for i in 2:
			var n=["哥布林","灰狼"][i]
			btn(paper,"放置"+n,31+i*222,412,211,46,aim.bind({"name":n,"mode":"place","cmd":{"op":"add","k":4+i}}),false,active)
		input("mapname","地图名",478,413,242,game.scene.name)
		btn(paper,"重命名",732,413,176,44,rename_map,false,active)
		for i in 3:
			var key=["day","night","rain"][i]
			btn(paper,["白昼","夜晚","下雨"][i],31+i*144,476,134,43,command.bind({"op":"sky","text":key},"dm"),key==game.scene.sky)
		option("weight",["关闭负重","标准负重","严格负重"],476,476,246,game.store.get("rule",0))
		btn(paper,"应用负重",733,476,176,43,set_weight)
		btn(paper,"场景管理",31,544,429,49,panel.bind("atlas"))
		btn(paper,"遗物工坊    J",472,544,438,49,panel.bind("forge"),true)
	elif type=="status":
		desc(actor.name+"    "+prop.state,92,GOLD)
		input("hp","生命值",31,144,451,str(int(actor.hp)))
		btn(paper,"调整生命",497,144,402,43,health)
		desc("点击切换状态，恐慌需选定来源。",215)
		option("fear",names_of(game.units),35,260,864)
		for i in tables.conditions.size():
			var label=tables.conditions[i]
			btn(paper,label,30+i*177,330,162,49,condition.bind(i),actor.get("conditions",[]).has(label) or (label=="中毒" and actor.has("venom")))
		if actor.k>=4:btn(paper,"解除隐形" if actor.get("veiled") else "隐形 · 玩家可盲击所在格",35,407,865,48,command.bind({"op":"veil"},"status"),false,game.round>0)
		input("epitaph","遗言 · 仅 DM 和听取亡者的队伍可见",35,463,633,actor.get("epitaph","")).max_length=100
		btn(paper,"写下遗言",679,463,221,43,set_epitaph,false,game.round>0)
		btn(paper,"返回主持工具",35,521,865,56,panel.bind("dm"))
	elif type=="upgrade":
		var j=tables.jobs[prop.job]
		desc("%s    %d → %d 级    ·    %s"%[j.name,prop.lv,prop.lv+1,j.features[int(prop.lv)]],95,GOLD)
		if j.branchAt==prop.lv+1:option("branch",j.branches,34,164,861)
		if prop.job==5 and prop.lv==2:
			for i in 5:
				txt(paper,"学院技能" if i<3 else "专精",33+i*174,234,165,42)
				option("skill"+str(i),tables.skills,33+i*174,284,165,i)
		btn(paper,"确认升级",36,490,858,57,upgrade,true)
	elif type=="object":
		desc(vdata.name+"     ·     "+("已触发" if vdata.used else "未触发"),88,GOLD)
		var l=desc(vdata.get("text",""),132)
		l.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
		l.size.y=135
		if not vdata.get("device") or vdata.device!="rune":btn(paper,"查看战报" if vdata.get("device") else "与物件互动" if not vdata.get("locked") else "已上锁",30,284,269,49,panel.bind("log") if vdata.get("device") else command.bind({"op":"interact","target":vdata.id},"log"),true,game.round>0 or vdata.get("locked",false))
		if vdata.get("device"):
			if vdata.device=="rune":btn(paper,"尝试解除陷阱",30,284,269,49,quick_supply.bind("tools","use",idx(vdata)))
			btn(paper,"瞄准机关  ·  1",310,284,287,49,device_attack,true,not prop.get("allowed") or not prop.get("toolbar"))
			desc({"cord":"吊索 · 断裂后巨石落向地图南侧一格","wall":"石墙 · 钝击、力场、雷鸣伤害翻倍","rune":"符文 · 置于沉默术范围内可压制"}.get(vdata.device,""),211,MINT)
		elif vdata.kind in ["chest","prop"]:btn(paper,"搬动、藏匿与破坏",310,284,287,49,panel.bind("furniture",vdata))
		elif vdata.kind=="trap":btn(paper,"尝试解除陷阱",310,284,287,49,quick_supply.bind("tools","use",idx(vdata)))
		btn(paper,"其他用途",609,284,294,49,panel.bind("free",{"id":vdata.id,"label":vdata.name}))
		if dm:
			desc("仅 DM 可见     "+vdata.get("secret",""),364,RED)
			var list=[["编辑",panel.bind("newitem",vdata)],["重置",command.bind({"op":"rearm","target":vdata.id})],["移位",aim.bind({"name":"移动物件","mode":"place","cmd":{"op":"relocate","target":vdata.id}})],["移除",confirm_cmd.bind("删除场景物件",{"op":"deleteItem","target":vdata.id})]]
			for i in 4:btn(paper,list[i][0],31+i*219,432,210,47,list[i][1],false,game.round>0 or (i==2 and vdata.get("fixed",false)))
			if vdata.kind=="chest" and not vdata.used:btn(paper,"放入战利品",31,505,875,48,panel.bind("give",{"chest":vdata.id}),true,game.round>0)
	elif type=="newitem":
		option("kind",["陈设","人物","宝箱","陷阱","剧情","火光"],33,93,233,KINDS.find(vdata.get("kind","prop"))).disabled=vdata.get("fixed",false)
		input("name","物件名",279,93,613,vdata.get("name",""))
		var i=0
		for k in ["text","secret","need","reply","reward"]:
			input(k,["互动内容","DM 秘密","所需物品关键词","持有物品时的回复","奖励"][i],33,156+i*56,861,vdata.get(k,""))
			i+=1
		input("dc","DC",33,454,180,str(int(vdata.get("dc",12))))
		input("damage","伤害",225,454,187,str(int(vdata.get("damage",4))))
		option("unlock",["普通互动","解锁区域"],434,454,218,int(vdata.get("unlock",false)))
		option("locked",["无锁","宝箱上锁"],664,454,222,int(vdata.get("locked",false)))
		option("device",["普通物件","中空石墙 · 陈设","悬石吊索 · 陈设，落点在下方一格","咏唱符文 · 陷阱，沉默可压制"],33,500,860,["","wall","cord","rune"].find(vdata.get("device","")))
		btn(paper,"保存修改" if vdata else "下一步 · 点击地图放置",33,542,860,51,place_item,true)
	elif type=="give":creation()
func rename_map():command({"op":"rename","name":val("mapname")})
func device_attack():
	dismiss()
	select_tool(prop.toolbar[0])
func health():command({"op":"hp","value":int(val("hp"))},"status")
func set_weight():command({"op":"bag","value":num("weight"),"order":{"do":"rule"}},"dm")
func condition(i):command({"op":"condition","value":i,"target":game.units[num("fear")].id},"status")
func upgrade():
	var c={"op":"level","value":int(prop.lv)+1,"mode":num("branch") if fields.has("branch") else 0}
	if fields.has("skill0"):
		c.choices=[num("skill0"),num("skill1"),num("skill2")]
		c.expert=[num("skill3"),num("skill4")]
	command(c,"sheet")
const RELICS=[["泛黄的渡口明信片","旧日航线","先攻 +2"],["褪色的渡口臂章","守夜人的脚步","速度 +5 尺"],["刻有月纹的铜铃","月纹守护","护甲等级 +1"],["归航曲 ·","归航的和声","豁免 +1"]]
func reference_panel(type):
	match type:
		"guide":
			var lines=[
				["左键  /  Shift + 左键","选择脚下格子或互动。按住 Shift 可忽略名牌和物件。"],
				["滚轮  /  中键  /  右键","缩放、平移和旋转。轻点右键标记位置或取消瞄准。"],
				["H   /   Alt","隐藏或恢复操作栏。按住 Alt 显示名牌和场景物件。"],
				["F   /   V","视角回到所选角色或切换远近。"],
				["数字 1 至 0   /   空格","选择标号行动或结束回合。指向图标可查阅消耗、范围和限制。"],
				["I   /   B   /   L","角色卡、行囊。搜身时按 L 全部拾取。"],
				["M   /   回车   /   C","主持或队伍、骰桌与自由行动、扎营与补给。"],
				["Tab   /   Esc","房间面板、关闭弹窗或取消瞄准。"]]
			for i in lines.size():
				txt(paper,lines[i][0],38,88+i*54,255,42,16,GOLD,0)
				txt(paper,lines[i][1],296,88+i*54,611,42,16,WHITE,0)
			btn(paper,"返回房间",330,552,281,45,panel.bind("room"))
		"atlas":
			var items=game.scene.items
			desc("%s    ·    %d 个物件     /     %d 处阻挡     /     %d 格隐藏"%[game.scene.name,items.size(),game.scene.walls.size(),game.scene.hidden.size()],81,GOLD)
			for i in range(page_index*7,mini(items.size(),page_index*7+7)):
				var o=items[i]
				var y=126+i%7*57
				var label="%s    %s    (%d, %d)   %s"%[o.name.left(12),"底图" if o.get("fixed",false) else "布置",o.x,o.y,"已触发" if o.get("used") else ""]
				tell(btn(paper,label,31,y,474,47,panel.bind("object",o)),o.name,o.get("text","").left(110))
				btn(paper,"定位",514,y,89,47,locate.bind(o))
				btn(paper,"编辑",611,y,88,47,panel.bind("newitem",o),false,game.round>0)
				if o.kind=="chest":
					btn(paper,"放入战利品",707,y,199,47,panel.bind("give",{"chest":o.id}),true,o.used or game.round>0)
				else:btn(paper,"重置互动",707,y,199,47,command.bind({"op":"rearm","target":o.id},"atlas"),false,game.round>0)
			pager(items.size(),7)
			btn(paper,"新增物件",294,555,177,46,panel.bind("newitem"),true,game.round>0)
			btn(paper,"主持工具",486,555,181,46,panel.bind("dm"))
		"challenge":
			desc(vdata.text.left(50),89,GOLD)
			title_at("技能",38,147)
			title_at("掷骰方式",441,147)
			title_at("难度等级  1 – 40",718,147)
			for i in 3:
				var y=174+i*59
				option("test"+str(i),["不检定"]+tables.skills,36,y,388,i+1 if i==0 else 0)
				option("mode"+str(i),["普通","优势","劣势"],440,y,250)
				input("dc"+str(i),"DC",709,y,190,"12")
			input("win","全部通过的叙事（可选）",36,370,864).max_length=180
			input("loss","未全部通过的叙事（可选）",36,426,864).max_length=180
			btn(paper,"返回",36,548,282,50,panel.bind("requests"))
			btn(paper,"提交检定",343,548,557,50,send_tests,true)
		"steal":
			var src=units.get(vdata.to,{})
			if not src:return
			desc("巧手 %d   ·   察觉 DC %d    /    由主持人选择裁定结果"%[vdata.roll,vdata.dc],100,GOLD)
			var opts=src.pack.items.map(func(obj):return obj.label)
			opts.push_front("金币 × 1")
			option("prize",opts,35,165,872)
			btn(paper,"拒绝",35,288,414,52,bag_action.bind("cancel",vdata.id,"deals"))
			btn(paper,"允许取得一件",462,288,446,52,adjudicate,true)
		"record":
			var u=actor
			var c=u.get("card",{})
			var j=prop.job
			if u.k>=4:return
			var job=tables.jobs[j]
			var race=c.get("race",[0,3,4,0][int(u.k)])
			var branch=u.get("branch",c.get("branch",0))
			desc("%s    %s    ·    %s    ·    %d 级     %s"%[u.name,prop.p.race,job.name,prop.lv,job.branches[branch] if prop.lv>=job.branchAt else "尚未选择分支"],84,GOLD)
			desc("职业特性    "+"、".join(job.features.slice(0,int(prop.lv))),126)
			desc("种族特质    "+tables.races[race].traits,165)
			if c:
				desc("背景    "+tables.backgrounds[c.bg].name+"   ·   "+tables.backgrounds[c.bg].feature+"     /     "+tables.alignments[c.alignment],204)
				desc("熟练工具    "+"、".join(c.tools),243)
				desc("语言    "+"、".join(vdata.get("fixed",[])+c.languages),282)
				var bio=desc(c.bio if c.bio else "尚未记录冒险经历",324,MUTED)
				bio.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
				bio.size.y=99
				tell(bio,"身世",c.bio)
				bio.mouse_filter=Control.MOUSE_FILTER_PASS
			else:desc("预设角色   ·   可通过自选车卡建立完整身世。",228,MUTED)
			option("face",tables.faces[race],32,438,279,u.get("visage",c.get("face",0)))
			option("layered",["简约","二次元"],325,438,265,int(u.get("layered",c.get("layered",false))))
			btn(paper,"保存外观偏好",603,438,301,43,wear_card,true,not prop.allowed)
			desc("外观偏好记录在角色卡，桌面立体棋子造型由房间设置控制。",489,MUTED)
			btn(paper,"检定",32,550,200,47,panel.bind("sheet"))
			btn(paper,"遗物",246,550,200,47,panel.bind("relic"))
			if c and j in [0,2,3,5,6,8,9,11]:btn(paper,"穿上防具" if u.get("armorOff") else "卸下防具",461,550,207,47,command.bind({"op":"armor","value":int(u.get("armorOff",false))},"record",vdata),false,game.round>0 or not prop.allowed)
			if j in [5,7]:btn(paper,"使用职业资源 ×%d"%u.get("pool",0),680,550,221,47,command.bind({"op":"spend"},"record",vdata),false,not prop.allowed or not u.get("pool"))
		"relic":
			desc("遗物由全队共享。每件只能由一人佩戴。",91,MINT)
			for i in 4:
				var relic=RELICS[i]
				var found=game.loot.any(func(t):return relic[0] in t)
				var wearers=game.units.filter(func(u):return u.get("relic",-1)==i)
				var worn=actor.get("relic",-1)==i
				var note="未发现" if not found else ("可佩戴" if not wearers else wearers[0].name)
				btn(paper,"%s     ·     %s         %s"%[relic[1],relic[2],note],38,150+i*77,863,63,command.bind({"op":"equip","value":-1 if worn else i},"relic"),worn,not found or game.round>0 or not prop.allowed or (not worn and not wearers.is_empty()))
			btn(paper,"返回角色卡",312,548,320,49,panel.bind("sheet"))
func open_record():
	var id=actor.id
	var data={}
	if actor.has("card"):data=await post({"op":"build","build":actor.card})
	if actor.get("id")==id and view=="sheet":panel("record",data)
func wear_card():
	command({"op":"wear","visage":num("face"),"style":"anime" if num("layered") else "classic"},"sheet")
func send_tests():
	var list=[]
	for i in 3:
		var index=num("test"+str(i))-1
		if index>=0:list.append({"skill":index,"dc":int(val("dc"+str(i))),"mode":[0,1,-1][num("mode"+str(i))]})
	command({"op":"challenge","target":vdata.key,"tests":list,"win":val("win"),"loss":val("loss")},"requests")
func locate(o):
	dismiss()
	goal=at(o)
	message(o.name+"    ·    按住 Alt 查看周围物件")
func adjudicate():
	var i=num("prize")
	var key="gp" if not i else units[vdata.to].pack.items[i-1].id
	command({"op":"bag","text":key,"order":{"do":"answer","key":vdata.id}},"deals")
var destinations=[]
func creation():
	destinations=["hero","store"]
	var targets=["角色 · "+actor.get("name","未选择"),"共享仓库"]
	for o in game.scene.items:
		if o.kind=="chest" and not o.get("used",false):
			destinations.append("chest/"+o.id)
			targets.append("宝箱 · "+o.name)
	var dest=destinations.find("chest/"+vdata.get("chest",""))
	title_at("物品原型",34,87)
	title_at("数量",347,87)
	title_at("发放位置",489,87)
	option("base",tables.catalog.keys()+["gp"],33,114,297).item_selected.connect(update_goods)
	input("qty","数量",345,114,123,"1")
	option("where",targets,490,114,402,dest if dest>=0 else int(not actor))
	input("name","自定义名称，留空使用原型名称",33,179,446).max_length=36
	option("rarity",["普通","非普通","珍稀","极珍稀","传说","神器"],496,179,396)
	input("desc","物品描述",33,243,859).max_length=250
	input("secret","仅主持人可见的秘密",33,302,859).max_length=180
	option("unknown",["已知用途","待鉴定"],33,367,207)
	option("bind",["无需同调","需要同调"],251,367,208)
	option("bonus",["加值  −3","加值  −2","加值  −1","加值  0","加值  +1","加值  +2","加值  +3"],470,367,195,3)
	input("charges","充能 0–50",679,367,213)
	option("enchant",["无附魔","余烬 · 武器 +1d4 火焰","霜纹 · 武器 +1d4 寒冷","避火 · 火焰抗性","守雷 · 雷鸣抗性","护体 · 钝击抗性"],33,476,859)
	fields["spec"]=desc("",427,MINT)
	update_goods(0)
	btn(paper,"遗物工坊",33,533,280,54,panel.bind("forge",vdata))
	btn(paper,"确认发放",325,533,572,54,give_item,true)
func update_goods(_index):
	var base=val("base")
	var info=tables.catalog.get(base,{})
	fields.spec.text=("%s     ·     %s 磅     ·     套组、装备、同调及充能物品需逐件创建。"%[info.get("slot","随身物品"),str(info.get("weight",0))]) if base!="gp" else "金币直接存入指定位置。"
func give_item():
	var dst=destinations[num("where")]
	var order={"do":"create","enchant":["","余烬","霜纹","避火","守雷","护体"][num("enchant")],"base":val("base"),"name":val("name"),"qty":int(val("qty")),"where":dst,"desc":val("desc"),"secret":val("secret"),"unknown":bool(num("unknown")),"bind":bool(num("bind")),"bonus":num("bonus")-3,"charges":int(val("charges")),"rarity":val("rarity")}
	await command({"op":"bag","order":order},"atlas" if dst.begins_with("chest/") else ("store" if dst=="store" and actor else ("bag" if actor else "dm")))
	if view!="give":message("已发放到指定位置。")
func place_item():
	var obj=vdata.duplicate()
	obj.kind=KINDS[num("kind")]
	obj.device=["","wall","cord","rune"][num("device")]
	if obj.device and not obj.get("fixed"):obj.kind="trap" if obj.device=="rune" else "prop"
	for k in ["name","text","secret","reward","need","reply"]:obj[k]=val(k)
	if obj.device:
		if not obj.name:obj.name={"wall":"中空石墙","cord":"悬石吊索","rune":"咏唱符文"}[obj.device]
		if not obj.text:obj.text=obj.name
	obj.dc=int(val("dc"))
	obj.damage=int(val("damage"))
	obj.unlock=bool(num("unlock"))
	obj.locked=bool(num("locked"))
	if vdata:command({"op":"item","item":obj,"target":vdata.id})
	else:aim({"mode":"place","name":obj.name,"cmd":{"op":"item","item":obj}})

# Project local actions next to the selected cell, never over the unit.
const ZONE_NAMES={"potion":"治疗药液","oil":"灯油","fire":"火焰","ball":"滚珠","rope":"绳索"}
const USES={"food":"吃一份口粮","torch":"点亮火把","water":"喝水","empty":"装满水袋","ball":"铺开滚珠","oil":"泼洒灯油","tinder":"点燃灯油","tools":"开锁或解除陷阱","rope":"架设绳索","bed":"查看扎营效果"}
var fx_key=""
var flight_time=-1.0
var impact_end=-1.0
var flight_start=0
var flight_end=0
var float_cell=-1
func time_now():
	var t=int(game.world.tick)
	return "第 %d 日   %02d:%02d"%[1+t/14400,(8+t/600)%24,(t/10)%60]
func ground_items(i):
	var things=[]
	for d in game.store.drops:
		if d.map==game.scene.map and idx(d)==i:things.append(d.goods)
	return things
func local_zones(i):
	return game.scene.get("zones",[]).filter(func(z):return idx(z)==i or (z.kind=="rope" and int(z.ey)*48+int(z.ex)==i))
func move_float():
	if view not in ["loot","floor"] or not is_instance_valid(paper):return
	if view=="loot" and units.has(vdata.target):float_cell=idx(units[vdata.target])
	var p=screen_pt(float_cell)
	var gap=clampf(screen.y/zoom*.66,44,102)
	var x=p.x+gap
	if x+paper.size.x>screen.x-14:x=p.x-gap-paper.size.x
	var y=clampf(p.y-paper.size.y*.5,68,screen.y-114-paper.size.y)
	paper.position=Vector2(clampf(x,12,screen.x-12-paper.size.x),y).round()-shift
func close_local(e):
	if e is InputEventMouseButton and e.pressed:
		get_viewport().set_input_as_handled()
		dismiss()
func float_panel(i,title,h):
	dismiss()
	float_cell=i
	var cover=place(Control.new(),pane,-shift.x,-shift.y,screen.x,screen.y)
	cover.gui_input.connect(close_local)
	paper=slab(pane,0,0,360,h,"0a1621f5","bc9b68",13)
	var border=paper.get_theme_stylebox("panel")
	border.shadow_size=8
	border.shadow_color=Color("00000064")
	txt(paper,title,17,9,295,29,17,GOLD,0)
	btn(paper,"×",314,9,31,29,dismiss,false,false,19)
	dot(paper,15,46,329,1,"937a5099")
func loot_window(data):
	var body=units.get(data.get("target",""),{})
	var i=idx(body) if body else int(data.get("cell",-1))
	if i<0 or (body and body.hp>0):dismiss();return
	var entries=[]
	if body:
		if body.pack.gold>0:entries.append({"id":"gp","label":"金币","qty":int(body.pack.gold)})
		for v in body.pack.items:entries.append(v)
	else:
		for v in ground_items(i):entries.append(v.merged({"label":v.name}))
	var dots=int(ceil(float(entries.size())/6))
	var page=clampi(data.get("page",0),0,maxi(0,dots-1))
	var count=mini(6,entries.size()-6*page)
	var selected=data.get("key","")
	var extra=42 if selected!="" else 0
	var row_y=83
	var foot=row_y+maxi(1,count)*37+extra
	float_panel(i,"搜身   /   "+body.name if body else "地面物品   /   %d 件"%entries.size(),foot+58)
	view="loot"
	vdata={"target":body.get("id",""),"cell":i,"page":page}
	if selected:vdata.key=selected
	var near=actor and abs(actor.x-i%48)<=1 and abs(actor.y-i/48)<=1
	txt(paper,"左键拾取  ·  右键选择去向" if near else "请先靠近至 5 尺内",16,49,245,29,13,MINT if near else RED,0)
	if dots>1:
		btn(paper,"‹",276,51,30,26,loot_window.bind({"cell":i,"target":vdata.target,"page":page-1}),false,page==0)
		btn(paper,"›",312,51,30,26,loot_window.bind({"cell":i,"target":vdata.target,"page":page+1}),false,page+1==dots)
	if not entries:txt(paper,"已经搜空" if near else "靠近后可查看物品",18,row_y,320,34,14,MUTED)
	for j in count:
		var v=entries[page*6+j]
		var y=row_y+j*37
		var b=btn(paper,"",14,y,332,33,loot_take.bind(v.id,1,false),selected==v.id)
		sigil(b,"potion" if v.get("base")=="治疗药水" else ("bow" if "弓" in v.label else ("sword" if v.get("slot") else "bag")),20,Vector2(-147,0))
		txt(b,v.label,37,0,213,32,14,WHITE,0)
		txt(b,"× %d"%v.qty,249,0,68,32,14,GOLD,2)
		tell(b,v.label,v.get("desc","") if v.get("desc") else ("左键取一件，右键操作整组。" if body else "左键拾取这组物品。"))
		b.gui_input.connect(loot_context.bind(v.id))
	if selected!="":
		var match_item=entries.filter(func(e):return e.id==selected)
		if match_item:
			var amount=int(match_item[0].qty)
			btn(paper,"整组拾取",14,foot-40,159,34,loot_take.bind(selected,amount,false),true,not near,14)
			btn(paper,"整组存入仓库",182,foot-40,164,34,loot_take.bind(selected,amount,true),false,not near or game.round>0,14)
	btn(paper,"全部拾取    L",14,foot+2,189,40,loot_take.bind("",1,false),true,not near or not entries,15)
	btn(paper,"全部入库",212,foot+2,134,40,loot_take.bind("",1,true),false,not near or not entries or game.round>0,14)
	move_float()
func loot_context(e,key):
	if e is InputEventMouseButton and e.button_index==MOUSE_BUTTON_RIGHT and e.pressed:
		loot_window(vdata.merged({"key":key},true))
func loot_take(key,n,store):
	if view!="loot" or busy:return
	var corpse=vdata.target!=""
	var op=("loot" if key else "lootAll") if corpse else ("pick" if key else "pickAll")
	var order={"do":op,"key":key,"qty":n,"where":"store" if store else "hero"}
	var info=vdata.duplicate()
	await command({"op":"bag","target":info.target,"order":order}.merged(xy(info.cell)))
	if view=="loot":return
	if key and (corpse or ground_items(info.cell)):
		info.erase("key")
		loot_window(info)
	elif not key:message("已全部存入仓库。" if store else "已全部拾取。")
func field_menu(i):
	var actions=[]
	var unit=person(i)
	var holder=object_at(i)
	for z in local_zones(i):
		var remaining=maxi(0,int(z.get("until",0))-int(game.world.tick))
		var c={"op":"field","target":z.id}
		match z.kind:
			"potion":actions.append(["俯卧饮用  ·  2d4+2 HP   /   余 %d 轮"%remaining,command.bind(c.merged({"name":"sip"}))])
			"oil":
				actions.append(["用手中火把点燃灯油",command.bind({"op":"field","name":"ignite"}.merged(xy(i)))])
				actions.append(["取火绒盒点燃",quick_supply.bind("tinder","use",i)])
			"fire":actions.append(["用水袋浇灭  ·  余 %d 轮"%remaining,quick_supply.bind("water","pour",i)])
			"ball":actions.append(["扫开此格滚珠  ·  敏捷 DC 10",command.bind(c.merged({"name":"sweep"}))])
			"rope":
				actions.append(["从绳端攀越",command.bind(c.merged({"name":"cross"}))])
				actions.append(["回收绳索",command.bind(c.merged({"name":"recover"}))])
	if ground_items(i):actions.append(["查看地面物品",loot_window.bind({"cell":i})])
	if unit:
		if unit.get("tied"):actions.append(["挣脱或解开绳索",command.bind({"op":"field","name":"untie","target":unit.id})])
		if not unit.hp and actor.get("id")!=unit.id:actions.append(["搜身  ·  "+unit.name,loot_window.bind({"target":unit.id})])
		actions.append(["选中  ·  "+unit.name,choose_unit.bind(unit.id)])
	if holder:actions.append(["互动  ·  "+holder.name,panel.bind("object",holder)])
	if not unit and not holder:actions.append(["移动到此处",command.bind({"op":"move"}.merged(xy(i)))])
	if actor and i==idx(actor):
		var prone=actor.get("conditions",[]).has("倒地")
		actions.append(["起身" if prone else "主动俯卧",command.bind({"op":"field","name":"stand" if prone else "prone"})])
		actions.append(["搜索附近 10 尺",command.bind({"op":"field","name":"search"})])
	actions.append(["打开行囊   B",panel.bind("bag")])
	var page=0
	var title="附近行动"
	if local_zones(i):title=ZONE_NAMES[local_zones(i)[0].kind]+"    /    附近行动"
	float_panel(i,title,69+mini(10,actions.size())*40)
	view="floor"
	vdata={"cell":i}
	for j in mini(10,actions.size()):btn(paper,actions[j][0],14,55+40*j,332,35,actions[j][1],j==0,false,14)
	move_float()
func quick_supply(k,verb,i):
	if actor:
		for v in actor.pack.items:
			if v.tag==k:
				command({"op":"field","name":verb,"order":{"key":v.id}}.merged(xy(i)))
				return
			for part in v.partsList:
				if part.tag==k and part.left>0:
					command({"op":"field","name":verb,"order":{"key":v.id,"index":part.index}}.merged(xy(i)))
					return
	message("行囊和套组中没有所需物品。")
func use_supply(v,part={},verb="use"):
	var k=part.get("tag",v.get("tag",""))
	var order={"key":v.id}
	if part:order.index=part.index
	if k=="bed":panel("camp");return
	var label={"bind":"捆绑目标","pour":"浇水灭火"}.get(verb,USES.get(k,"使用"))
	if k in ["torch","food"] or (k=="water" and verb=="use"):
		command({"op":"field","name":"use","order":order})
	else:
		aim({"name":label,"mode":"supply","cmd":{"op":"field","name":verb,"order":order},"reach":50 if k=="rope" and verb!="bind" else 5})
func other_use():
	var c={"op":"field","name":"other","text":val("proposal")}
	if vdata.has("item"):c.order={"key":vdata.item}
	else:c.target=vdata.id
	command(c,"requests")

func expedition_panel(type):
	if type=="free":
		desc("打算怎样使用「"+vdata.label+"」？",106,GOLD)
		desc("描述你的意图。主持人可以直接裁定，也可以设置一至三项检定。",170,MUTED)
		input("proposal","例如，借助绳索把同伴从桥下拉上来",37,250,866).max_length=145
		fields.proposal.grab_focus()
		btn(paper,"提交行动声明",36,463,868,54,other_use,true)
	elif type=="furniture":
		var o=vdata
		desc(o.name+"   /   搬动或收起后，原位置不再阻挡移动。",90,GOLD)
		desc("底图上的图案仍在原处。地图会以轮廓指示实际位置。",132,MUTED)
		var c={"op":"field","target":o.id}
		btn(paper,"搬至相邻空格",34,209,430,54,aim.bind({"mode":"place","name":"搬动物件","cmd":c.merged({"name":"push"})}),true)
		btn(paper,"揭开藏匿" if o.get("concealed") else "藏匿物件",475,209,424,54,command.bind(c.merged({"name":"hide"})))
		btn(paper,"尝试破坏",34,280,430,54,confirm_cmd.bind("尝试破坏「"+o.name+"」？",c.merged({"name":"break"})))
		if o.kind=="prop":btn(paper,"收入背包",475,280,424,54,confirm_cmd.bind("将「"+o.name+"」作为物品收起？",c.merged({"name":"take"})))
		else:btn(paper,"使用盗贼工具",475,280,424,54,quick_supply.bind("tools","use",idx(o)))
		btn(paper,"其他用途   ·   提交给 DM",34,402,865,56,panel.bind("free",{"label":o.name,"id":o.id}))
	elif type=="camp":
		var w=game.world
		var list=game.get("camp",[])
		var left=ceili((actor.get("torch",0)-w.tick)/10.0)
		desc(time_now()+"     /     "+("火把余 %d 分钟"%left if left>0 else "未点火把")+"     /     "+("回合制" if game.round else "探索中"),82,GOLD)
		if not dm or game.round:
			desc("主持人可在探索期间发起休息。随身补给优先，其次从共享仓库领用。",138,MINT)
			desc("口粮  "+("需要" if w.food else "免扣")+"     饮水  "+("需要" if w.water else "免扣")+"     自动昼夜  "+("开启" if w.cycle else "关闭"),204)
			if actor:
				desc("当前角色   ·   "+actor.name+"      "+actor.get("hungry",""),256)
				btn(paper,"打开行囊",34,450,416,51,panel.bind("bag"))
				btn(paper,"搜索附近",468,450,432,51,command.bind({"op":"field","name":"search"}))
			return
		for j in 3:
			var k=["food","water","cycle"][j]
			btn(paper,["长休扣口粮","长休扣饮水","自动昼夜"][j]+("   开" if w[k] else "   关"),35+292*j,128,282,39,command.bind({"op":"field","name":"rule","text":k},"camp"),w[k],false,15)
		for j in 5:txt(paper,["冒险者","口粮来源","饮水来源","铺盖卷","预计恢复"][j],31+176*j,180,170,27,14,MUTED)
		for j in range(page_index*6,mini(list.size(),page_index*6+6)):
			var r=list[j]
			var y=213+j%6*32
			if j%2==0:slab(paper,32,y,874,32,"1a2934","1a2934",4)
			for k in 5:
				var s=[r.name,r.food,r.water,"有" if r.bed else "无",("完全恢复" if r.full else "补给不足") if r.ok else "无法休息"][k]
				txt(paper,s,31+176*k,y,170,32,15,RED if s in ["缺少","补给不足"] else (MINT if k==4 else WHITE))
		desc("每人每天一份，先用随身补给，再取仓库。已吃过的不重复扣。缺补给者不重置资源。",412,MUTED)
		desc("铺盖卷每天首次短休恢复 2 HP。长休缺补给时仅恢复 1 HP，无法回满。",443,MUTED)
		for j in 3:btn(paper,["经过 10 分钟","经过 1 小时","经过 6 小时"][j],34+j*172,489,164,41,command.bind({"op":"field","name":"clock","value":[10,60,360][j]},"camp"),false,false,14)
		btn(paper,"短休   1 小时",552,489,165,41,command.bind({"op":"shortRest"}))
		var missing=list.filter(func(r):return r.ok and not r.full).size()
		btn(paper,"开始长休",728,489,174,41,confirm_cmd.bind("确认扣除列出的补给并进入下一日？   %d 人补给不足。"%missing,{"op":"rest"}),true,not list)
		pager(list.size(),6)
		btn(paper,"返回地图",352,551,233,46,dismiss)
func field_prop(p,o):
	var r=clampf(screen.y/zoom*.21,9,25)
	layers.draw_circle(p+Vector2(0,r*.28),r,Color("0e09174d"))
	var edge=Color("442618")
	var rim=Color("e4ba72")
	if o.kind=="chest":
		var a=Rect2(p-Vector2(r*1.14,r*.91),Vector2(r*2.28,r*1.64))
		layers.draw_rect(a,Color("80431e"))
		layers.draw_rect(Rect2(a.position,Vector2(a.size.x,r*.56)),Color("c98444"))
		layers.draw_rect(a,edge,false,2)
		for d in [-.71,.71]:
			var s=p+Vector2(d*r,-r*.88)
			layers.draw_line(s,s+Vector2(0,r*1.55),rim,3)
		layers.draw_line(p+Vector2(-r*1.14,-r*.21),p+Vector2(r*1.14,-r*.21),edge,3)
		layers.draw_rect(Rect2(p-Vector2(4,5),Vector2(8,9)),rim)
		layers.draw_circle(p,1.7,edge)
	elif o.kind=="trap":
		if o.used:return
		layers.draw_arc(p,r*.77,0,TAU,6,edge,3,true)
		layers.draw_arc(p,r*.74,0,TAU,6,Color("f9a87c"),1.5,true)
		layers.draw_line(p-Vector2(0,r*.43),p+Vector2(0,1),Color("72220f"),3,true)
		layers.draw_circle(p+Vector2(0,r*.37),2,Color("72220f"))
	elif "水" in o.name:
		layers.draw_circle(p,r*.92,edge)
		layers.draw_circle(p,r*.81,Color("99633d"))
		layers.draw_circle(p,r*.63,Color("3689aa"))
		layers.draw_arc(p,r*.73,0,TAU,28,rim,2,true)
		layers.draw_arc(p,r*.45,3,4.7,10,Color("c0f6fc"),2,true)
	else:layers.draw_arc(p,r*.54,0,TAU,4,rim,3,true)
func draw_device(o,i):
	var p=screen_pt(i)
	var r=clampf(screen.y/zoom*.37,10,45)
	if o.device=="wall":
		for j in 3:
			for k in 2:
				var rect=Rect2(p+Vector2((k-1)*r+(j%2)*r*.16,(j-2)*r*.53),Vector2(r-1,r*.53-1))
				layers.draw_rect(rect,Color(["685864","938684","bba48d"][2-j]))
				layers.draw_rect(rect,Color("382e3c"),false,1.8)
		layers.draw_polyline(PackedVector2Array([p+Vector2(6,-r),p+Vector2(-4,-r*.5),p+Vector2(4,-r*.27),p+Vector2(-6,r*.38)]),Color("33222d"),2.5)
	elif o.device=="cord":
		var points=PackedVector2Array()
		for j in 7:points.append(p+Vector2(cos(j*.9),sin(j*.9))*r*.67)
		layers.draw_colored_polygon(points,Color("514655"))
		points.append(points[0])
		layers.draw_polyline(points,Color("dac095"),2,true)
		for j in [-1,1]:
			layers.draw_line(p-Vector2(0,r*1.52),p+Vector2(j*r*.56,r*.34),Color("503322"),5,true)
			layers.draw_line(p-Vector2(0,r*1.52),p+Vector2(j*r*.56,r*.34),Color("edb761"),2,true)
		layers.draw_arc(p+Vector2(0,-r),5,0,TAU,20,Color("ffda76"),3,true)
	else:
		var c=Color("8a9bba" if o.used else "c497ff")
		layers.draw_circle(p,r,Color("221d3dcc"))
		layers.draw_arc(p,r*.87,0,TAU,36,c,1.8,true)
		for j in 4:
			layers.draw_line(p+Vector2.RIGHT.rotated(clock*.4+j*PI/2)*r*.8,p+Vector2.RIGHT.rotated(clock*.4+(j+1)*PI/2)*r*.8,c,1.6,true)
		layers.draw_circle(p,3,c)
func draw_fields():
	for u in units.values():
		var f=u.get("focus",{})
		if f.get("name")=="沉默术" and f.get("map")==game.scene.map:
			var ring=PackedVector2Array()
			for j in 65:
				var v=Vector3(cos(j*TAU/64),0,sin(j*TAU/64))
				ring.append(cam.unproject_position(at(f)+v*4.28))
			layers.draw_colored_polygon(ring,Color("559ecc29"))
			layers.draw_polyline(ring,Color("9de3ffc9"),2,true)
			ink(screen_pt(idx(f))+Vector2(0,23),"沉默  ·  %d"%f.left,"bbecff",13)
	var scale=clampf(screen.y/zoom,22.0,145.0)
	for z in game.scene.get("zones",[]):
		var p=screen_pt(idx(z))
		var r=scale*.35
		if z.kind=="rope":
			var end=screen_pt(int(z.ey)*48+int(z.ex))
			layers.draw_line(p,end,Color("372014"),5,true)
			layers.draw_dashed_line(p,end,Color("f5cc8a"),3,5)
			for v in [p,end]:layers.draw_arc(v,7,0,TAU,24,Color(GOLD),3,true)
		elif z.kind=="ball":
			for j in 12:
				var d=p+Vector2(cos(j*2.4),sin(j*2.4)*.76)*r*sqrt((j+1)/12.0)
				layers.draw_circle(d,3.1,Color("253447"))
				layers.draw_circle(d-Vector2.ONE,1.7,Color("ccdce7"))
		else:
			var occupied=not person(idx(z)).is_empty()
			if occupied:
				r*=1.23
				p.y+=r*.18
			var liquid=PackedVector2Array()
			for j in 32:
				var a=TAU*j/32
				liquid.append(p+Vector2(cos(a),sin(a)*.68)*r*(1+.09*sin(a*5)+.07*cos(a*3+clock)))
			var heal=z.kind=="potion"
			layers.draw_colored_polygon(liquid,Color("c30b49d9" if heal else ("28223848" if occupied else "282238dc")))
			liquid.append(liquid[0])
			layers.draw_polyline(liquid,Color("ffa8c5" if heal else "c4895f"),1.6,true)
			layers.draw_arc(p+Vector2(0,-2),r*.5,3.5,4.8,12,Color("fff5ddbf"),2,true)
			if heal:
				for j in 4:
					var t=fmod(clock*.55+j*.26,1)
					layers.draw_circle(p+Vector2(sin(j*3.7)*r*.59,-r*t),1.5,Color(1,.8,.87,1-t))
			if z.kind=="fire":
				for j in 5:
					var q=p+Vector2((j-2)*r*.32,1)
					var flame=Vector2(2*sin(clock*8+j),-r*(1.05+.44*sin(clock*5+j*1.8)))
					layers.draw_colored_polygon(PackedVector2Array([q+Vector2(-r*.28,0),q+flame,q+Vector2(r*.28,0)]),Color("ff6335eb"))
					layers.draw_circle(q+flame*.27,r*.18,Color("ffe07b"))
		if not minimal and (hover_at==idx(z) or Input.is_key_pressed(KEY_ALT)):ink(p+Vector2(0,r*.95),ZONE_NAMES[z.kind],GOLD,13)
	for u in units.values():
		var p=cam.unproject_position(models[u.id].node.position)
		if u.get("torch",0)>game.world.tick:
			for j in 8:layers.draw_circle(p,scale*(.6+.22*j),Color(1,.54,.12,.03))
			var tip=p+Vector2(.29,-.68)*scale
			layers.draw_line(tip,tip+Vector2(-.05,.3)*scale,Color("683b22"),3)
			layers.draw_circle(tip,7+sin(clock*7)*2,Color("ff9437"))
			layers.draw_circle(tip,4,Color("ffe88d"))
		if u.get("tied"):layers.draw_arc(p,scale*.32,0,TAU,32,Color("d79e68"),4,true)
	if not minimal and actor:
		for ch in prop.get("toolbar",[]):
			if ch.get("mark"):
				var m=ch.mark
				var loc=screen_pt(idx(m))
				layers.draw_arc(loc,scale*.44,clock,clock+5.6,42,Color(GOLD),2.4,true)
				ink(loc+Vector2(0,scale*.5),"锚点  %d"%[m.until-game.world.tick],GOLD,13)
		for t in game.units:
			if t.get("venom"):
				var pv=screen_pt(idx(t))
				ink(pv+Vector2(0,scale*.46),"蛇毒  %d"%(t.venom-game.world.tick),"bcff7c",13)
				for k in 5:
					var v=fmod(clock*1.21+k*.41,1)
					layers.draw_circle(pv+Vector2(cos(k*5.5)*.3,-v*.64)*scale,2.3,Color(.65,1,.25,1-v))
			if t.get("ward"):
				var loc=screen_pt(idx(t))
				layers.draw_arc(loc,scale*.48,0,TAU,42,Color("86dcff"),2.8,true)
				ink(loc+Vector2(0,scale*.44),"月壳  %d"%t.ward.hp,"97dfff",13)
	if impact_end>clock and game.has("fx") and game.fx.has("origin") and game.fx.has("center"):
		var fx=game.fx
		var f=clampf(1-(impact_end-clock)/(.86 if fx.get("effect")=="viper" else .56),0,1)
		var from=screen_pt(fx.origin)+Vector2(0,-23)
		var dest=screen_pt(fx.center)
		var spark=Color({"fire":"ff944e","ice":"82d7ff","arcane":"be92ff","heal":"79f3cb","miss":"fff3de"}.get(fx.tone,"ffde94"))
		spark.a=1-f
		if fx.get("effect")=="viper":
			draw_viper(from,dest,f,scale)
			spark.a=0
		if fx.get("effect") in ["hour","portal","echo","mirror","rain","nova","shell","oath","bloom","eye","moon","quill"]:
			for where in [from,dest]:
				for j in 10:
					var ray=Vector2.RIGHT.rotated(j*TAU/10+f*1.8)
					var p=where+ray*scale*(.32+f*.56)-Vector2(0,scale*.46*f)
					layers.draw_circle(p,2.7*(1-f)+.4,spark)
					layers.draw_line(p,p-ray*6,spark,1.3,true)
		if fx.cells.size()>1:
			for i in fx.cells:
				var spot=screen_pt(i)
				var t=clampf(f*1.4-.15*spot.distance_to(from)/scale,0,1)
				layers.draw_arc(spot,scale*(.12+t*.32),0,TAU,24,spark,2.6,true)
				layers.draw_line(from.lerp(spot,t*.82),from.lerp(spot,t),spark,3,true)
		else:
			layers.draw_line(from.lerp(dest,clampf(f*2.8-.4,0,1)),from.lerp(dest,minf(1,f*2.8)),spark,3,true)
			if f>.32:layers.draw_arc(dest,scale*(f-.32)*.65,0,TAU,32,spark,3,true)
	if flight_time>clock:
		var t=clampf(1-(flight_time-clock)/.43,0,1)
		var a=screen_pt(flight_start)
		var b=screen_pt(flight_end)
		var v=a.lerp(b,t)-Vector2(0,sin(PI*t)*clampf(a.distance_to(b)*.32,36,144))
		layers.draw_circle(v,7,Color("563d21"))
		layers.draw_circle(v,5,Color(GOLD))

func selftest():
	await request("midnight")
	assert(toolbuttons[1].effect=="viper" and toolbuttons[1].uses==4)
	select_tool(toolbuttons[1])
	await target(14*48+13)
	assert(view=="confirm" and actor.pack.items.any(func(i):return i.name=="碧鳞之吻" and i.charges==4))
	dismiss()
	await target(16*48+19)
	await get_tree().create_timer(.4).timeout
	assert(toolbuttons[1].uses==3 and game.fx.effect=="viper")
	panel("status")
	dismiss()
	for i in 13:
		forge_page(i)
		await get_tree().process_frame
		assert(tables.forge.effects[num("effect")].key==tables.forge.designs[i].magic.effect)
	forge_page(0)
	fields.name.text="月下蛇环"
	fields.archive.select(1)
	fields.trigger.select(0)
	fields.bind.select(0)
	await forge_give(true)
	assert(game.patterns.size()==1 and prop.toolbar.any(func(s):return s.name=="月下蛇环" and s.cost=="动作"))
	forge_page(0,true)
	assert(val("name")=="月下蛇环")
	dismiss()
	panel("gear",{"from":"bag","target":"","v":actor.pack.items.back()})
	await get_tree().process_frame
	dismiss()
	print("PASS: native 13 designs, viper click, ally consent, charges, blueprint and auto-equip")
	await request("trial")
	assert(not game.round and toolbuttons[5].key=="燃烧之手")
	select_tool(toolbuttons[5])
	await target(15*48+18)
	await get_tree().create_timer(.35).timeout
	assert(actor.slots==3 and not game.round and game.scene.zones.filter(func(v):return v.kind=="fire").size()==2)
	await request("trial")
	await pick("d")
	for ch in prop.toolbar:
		if ch.key=="沉默术":select_tool(ch)
	await target(14*48+11)
	await get_tree().create_timer(.35).timeout
	assert(actor.focus.name=="沉默术")
	print("PASS: exploration HUD, ignition and silence")
	await request("practice")
	assert(game.round==1 and actor.id=="b" and prop.toolbar.size()>=12)
	for ch in prop.toolbar:
		if ch.key=="粉碎音波":select_tool(ch)
	var aim_point=15*48+17
	var area=await preview_at(aim_point,true)
	assert(area.friends.size()>0 and area.confirm)
	await target(aim_point)
	assert(view=="confirm" and actor.upper==2)
	var cmd=vdata.cmd
	dismiss()
	await command(cmd)
	assert(actor.upper==1 and not game.action)
	print("PASS: area, friendly confirmation and slot")
	await request("practice")
	await command({"op":"move","x":13,"y":14})
	assert(game.get("pending",{}).get("kind")=="借机攻击")
	await command({"op":"react","value":0,"target":game.pending.key})
	assert(not game.has("pending") and actor.x==13)
	await command({"op":"end","turn":game.turn})
	assert(actor.id=="e")
	print("PASS: reaction and initiative")
	await request("pack")
	assert(view=="bag")
	panel("gear",{"from":"bag","target":"","v":actor.pack.items[0]})
	assert(paper.size.x==538)
	dismiss()
	await target(14*48+16)
	assert(view=="loot" and paper.size.x==360 and vdata.target=="practice-loot")
	loot_window(vdata.merged({"key":"gp"}))
	await loot_take("gp",1,false)
	assert(view=="loot" and units["practice-loot"].pack.gold==2)
	dismiss()
	await command({"op":"bag","order":{"do":"throw","key":actor.pack.items[0].id},"x":15,"y":14})
	assert(actor.hp==5)
	await target(14*48+15)
	assert(view=="floor")
	dismiss()
	await command({"op":"field","name":"sip","target":game.scene.zones[0].id})
	assert(actor.hp>5 and actor.conditions.has("倒地"))
	await command({"op":"field","name":"stand"})
	panel("camp")
	assert(game.camp.size()==4)
	await command({"op":"rest"})
	assert(game.world.tick==14400 and actor.hp==prop.p.hp)
	print("PASS: anchored window, right-click row, dose and ration ledger")
	await request("pack")
	var kit
	for i in actor.pack.items:
		if i.partsList:kit=i;break
	assert(kit)
	panel("kit",{"key":kit.id})
	var ref=kit.partsList[0]
	await command({"op":"bag","order":{"do":"extract","key":kit.id,"index":0}})
	for v in actor.pack.items:
		if v.id==kit.id:assert(v.partsList[0].left==ref.left-1)
	await command({"op":"bag","target":"practice-loot","order":{"do":"lootAll"}})
	assert(units["practice-loot"].pack.items.is_empty())
	print("PASS: pack and loot")
	await request("demo")
	for p in ["guide","atlas","record","relic","dm","room","log","sheet","upgrade","status","bag","store","newitem","team","give","requests","deals","spells"]:
		panel(p)
		await get_tree().process_frame
	panel("give")
	fields.base.select(tables.catalog.keys().find("戒指"))
	fields.name.text="琥珀戒指"
	fields.charges.text="3"
	fields.bonus.select(4)
	await give_item()
	assert(actor.pack.items.any(func(v):return v.name=="琥珀戒指" and v.charges==3 and v.bonus==1))
	panel("atlas")
	var closed=game.scene.items.filter(func(o):return o.kind=="chest" and not o.used)
	if closed:
		panel("give",{"chest":closed[0].id})
		fields.base.select(tables.catalog.keys().find("治疗药水"))
		await give_item()
		assert(view=="atlas")
	print("PASS: native supplies, charges and scene directory")
	await command({"op":"travel"})
	assert(game.scene.map=="crypt")
	await command({"op":"travel"})
	assert(game.scene.map=="forest")
	open_builder(false)
	for j in 12:
		job_change(j)
		fields.name.text="小满"
		await to_page(1)
		await to_page(2)
		for i in 6: assert(int(val("s"+str(i)))==int(draft.base[i]))
		for k in [3,4,5]:await to_page(k)
		var checked=await post({"op":"validate","card":draft})
		assert(checked.has("card"),str(checked))
		await to_page(0)
	job_change(0)
	await to_page(2)
	score_mode(1)
	assert(int(val("s0"))==15)
	assert((await post({"op":"validate","card":draft})).has("card"))
	score_mode(2)
	assert((await post({"op":"validate","card":draft})).has("card"))
	score_mode(0)
	fields.s0.select(1)
	swap_ability(1,0)
	assert(int(val("s2"))==15 and int(val("s0"))==14)
	await to_page(0)
	fields.name.text="小满"
	await submit_card()
	assert(units.size()==7 and actor.name=="小满")
	panel("sheet")
	await open_record()
	assert(view=="record")
	panel("relic")
	panel("challenge",{"key":"test","text":"尝试观察"})
	var old_session=session.duplicate()
	var code=session.code
	open_builder(true)
	job_change(1)
	fields.code.text=code
	fields.name.text="小雪"
	await submit_card()
	print("PASS: 12 standard arrays, swap, DM recruit and player creation form")
	assert(not dm and actor.name=="小雪" and not game.has("vault"))
	await command({"op":"chat","text":"玩家同步"})
	await request("sync",old_session)
	assert(dm and game.log.back().text=="玩家同步")
	print("PASS: panels, travel, recruit, join and sync")
	get_tree().quit()




# Room-local blueprints share the rule service's effect definitions.
const RARITIES=["普通","非普通","珍稀","极珍稀","传说","神器"]
func forge_emblem(n,tint):
	var c=Vector2(48,48)
	var ink_color=Color(tint)
	n.draw_circle(c,46,Color("091320"))
	for k in 6:n.draw_circle(c,40-k*4,Color(ink_color,.045))
	n.draw_arc(c,42,0,TAU,72,Color(ink_color,.66),1.0,true)
	n.draw_arc(c,34,0,TAU,72,Color(ink_color,.47),1.3,true)
	for j in 24:
		var v=Vector2.RIGHT.rotated(j*TAU/24)
		n.draw_line(c+v*36,c+v*(46 if j%6==0 else 40),ink_color,1.4,true)
		if j%6==0:n.draw_circle(c+v*42,2.8,Color(GOLD))

func forge_page(i,saved=false):
	panel("forge",{"pattern":i,"saved":saved,"chest":vdata.get("chest","")})

func workshop():
	var f=tables.forge
	var saved_list=game.get("patterns",[])
	var local=vdata.get("saved",false) and not saved_list.is_empty()
	var options=saved_list if local else f.designs
	var current=clampi(int(vdata.get("pattern",0)),0,options.size()-1)
	var bp=options[current]
	var start=current/6*6
	var m=bp.magic
	var tags=f.effects.map(func(t):return t.key)
	btn(paper,"原典  %d"%f.designs.size(),24,83,119,37,forge_page.bind(0,false),not local)
	btn(paper,"图纸  %d"%saved_list.size(),149,83,120,37,forge_page.bind(0,true),local,saved_list.is_empty())
	for i in range(start,mini(start+6,options.size())):
		var d=options[i]
		var fx=f.effects[tags.find(d.magic.effect)]
		var c=Color(TONES[fx.tone])
		var entry=glass(paper,24,133+(i-start)*69,245,61,forge_page.bind(i,local),current==i,8,"122635",c.darkened(.41))
		sigil(entry,fx.icon,32,Vector2(-94,0),c.lightened(.35).to_html())
		txt(entry,d.name,54,4,181,27,17,GOLD if i==current else WHITE,0)
		txt(entry,d.base+"   ·   "+f.triggers[int(d.magic.when)],54,30,182,25,13,MUTED,0)
		tell(entry,d.name,d.desc)
	btn(paper,"〈",24,561,60,43,forge_page.bind(start-6,local),false,start==0)
	txt(paper,"%02d   /   %02d"%[1+start/6,ceili(options.size()/6.0)],85,561,122,43,15,GOLD)
	btn(paper,"〉",209,561,60,43,forge_page.bind(start+6,local),false,start+6>=options.size())
	dot(paper,282,80,1,524,"425365")
	fields.crest=place(Control.new(),paper,298,81,96,96)
	fields.crest.mouse_filter=Control.MOUSE_FILTER_IGNORE
	var bases=tables.catalog.keys().filter(func(k):return tables.catalog[k].has("slot") and k!="飞镖")
	input("name","遗物名称",407,83,299,bp.name).max_length=36
	option("rarity",RARITIES,717,83,197,maxi(0,RARITIES.find(bp.rarity)))
	option("base",bases,407,134,179,bases.find(bp.base))
	option("effect",f.effects.map(func(t):return "能力   ·   "+t.name),597,134,317,tags.find(m.effect))
	option("trigger",f.triggers,300,191,181,int(m.when))
	option("die",f.dice.map(func(i):return "骰面  d%d"%i),491,191,122,f.dice.find(m.die))
	option("charges",range(1,13).map(func(i):return "充能   %d"%i),623,191,134,int(bp.charges)-1)
	option("bonus",range(-3,4).map(func(i):return "加值   %+d"%i),767,191,147,int(bp.bonus)+3)
	option("price",f.prices,300,244,181,int(m.price))
	option("reset",f.cycles.map(func(t):return "补充 · "+t),491,244,243,int(m.reset))
	option("bind",["无需同调","需要同调"],744,244,170,int(bp.bind))
	slab(paper,300,300,614,92,"0a1622","354956",9)
	fields.legend=txt(paper,"",315,303,584,29,15,MINT,0)
	fields.effect_text=txt(paper,"",315,331,584,54,15,WHITE,0)
	fields.effect_text.autowrap_mode=TextServer.AUTOWRAP_WORD_SMART
	input("desc","写下传说，或需要主持人裁定的效果",300,404,614,bp.desc).max_length=250
	input("secret","仅 DM 可见的秘密",300,455,614,bp.secret).max_length=180
	destinations=["hero","store"]
	var targets=["行囊 · "+actor.get("name","未选中"),"共享仓库"]
	for o in game.scene.items:
		if o.kind=="chest" and not o.get("used",false):
			destinations.append("chest/"+o.id)
			targets.append("宝箱 · "+o.name)
	var dest=destinations.find("chest/"+vdata.get("chest",""))
	option("where",targets,300,506,261,dest if dest>=0 else int(not actor))
	option("unknown",["已鉴定","待鉴定"],571,506,138,int(bp.unknown))
	option("archive",["仅铸造本件","同时存为图纸"],719,506,195)
	fields.ready=btn(paper,"铸造并佩戴",300,561,243,44,forge_give.bind(true))
	btn(paper,"铸造并发放",553,561,361,44,forge_give.bind(false),true)
	tell(fields.ready,"立即试用","替换该部位旧装备。若需要同调，自动占用一个同调位。")
	for node in fields.values():
		if node is OptionButton or node is LineEdit:
			var box=node.get_theme_stylebox("normal").duplicate()
			box.content_margin_left=10
			box.content_margin_right=7
			node.add_theme_stylebox_override("normal",box)
			if node is OptionButton:node.add_theme_font_size_override("font_size",15)
	for key in ["effect","trigger","die","price","reset","where","unknown","base"]:
		fields[key].item_selected.connect(update_forge)
	update_forge(0)

func update_forge(_i):
	var f=tables.forge
	var e=f.effects[num("effect")]
	var fatal=e.key=="oath"
	var crest=fields.crest
	clean(crest)
	for connection in crest.draw.get_connections():crest.draw.disconnect(connection.callable)
	crest.draw.connect(forge_emblem.bind(crest,TONES[e.tone]))
	crest.queue_redraw()
	sigil(crest,e.icon,48,Vector2.ZERO,Color(TONES[e.tone]).lightened(.57).to_html())
	for i in f.triggers.size():
		fields.trigger.set_item_disabled(i,(i!=6 if fatal else i==6 or (i>=2 and not e.get("auto",false))))
	if fields.trigger.is_item_disabled(num("trigger")):fields.trigger.select(6 if fatal else 0)
	fields.price.set_item_disabled(1,fatal)
	if fatal and num("price")==1:fields.price.select(0)
	fields.die.disabled=not "#" in e.desc
	fields.ready.disabled=not actor or actor.get("k",4)>=4 or num("where")!=0 or num("unknown")==1 or game.round>0
	var price="午夜失去 1d4 HP，最低保留 1" if num("price")==3 else val("price")
	fields.legend.text="%s    /    %s    /    %s"%[tables.catalog[val("base")].slot,val("trigger"),price]
	fields.legend.add_theme_color_override("font_color",Color("ffad9d" if num("price")==3 else MINT))
	fields.effect_text.text=e.desc.replace("#",str(int(f.dice[num("die")])))

func forge_give(wear):
	var f=tables.forge
	var dst=destinations[num("where")]
	var magic={"effect":f.effects[num("effect")].key,"when":num("trigger"),"die":int(f.dice[num("die")]),"price":num("price"),"reset":num("reset")}
	var order={"do":"create","magic":magic,"name":val("name"),"base":val("base"),"rarity":val("rarity"),"bonus":num("bonus")-3,"charges":num("charges")+1,"where":dst,"bind":bool(num("bind")),"unknown":bool(num("unknown")),"archive":bool(num("archive")),"desc":val("desc"),"secret":val("secret"),"ready":wear}
	await command({"op":"bag","order":order},"" if wear else ("atlas" if dst.begins_with("chest/") else ("store" if dst=="store" and actor else ("bag" if actor else "dm"))))

func set_epitaph():
	command({"op":"epitaph","text":val("epitaph")},"status")

func use_relic(id):
	dismiss()
	for ch in prop.toolbar:
		if ch.get("item")==id:
			select_tool(ch)
			return
	message("需要穿戴、鉴定并满足同调要求。")

func draw_viper(origin,dest,t,scale):
	var head=minf(t*1.52,1.0)
	var normal=(dest-origin).normalized().orthogonal()
	var tail=PackedVector2Array()
	for j in 33:
		var v=lerpf(maxf(0,t*1.85-.55),head,j/32.0)
		var pos=origin.lerp(dest,v)+normal*scale*.21*sin(16*v-t*12)*sin(v*PI)
		pos.y-=scale*(.25*sin(PI*v)+.22*v)
		tail.append(pos)
	var p=tail[-1]
	if t<.83:
		for j in range(1,33):
			var r=1+j*.26
			layers.draw_line(tail[j-1],tail[j],Color("16382c"),r+3,true)
			layers.draw_line(tail[j-1],tail[j],Color("bacc55" if j%4==0 else "64ce78"),r,true)
		var aim=(dest-origin).normalized()
		var jaw=PackedVector2Array([p+aim*12,p+normal*8-aim*3,p-aim*8,p-normal*8-aim*3])
		layers.draw_colored_polygon(jaw,Color("34864b"))
		jaw.append(jaw[0])
		layers.draw_polyline(jaw,Color("dbff7f"),1.4,true)
		for side in [-1,1]:layers.draw_circle(p+normal*4*side,1.7,Color("fff092"))
	if t>.64:
		var u=(t-.64)/.36
		for j in 10:
			var ray=Vector2.RIGHT.rotated(j*.628)
			layers.draw_line(p+ray*scale*.48*u,p+ray*scale*.76*u,Color(.77,1,.23,1-u),2,true)
