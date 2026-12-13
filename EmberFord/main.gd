extends Node3D
const Ford=preload("res://ford.gd")
const Figures=preload("res://figures.gd")
var ford=Ford.new()
var figures=Figures.new()
var cam=Camera3D.new()
var yaw=.16
var pitch=.69
var focus=Vector3(0,.07,0)
var zoom=13.8
func setup():
	var we=WorldEnvironment.new()
	var env=Environment.new()
	var bg=CanvasLayer.new()
	bg.layer=-10
	add_child(bg)
	var pane=ColorRect.new()
	bg.add_child(pane)
	pane.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	pane.mouse_filter=Control.MOUSE_FILTER_IGNORE
	var shader=Shader.new()
	shader.code="""shader_type canvas_item;
	void fragment() {
		vec2 pt = UV - vec2(0.5,0.39);
		float glow=1.0-smoothstep(0.03,0.84,length(pt*vec2(1.03,0.94)));
		vec3 c=mix(vec3(0.027,0.048,0.089),vec3(0.21,0.33,0.39),glow);
		vec2 dust=UV*vec2(85.,51.);
		dust.y+=TIME*0.28;
		float r=fract(sin(dot(floor(dust),vec2(27.13,57.77)))*45368.45);
		c+=vec3(0.88,0.59,0.28)*step(.982,r)*(1.0-smoothstep(.016,.11,length(fract(dust)-.5)))*(.56+.41*sin(TIME*1.55+r*2025.));
		COLOR=vec4(c,1.);
	}"""
	var mat=ShaderMaterial.new()
	mat.shader=shader
	pane.material=mat
	env.background_mode=Environment.BG_CANVAS
	env.background_canvas_max_layer=-10
	env.background_color=Color("1c2a36")
	env.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color=Color("fff5ed")
	env.ambient_light_energy=.43
	we.environment=env
	add_child(we)
	var key=DirectionalLight3D.new()
	key.light_color=Color("ffebce")
	key.light_energy=.53
	key.rotation_degrees=Vector3(-53,-34,0)
	key.shadow_enabled=true
	key.directional_shadow_max_distance=68
	add_child(key)
	var rim=DirectionalLight3D.new()
	rim.rotation_degrees=Vector3(-22,144,0)
	rim.light_energy=.24
	rim.light_color=Color("bddbff")
	add_child(rim)
	ford.build(self)
	add_child(cam)
	cam.projection=Camera3D.PROJECTION_ORTHOGONAL
	camera()
func camera():
	cam.size=zoom
	cam.position=focus+Vector3(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch))*29
	cam.look_at(focus)

const STYLES=["写实比例","二次元","彩绘微缩","低多边形","混搭"]
const KITS=["剑盾","星杖","短弓"]
const MOVES=["挥砍","火焰箭","射击"]
const AC=[18,12,15]
const REACH=[1,24,16]
const NAMES=["凯恩","希尔薇","豺耳","灰牙"]
const MAXHP=[12,8,7,7]
const START=[Vector2i(-2,0),Vector2i(-4,1),Vector2i(2,-1),Vector2i(4,1)]
const NONE=Vector2i(999,999)
const DIRECTIONS=[Vector2i.LEFT,Vector2i.RIGHT,Vector2i.UP,Vector2i.DOWN,Vector2i(-1,-1),Vector2i(1,-1),Vector2i(1,1),Vector2i(-1,1)]
var squad=[]
var cast=[]
var samples=[]
var playfield=Node3D.new()
var exhibition=Node3D.new()
var markers=Node3D.new()
var hover_cell=Node3D.new()
var line=Node3D.new()
var tactics=Node3D.new()
var show_grid=true
var selected=0
var style=2
var gallery=false
var turn=0
var spent=false
var steps=6
var action="walk"
var status=""
var busy=false
var ended=false
var t=0.0
var table_cam=[]
var hover=NONE
var last_hover=-1
var parent_cell={}

var manual=false
var preview_kit=0
var solo=-1
var preview_id=0
var turntable=0.0
var run_test=false
var locked=false
var floaters=[]
var event_log=[]
func _ready():
	setup()
	add_child(playfield)
	add_child(exhibition)
	playfield.add_child(markers)
	playfield.add_child(hover_cell)
	playfield.add_child(line)
	playfield.add_child(tactics)
	figures.ring(markers,Vector3.ZERO,.484,.032,"ffe698")
	for i in 4:
		figures.box(hover_cell,0 if i%2 else .46*(i-1),0,.46*(i-2) if i%2 else 0,.93 if i%2 else .023,.021,.023 if i%2 else .93,"ffeaab",Vector3.ZERO,true)
	figures.finish()
	ui_setup()
	reset()
	var args=OS.get_cmdline_user_args()
	if args.has("test"):
		await tests()
	elif args.size()>=2 and args[0].ends_with(".png"):
		match args[1]:
			"wide": overview()
			"close":
				comparison()
				inspect_sample(2)
				turntable=-.32
			"mill":
				focus=Vector3(-3,.71,-5.22)
				zoom=7.43
				pitch=.49
				yaw=.69
				camera()
			"gallery": comparison()
			"elf":
				comparison()
				toggle_model()
				set_kit(1)
			"mages":
				comparison()
				set_kit(1)
			"fight":
				fight()
				select_action("attack")
			"mixed": apply_style(4)
			"bow":
				comparison()
				set_kit(2)
		for i in 4: await get_tree().process_frame
		await RenderingServer.frame_post_draw
		get_viewport().get_texture().get_image().save_png(args[0])
		get_tree().quit()

func reset():
	if busy: return
	if gallery: comparison()
	for a in cast: a.node.queue_free()
	cast.clear()
	squad.clear()
	for i in 4:
		squad.append({"cell":START[i],"kit":[0,1,0,2][i],"hp":MAXHP[i],"walk":false,"swing":0.0,"potion":true,"guard":false})
		cast.append(null)
		rebuild(i)
	selected=0
	turn=0
	steps=6
	spent=false
	manual=false
	ended=false
	locked=false
	event_log.clear()
	action="walk"
	home()
	note("点击地面移动，点击哥布林开战。按 V 俯瞰渡口，北边的踏石也能过河。")
	refresh()

func overview():
	if gallery: return
	if zoom>17.6:
		home()
	else:
		pitch=.681
		yaw=.079
		focus=Vector3(0,-.53,0)
		zoom=20.54
		camera()

func home():
	if gallery:
		focus=Vector3(0,1.15,0)
		pitch=.267
		yaw=0
		zoom=4.23 if solo<0 else 3.17
		if solo>=0:
			pitch=.192
			focus.y=1.16
		turntable=0
	else:
		focus=Vector3(0,-.44,0)
		yaw=.16
		pitch=.68
		zoom=14.8
	camera()

func rebuild(i):
	var face=.35 if i<2 else -.72
	if cast[i]!=null:
		face=cast[i].node.rotation.y
		cast[i].node.queue_free()
	cast[i]=figures.make(playfield,i,[0,1,2,3][i] if style==4 else style,squad[i].kit)
	cast[i].node.position=ford.world(squad[i].cell)
	cast[i].node.rotation.y=face

func comparison():
	if busy: return
	gallery=not gallery
	playfield.visible=not gallery
	exhibition.visible=gallery
	for p in ford.lamps: p.visible=not gallery
	ford.north.visible=not gallery
	for d in ford.drifting: d[0].visible=not gallery
	if gallery:
		solo=-1
		table_cam=[focus,yaw,pitch,zoom]
		preview_id=selected if selected<2 else 0
		preview_kit=squad[preview_id].kit
		recast()
		home()
	else:
		focus=table_cam[0]
		yaw=table_cam[1]
		pitch=table_cam[2]
		zoom=table_cam[3]
		camera()
	refresh()

func inspect_sample(i):
	if not gallery: return
	solo=i
	for j in samples.size():
		var a=samples[j]
		a.node.visible=i<0 or i==j
		a.node.position.x=(j-1.5)*1.49 if i<0 else 0.0
	for child in exhibition.get_children():
		if child is MultiMeshInstance3D: child.visible=i<0
	home()
	refresh()

func recast():
	for child in exhibition.get_children(): child.queue_free()
	samples.clear()
	for i in 4:
		var a=figures.make(exhibition,preview_id,i,preview_kit)
		a.node.position=Vector3((i-1.5)*1.49,.27,0)
		figures.cone(exhibition,a.node.position.x,.212,0,1.01,.122,1.01,"684632",1,0)
		samples.append(a)
	figures.finish()
	if solo>=0: inspect_sample(solo)

func apply_style(k):
	if busy: return
	style=k
	for i in 4: rebuild(i)
	if gallery: comparison()
	note("已应用混搭，每位角色使用不同画风。" if k==4 else "全队和对手已切换为「"+STYLES[k]+"」。")
	refresh()

func set_kit(k):
	if busy: return
	if gallery:
		preview_kit=k
		recast()
	elif turn==0 and not ended:
		squad[selected].kit=k
		rebuild(selected)
		note("%s 换上%s，护甲等级 %d，攻击距离 %d 尺。"%[NAMES[selected],KITS[k],AC[k],REACH[k]*5])
	refresh()

func unit_at(pos):
	for i in 4:
		if squad[i].cell==pos and squad[i].hp>0: return i
	return -1
func dist(a,b):
	return max(abs(a.x-b.x),abs(a.y-b.y))
func open_cell(v): return ford.valid(v) and unit_at(v)<0
func paths():
	var at=squad[selected].cell
	parent_cell={at:at}
	var queue=[at]
	for p in queue:
		for d in DIRECTIONS:
			var v=p+d
			if parent_cell.has(v) or not open_cell(v): continue
			if d.x and d.y and not open_cell(p+Vector2i(d.x,0)) and not open_cell(p+Vector2i(0,d.y)): continue
			queue.append(v)
			parent_cell[v]=p
func path_to(v):
	var result=[]
	while parent_cell.has(v) and parent_cell[v]!=v:
		result.push_front(v)
		v=parent_cell[v]
	return result
func approach(target,r):
	var best=null
	for v in parent_cell:
		if dist(v,squad[target].cell)>r: continue
		var a=path_to(v)
		if best==null or a.size()<best.size(): best=a
	return best
func move(route):
	if route.is_empty(): return
	busy=true
	var who=selected
	squad[who].walk=true
	refresh()
	for v in route:
		var m=cast[who].node
		var diff=ford.world(v)-m.position
		m.rotation.y=atan2(diff.x,diff.z)
		if not run_test: await create_tween().tween_property(m,"position",ford.world(v),.15).finished
		m.position=ford.world(v)
		squad[who].cell=v
		if turn>0: steps-=1
	squad[who].walk=false
	busy=false
	refresh()

func note(s):
	status=s
	if not event_log.has(s) or event_log.back()!=s:
		event_log.append(s)
		if event_log.size()>6: event_log.pop_front()
	if info!=null: info.text=status
func select_action(a):
	if busy or ended or gallery: return
	if a!="walk" and spent:
		note("本回合的动作已经用过了。还能移动或结束回合。")
		return
	if a=="heal" and not squad[selected].potion:
		note("这瓶药水已用完。")
		return
	action=a
	match a:
		"attack": note("点选目标  ·  %s，射程 %d 尺。允许选中友军。"%[MOVES[squad[selected].kit],REACH[squad[selected].kit]*5])
		"heal": note("点选自己或相邻单位恢复 2d4 + 2 点生命，也可以治疗敌人。")
		"walk": note("点击地块移动  ·  按住 Shift 可忽略单位模型。")
	refresh()
func fight():
	if busy or ended or gallery or turn>0: return
	turn=1
	steps=6
	spent=false
	note("进入战斗  ·  "+NAMES[selected]+" 先手，每轮可移动 30 尺并执行一个动作。")
	refresh()
func control(i):
	if busy or ended or squad[i].hp<=0: return
	if turn==0 and (i<2 or manual):
		selected=i
		action="walk"
		note("正在操控 "+NAMES[i]+"  ·  选中地格移动。")
	else:
		note("%s   HP %d / %d   AC %d   距离 %d 尺"%[NAMES[i],squad[i].hp,MAXHP[i],AC[squad[i].kit] if i<2 else 15,dist(squad[i].cell,squad[selected].cell)*5])
	refresh()

func resolve(target,heal=false):
	if ended or spent or busy or squad[target].hp<=0: return
	if not heal and selected==target:
		note("请选择其他目标。")
		return
	if heal and not squad[selected].potion: return
	if heal and squad[target].hp==MAXHP[target]:
		note("目标的生命已满，药水已保留。")
		return
	var kit=squad[selected].kit
	var reach=1 if heal else REACH[kit]
	var route=approach(target,reach)
	if route==null:
		note("没有可以接近目标的路线。")
		return
	if turn==0 and not heal: fight()
	if turn>0 and route.size()>steps:
		note("还差 %d 尺才能触及目标。先移动靠近，或选择远程装备。"%[(route.size()-steps)*5])
		return
	await move(route)
	busy=true
	var who=selected
	var a=cast[who].node
	var b=cast[target].node
	var d=b.position-a.position
	if who!=target: a.rotation.y=atan2(d.x,d.z)
	var roll=randi_range(1,20)
	if squad[target].guard: roll=min(roll,randi_range(1,20))
	var bonus=5 if who<2 else 4
	var armor=AC[squad[target].kit] if target<2 else 15
	var hit=heal or roll==20 or (roll!=1 and roll+bonus>=armor)
	var amount=0
	var sides=[8,10,6][kit] if who<2 else 6
	if heal:
		squad[who].potion=false
		amount=min(MAXHP[target]-squad[target].hp,randi_range(1,4)+randi_range(1,4)+2)
	elif hit:
		amount=randi_range(1,sides)+([3,0,3][kit] if who<2 else 2)
		if roll==20: amount+=randi_range(1,sides)
	if not run_test:
		refresh()
		var swing=create_tween()
		swing.tween_method(func(v): squad[who].swing=v,0.0,1.0,.17)
		swing.tween_method(func(v): squad[who].swing=v,1.0,0.0,.2)
		await get_tree().create_timer(.17).timeout
		var spark=figures.group(playfield,a.position+Vector3.UP)
		var color="71ffae" if heal else ("ffac39" if kit==1 else "fff2bc")
		figures.gem(spark,0,0,0,.26,.26,.26,color,8,Vector3.ZERO,true)
		figures.finish()
		await create_tween().tween_property(spark,"position",b.position+Vector3.UP*.84,clamp(d.length()*.065,.08,.51)).finished
		burst(spark.position,color)
		spark.queue_free()
	squad[target].hp=max(0,squad[target].hp+(amount if heal else -amount))
	var outcome=("恢复 %d"%amount if heal else ("伤害 %d"%amount if hit else "未命中"))
	var detail="药水" if heal else "%s  d20 (%d) + %d  对抗 AC %d"%[MOVES[kit],roll,bonus,armor]
	if roll==20 and not heal: outcome="重击  "+outcome
	note("%s  →  %s     %s    ·    %s"%[NAMES[who],NAMES[target],detail,outcome])
	if not run_test:
		popup(b.position,outcome,"91ffbe" if heal else "ffe2a0")
		if hit and not heal:
			var p=b.position
			var bounce=create_tween()
			bounce.tween_property(b,"position",p+d.normalized()*.11+Vector3.UP*.08,.08)
			bounce.tween_property(b,"position",p,.15)
		await get_tree().create_timer(.27).timeout
	busy=false
	spent=turn>0
	action="walk"
	if squad[2].hp+squad[3].hp==0 or squad[0].hp+squad[1].hp==0:
		ended=true
		note("守住了渡口！  按 R 重新挑战。" if squad[0].hp+squad[1].hp>0 else "队伍已倒下。按 R 再试一次。")
	refresh()

func burst(pos,c):
	for j in 11:
		var p=figures.group(playfield,pos)
		figures.gem(p,0,0,0,.107,.145,.103,c,6,Vector3.ZERO,true)
		var tw=create_tween().set_parallel(true)
		tw.tween_property(p,"position",pos+Vector3(sin(j*2.4),randf_range(-.6,1.3),cos(j*2.4))*randf_range(.3,.85),.4)
		tw.tween_property(p,"scale",Vector3.ONE*.01,.4)
		tw.chain().tween_callback(p.queue_free)
	figures.finish()

func end_turn():
	if busy or ended or turn==0 or gallery: return
	while not ended:
		selected=(selected+1)%4
		if selected==0: turn+=1
		if squad[selected].hp<=0: continue
		squad[selected].guard=false
		steps=6
		spent=false
		action="walk"
		refresh()
		if selected<2 or manual:
			if event_log.is_empty() or not status.contains("→"): note(NAMES[selected]+" 行动  ·  可移动 30 尺并使用一个动作。")
			return
		var chosen=-1
		var shortest=null
		for i in 2:
			if squad[i].hp<=0: continue
			var path=approach(i,REACH[squad[selected].kit])
			if path!=null and (shortest==null or path.size()<shortest.size()):
				shortest=path
				chosen=i
		busy=true
		if not run_test: await get_tree().create_timer(.42).timeout
		busy=false
		if chosen!=-1:
			if shortest.size()>steps: await move(shortest.slice(0,steps))
			else: await resolve(chosen)
		busy=true
		if not run_test: await get_tree().create_timer(.55).timeout
		busy=false
func guard():
	if not busy and not ended and not spent and turn>0 and not gallery:
		squad[selected].guard=true
		spent=true
		action="walk"
		note("闪避  ·  在下次轮到你之前，对你的攻击掷两次取低。")
		refresh()

func _exit_tree():
	figures.clear()

var ui=CanvasLayer.new()
var menu=Control.new()
var info:Label
var hint:Label
var tags=[]
var font
var offset=Vector2.ZERO
const WHITE="f4efe3"
const AMBER="f6cc84"
const MINT="9de1c9"
func ui_setup():
	add_child(ui)
	ui.add_child(menu)
	if ResourceLoader.exists("res://Ford.ttf"):
		font=load("res://Ford.ttf")
	else:
		font=SystemFont.new()
		font.font_names=PackedStringArray(["Microsoft YaHei","Noto Sans SC","SimHei"])
	menu.mouse_filter=Control.MOUSE_FILTER_IGNORE
	for i in 4:
		var tag=label(ui,"",0,0,112,29,15,WHITE)
		tag.add_theme_stylebox_override("normal",skin("16212cf2","876b4d",6))
		tags.append(tag)
	get_viewport().size_changed.connect(resize)
func skin(bg,edge,r=8):
	var s=StyleBoxFlat.new()
	s.bg_color=Color(bg)
	s.border_color=Color(edge)
	s.set_border_width_all(1)
	s.set_corner_radius_all(r)
	return s
func label(p,s,x,y,w,h,sz,c=WHITE):
	var l=Label.new()
	l.text=s
	l.position=Vector2(x,y)
	l.size=Vector2(w,h)
	l.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	l.vertical_alignment=VERTICAL_ALIGNMENT_CENTER
	l.add_theme_font_override("font",font)
	l.add_theme_font_size_override("font_size",sz)
	l.add_theme_color_override("font_color",Color(c))
	l.mouse_filter=Control.MOUSE_FILTER_IGNORE
	p.add_child(l)
	return l
func slab(x,y,w,h):
	var q=Panel.new()
	q.position=Vector2(x,y)
	q.size=Vector2(w,h)
	q.add_theme_stylebox_override("panel",skin("101d29f5","635741",12))
	menu.add_child(q)
func button(s,x,y,w,cb,active=false,off=false,h=42):
	var b=Button.new()
	b.position=Vector2(x,y)
	b.size=Vector2(w,h)
	b.focus_mode=Control.FOCUS_NONE
	b.disabled=off
	b.text=s
	b.mouse_default_cursor_shape=Control.CURSOR_POINTING_HAND
	b.add_theme_font_override("font",font)
	b.add_theme_font_size_override("font_size",17)
	b.add_theme_stylebox_override("normal",skin("664727" if active else "223243","efbc69" if active else "465562"))
	b.add_theme_stylebox_override("hover",skin("464136","f9c66a"))
	b.add_theme_stylebox_override("pressed",skin("6b4828","f7de93"))
	b.add_theme_stylebox_override("disabled",skin("1e2a35","32404a"))
	b.add_theme_color_override("font_color",Color(AMBER if active else WHITE))
	b.add_theme_color_override("font_hover_color",Color("fff1b3"))
	b.add_theme_color_override("font_disabled_color",Color("81909b"))
	b.pressed.connect(cb)
	menu.add_child(b)
	return b
func popup(pos,s,c):
	var l=label(ui,s,0,0,180,48,24,c)
	l.add_theme_color_override("font_outline_color",Color("1a1420"))
	l.add_theme_constant_override("outline_size",7)
	floaters.append([pos,l,t])
func resize():
	if squad.size()==4: refresh()
func refresh():
	if not is_inside_tree(): return
	for n in menu.get_children():
		menu.remove_child(n)
		n.queue_free()
	var size=get_viewport().get_visible_rect().size
	var h=size.y
	offset=Vector2((size.x-1360)*.5,0)
	menu.position=offset
	slab(22,18,354,64)
	label(menu,"余 烬 渡 口",33,21,147,54,24,AMBER)
	var state="画风工坊" if gallery else ("战斗结束" if ended else ("自由探索" if not turn else "第 %d 轮"%turn))
	label(menu,"/    "+state,173,23,174,49,18,MINT)
	info=null
	hint=null
	if gallery:
		if solo>=0:
			button("上一款",397,29,103,inspect_sample.bind((solo+3)%4))
			button("四款同看",510,29,147,inspect_sample.bind(-1),true)
			button("下一款",667,29,103,inspect_sample.bind((solo+1)%4))
		slab(821,18,517,64)
		button("角色   "+NAMES[preview_id],832,29,151,toggle_model)
		button("复位视角",993,29,115,home)
		button("返回渡口   Tab",1118,29,207,comparison,true)
		slab(166,h-146,1028,124)
		label(menu,"试穿",178,h-133,78,42,17,AMBER)
		for k in 3: button(KITS[k],258+k*99,h-133,90,set_kit.bind(k),preview_kit==k)
		label(menu,"点击模型看特写   ·   右键转身   ·   试穿不改变战斗装备" if solo<0 else STYLES[solo]+"   ·   滚轮缩放   ·   右键转身   ·   单击回到四款同看",555,h-133,613,42,16,MINT)
		label(menu,"应用到全场",182,h-79,140,42,17,AMBER)
		for i in 5:
			button(["A   写实比例","B   二次元","C   彩绘微缩","D   低多边形","E   混搭"][i],327+i*171,h-79,160,apply_style.bind(i),style==i)
		return
	button("大厅",509,29,76,func(): get_tree().change_scene_to_file("res://campaign.tscn"),false,busy)
	slab(594,18,744,64)
	button("全景  V",607,29,124,overview)
	button("DM 接管" if manual else "敌方自动",743,29,120,toggle_dm,manual,busy or ended)
	button("视角复位",874,29,113,home)
	button("重开  R",997,29,102,reset,false,busy)
	button("画风对比   Tab",1109,29,216,comparison,true,busy)
	var u=squad[selected]
	var k=u.kit
	slab(38,h-142,1284,121)
	label(menu,NAMES[selected]+"   /   "+KITS[k],50,h-135,203,40,21,AMBER)
	label(menu,"HP  %d / %d     AC  %d"%[u.hp,MAXHP[selected],AC[k] if selected<2 else 15],49,h-95,209,31,17,MINT)
	label(menu,STYLES[style]+"   ·   "+("探索中" if not turn else "剩 %d 尺"%(steps*5)),54,h-66,199,33,15)
	var off=busy or ended
	info=label(menu,status,258,h-137,1036,40,17,WHITE)
	button("移动",271,h-87,94,select_action.bind("walk"),action=="walk",off,50)
	button(MOVES[k]+"  1",375,h-87,119,select_action.bind("attack"),action=="attack",off or spent,50)
	button("药水  2" if u.potion else "已用尽",504,h-87,116,select_action.bind("heal"),action=="heal",off or spent or not u.potion,50)
	if turn==0:
		for j in 3:
			button(KITS[j],644+j*91,h-87,84,set_kit.bind(j),k==j,off or selected>=2,50)
		button("换人  Q",929,h-87,126,cycle,false,off,50)
	else:
		button("闪避  3",646,h-87,115,guard,u.guard,off or spent,50)
		label(menu,"已用动作" if spent else "可用动作 × 1",765,h-91,148,54,16,MINT)
		button("战报",933,h-87,118,toggle_log,locked,false,50)
	button("再来一次" if ended else ("进入战斗" if not turn else "结束回合   空格"),1073,h-87,226,main_action,true,busy,50)
	if turn>0:
		button("范围  G",389,29,114,toggle_grid,show_grid)
	if locked and turn>0:
		slab(281,97,798,224)
		for j in event_log.size(): label(menu,event_log[j],288,105+j*34,784,31,16)
	hint=label(menu,"",341,h-186,678,36,15,WHITE)
	hint.add_theme_stylebox_override("normal",skin("132232e8","435153",14))
	paths()
	grid_display()
	markers.visible=not ended
	hover=NONE
	last_hover=-1
	line.hide()
	hover_cell.hide()
func toggle_model():
	preview_id=1-preview_id
	recast()
	refresh()
func toggle_log():
	locked=not locked
	refresh()
func toggle_dm():
	if busy: return
	manual=not manual
	if not manual and selected>=2:
		if turn>0:
			await end_turn()
			return
		selected=0
	note("DM 模式  ·  你可以控制敌方的移动和动作。" if manual else "敌方将自动行动。")
	refresh()
func cycle():
	if turn or busy or ended or gallery: return
	control((selected+1)%(4 if manual else 2))
func main_action():
	if gallery or busy: return
	if ended: reset()
	elif turn: end_turn()
	else: fight()
func picking(pos):
	var from=cam.project_ray_origin(pos)
	var dir=cam.project_ray_normal(pos)
	var hit=Plane(Vector3.UP,.04).intersects_ray(from,dir)
	if hit==null: return NONE
	if abs(hit.x)<2.55: hit=Plane(Vector3.UP,ford.height(round(hit.x))).intersects_ray(from,dir)
	return Vector2i(roundi(hit.x),roundi(hit.z))
func hovered(pos,v):
	if Input.is_key_pressed(KEY_SHIFT): return -1
	for i in 4:
		if squad[i].hp<=0: continue
		var rect=tags[i].get_rect()
		if tags[i].visible and rect.has_point(pos): return i
	var i=unit_at(v)
	if i>=0 or action=="walk": return i
	for j in 4:
		if squad[j].hp<=0: continue
		var foot=cam.unproject_position(cast[j].node.position)
		var head=cam.unproject_position(cast[j].node.position+Vector3.UP*1.65)
		if Geometry2D.get_closest_point_to_segment(pos,foot,head).distance_to(pos)<get_viewport().get_visible_rect().size.y*.34/zoom: return j
	return -1
func preview(pos):
	if busy or ended or get_viewport().gui_get_hovered_control()!=null:
		line.hide()
		hover_cell.hide()
		hover=NONE
		last_hover=-1
		hint.text="右键旋转    ·    中键平移    ·    滚轮缩放    ·    Shift 仅选地面"
		return
	var v=picking(pos)
	var target=hovered(pos,v)
	if v==hover and target==last_hover: return
	hover=v
	last_hover=target
	hover_cell.visible=ford.valid(v)
	hover_cell.position=ford.world(v)+Vector3.UP*.088
	for n in line.get_children(): n.queue_free()
	line.show()
	if target>=0:
		hint.text="%s    HP %d/%d    AC %d    距离 %d 尺    ·    %s"%[NAMES[target],squad[target].hp,MAXHP[target],AC[squad[target].kit] if target<2 else 15,dist(squad[selected].cell,squad[target].cell)*5,("治疗" if action=="heal" else "攻击" if action=="attack" or (target>=2 and not manual) else "选择")]
	elif ford.details.has(v) and not ford.valid(v): hint.text=ford.details[v]
	elif parent_cell.has(v):
		var route=path_to(v)
		hint.text="移动 %d 尺    ·    右键旋转    中键平移    滚轮缩放    Shift 仅选地面"%(route.size()*5)
		if ford.details.has(v): hint.text=ford.details[v]+"   ·   %d 尺"%(route.size()*5)
		for j in route.size():
			var point=ford.world(route[j])+Vector3.UP*.117
			figures.gem(line,point.x,point.y,point.z,.125,.088,.125,"ff8664" if turn and j>=steps else "fff5ad",8,Vector3.ZERO,true)
		figures.finish()
	else: hint.text="右键旋转    ·    中键平移    ·    滚轮缩放    ·    Shift 仅选地面"
func click(pos):
	if gallery:
		if solo>=0: inspect_sample(-1)
		else:
			for j in samples.size():
				var p=cam.unproject_position(samples[j].node.position)
				if abs(pos.x-p.x)<.734*get_viewport().get_visible_rect().size.y/zoom:
					inspect_sample(j)
					break
		return
	if busy or ended: return
	var v=picking(pos)
	var target=hovered(pos,v)
	if target>=0:
		if action=="heal": await resolve(target,true)
		elif action=="attack" or (target>=2 and selected<2 and not manual):
			if spent: note("本回合已使用动作。还能移动或结束回合。")
			else: await resolve(target)
		else: control(target)
	elif v==Vector2i(-5,-2) and turn==0:
		for i in 2:
			squad[i].hp=MAXHP[i]
		note("营火短休  ·  凯恩与希尔薇恢复了生命。")
		refresh()
	elif not open_cell(v):
		note(ford.details.get(v,"无法抵达这里。"))
	elif action!="walk":
		note("请点击角色或名牌。按 Esc 切回移动。")
	else:
		var route=path_to(v)
		if route.is_empty(): note("没有可通行的路线。")
		elif turn>0 and route.size()>steps: note("移动距离不足，本回合还可移动 %d 尺。"%(steps*5))
		else: await move(route)

func _unhandled_input(e):
	if e is InputEventKey and e.pressed and not e.echo:
		match e.keycode:
			KEY_TAB: comparison()
			KEY_R: reset()
			KEY_F: home()
			KEY_V: overview()
			KEY_G:
				show_grid=not show_grid
				grid_display()
			KEY_Q: cycle()
			KEY_ESCAPE:
				if gallery and solo>=0: inspect_sample(-1)
				elif gallery: comparison()
				else: select_action("walk")
			KEY_1: select_action("attack")
			KEY_2: select_action("heal")
			KEY_3: guard()
			KEY_SPACE: main_action()
	if e is InputEventMouseMotion:
		if e.button_mask & MOUSE_BUTTON_MASK_RIGHT:
			if gallery: turntable+=e.relative.x*.014
			else: yaw-=e.relative.x*.009
			pitch=clamp(pitch+e.relative.y*.006,.18 if gallery else .4,1.36)
			camera()
		elif e.button_mask & MOUSE_BUTTON_MASK_MIDDLE and not gallery:
			var move_by=(Vector3.RIGHT*e.relative.x+Vector3.BACK*e.relative.y/sin(pitch)).rotated(Vector3.UP,yaw)
			focus-=move_by*zoom/get_viewport().get_visible_rect().size.y
			focus=focus.clamp(Vector3(-11,-.78,-7),Vector3(11,2,7))
			camera()
	if e is InputEventMouseButton and e.pressed:
		if e.button_index==MOUSE_BUTTON_LEFT: click(e.position)
		elif e.button_index==MOUSE_BUTTON_WHEEL_UP or e.button_index==MOUSE_BUTTON_WHEEL_DOWN:
			zoom=clamp(zoom*(.89 if e.button_index==MOUSE_BUTTON_WHEEL_UP else 1.12),1.65 if gallery and solo>=0 else 3.2,8.0 if gallery else 23.0)
			if gallery and solo>=0: focus.y=1.16+max(0.0,3.17-zoom)*.239
			camera()

func _process(dt):
	if squad.size()<4: return
	t+=dt
	ford.update(t)
	var occupied=[]
	for i in 4:
		var a=samples[i] if gallery else cast[i]
		if gallery: a.node.rotation.y=turntable
		figures.animate(a,t+i,gallery==false and squad[i].walk,0.0 if gallery else squad[i].swing,not gallery and squad[i].hp<=0)
		var tag=tags[i]
		tag.visible=(solo<0) if gallery else squad[i].hp>0
		var size=get_viewport().get_visible_rect().size
		var point=cam.unproject_position(a.node.position+(Vector3.ZERO if gallery else Vector3.UP*(2.29 if squad[i].kit==1 else (1.73 if i>=2 else 2.073))))
		tag.position=point+Vector2(-56,26 if gallery else -33)
		tag.visible=tag.visible and tag.position.y>82 and tag.position.y<size.y-170
		if tag.visible and not gallery:
			for other in occupied:
				if tag.get_rect().intersects(other):
					if abs(tag.position.x-other.position.x)>63:
						tag.position.x=other.position.x+sign(tag.position.x-other.position.x)*114
					else: tag.position.y=other.position.y-31
			occupied.push_front(tag.get_rect())
		tag.text=(["A","B","C","D"][i]+"  "+STYLES[i]) if gallery else ("%s  %d/%d"%[NAMES[i],squad[i].hp,MAXHP[i]])
		tag.modulate=Color(AMBER if gallery or i==selected else ("ff9e83" if i>=2 else MINT))
	if not gallery:
		markers.position=cast[selected].node.position+Vector3.UP*.106
		preview(get_viewport().get_mouse_position())
	for f in floaters.duplicate():
		if t-f[2]>1.22:
			f[1].queue_free()
			floaters.erase(f)
		else:
			f[1].visible=not gallery
			f[1].position=cam.unproject_position(f[0]+Vector3.UP*(1.14+t-f[2]))-Vector2(90,25)

func toggle_grid():
	show_grid=not show_grid
	refresh()
func grid_display():
	for n in tactics.get_children(): n.queue_free()
	if busy or ended or not show_grid or not turn or gallery: return
	if action=="walk":
		var area={}
		for v in parent_cell:
			if path_to(v).size()<=steps: area[v]=true
		for v in area:
			var pt=ford.world(v)+Vector3.UP*.086
			for d in DIRECTIONS.slice(0,4):
				var outer=not area.has(v+d)
				var w=.87 if outer else .19
				figures.box(tactics,pt.x+d.x*.476,pt.y,pt.z+d.y*.476,.021 if d.x else w,.018,w if d.x else .021,"93edcc" if outer else "fcf1bb",Vector3.ZERO,true)
	else:
		for i in 4:
			if squad[i].hp==0 or (i==selected and action=="attack"): continue
			var route=approach(i,1 if action=="heal" else REACH[squad[selected].kit])
			if route!=null and route.size()<=steps:
				figures.ring(tactics,ford.world(squad[i].cell)+Vector3.UP*.095,.495,.035,"74ffc6" if action=="heal" else "ff7047")
	figures.finish()

func tests():
	run_test=true
	seed(12345)
	assert(ford.valid(Vector2i.ZERO))
	var count=0
	for x in range(-11,12):
		for z in range(-7,8):
			var v=Vector2i(x,z)
			if ford.valid(v):
				count+=1
				assert(parent_cell.has(v) or unit_at(v)>=0)
	print("Navigable cells: ",count)
	await move(path_to(Vector2i(-3,-5)))
	var stones=path_to(Vector2i(3,-5))
	assert(stones.has(Vector2i(0,-5)) and stones.size()==6)
	await move(stones)
	assert(squad[0].cell==Vector2i(3,-5))
	reset()
	assert(path_to(Vector2i(11,7)).size()>10)
	overview()
	assert(zoom>18)
	overview()
	assert(zoom<16)
	assert(not ford.valid(Vector2i(0,2)))
	assert(path_to(Vector2i(-1,0)).size()==1)
	assert(path_to(Vector2i(4,0)).size()==6)
	comparison()
	for j in 3:
		set_kit(j)
		assert(samples.size()==4 and squad[0].kit==0)
		await get_tree().process_frame
	inspect_sample(2)
	assert(samples[2].node.visible and not samples[0].node.visible)
	toggle_model()
	assert(preview_id==1 and solo==2)
	inspect_sample(-1)
	assert(samples[1].node.visible)
	apply_style(4)
	assert(not gallery and style==4)
	set_kit(1)
	assert(squad[0].kit==1)
	set_kit(0)
	await move(path_to(Vector2i(-1,0)))
	assert(squad[0].cell==Vector2i(-1,0))
	await resolve(2)
	assert(turn==1 and spent and steps==4)
	await end_turn()
	assert(selected==1)
	squad[3].hp=4
	await resolve(3)
	assert(spent)
	await end_turn()
	assert(turn==2 or ended)
	reset()
	squad[2].hp=1
	await resolve(2,true)
	assert(squad[2].hp>1 and not squad[0].potion)
	await resolve(1)
	assert(spent)
	toggle_dm()
	await end_turn()
	await end_turn()
	assert(selected==2)
	reset()
	fight()
	guard()
	assert(spent and squad[0].guard)
	for trial in 12:
		reset()
		for j in 24:
			if ended: break
			assert(selected<2)
			var enemy=2 if squad[2].hp>0 else 3
			await resolve(enemy)
			if not spent and not ended:
				var route=approach(enemy,REACH[squad[selected].kit])
				if route!=null: await move(route.slice(0,steps))
			await end_turn()
			await get_tree().process_frame
		assert(ended)
	print("PASS: 12 complete encounters")
	print("PASS: terrain, navigation, wardrobe, gallery, damage, turns, AI, healing enemy, friendly targeting, DM, dodge")
	await get_tree().process_frame
	get_tree().quit()
