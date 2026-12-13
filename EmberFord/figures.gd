extends "res://atelier.gd"
const INK="211b30"
const IVORY="fff3d5"
const LEATHER="492631"
const DARK="1e263e"
var real
var anime
var toy
var low
var foe
var elf
var style
var kit
var skin
var hair
var gold
var steel
var cloth
var silk
var stone
var edge
var n
var hood
var cache={}

func palette(id,k,s):
	style=s
	kit=k
	real=s==0
	anime=s==1
	toy=s==2
	low=s==3
	foe=id>=2
	elf=id==1
	hood=k==1
	n=[16,16,14,8][s]
	skin="88ac59" if foe else ["d99569","ffd7bb","edb383","ca8764"][s]
	hair=["50302b","244795","84351d","3f2630"][s]
	if elf: hair=["b97238","d3deff","ffd475","f3a25a"][s]
	if foe: hair="23343b"
	gold=["c79753","ffe397","ffca57","e2954b"][s]
	steel=["627c8c","e5edff","456b9e","427378"][s]
	edge=["b7ced2","91d9ff","a4d4ed","8ed3c1"][s]
	cloth=["193550","343292","194b83","185456"][s]
	if hood: cloth=["442543","5730a3","62338b","3f3d84"][s]
	if k==2: cloth=["244840","147274","286352","426337"][s]
	if foe: cloth="712d27"
	silk=["8c2927","ec275c","ce3024","e15b25"][s]
	if elf: silk="257b9c"
	if foe: silk="572b2e"
	stone="73f9ff" if not foe else "ff9732"

func face(p):
	var jaw=.47 if real else .31
	form(p,[[-.92,.055,.14,0,.18],[-.83,jaw,.45,0,.16],[-.66,.698,.668,0,.095],[-.32,.91,.862,0,.035],[.05,.98,.945],[.42,.96,.906],[.76,.78,.686],[.98,.23,.23],[1,.01,.01]],skin,n,low,PI/n if low else 0.0)
	for s in [-1,1]:
		if foe or elf:
			arc(p,Vector3(s*.77,-.04,0),Vector3(s*1.29,.05,-.18),Vector3(s*(1.94 if foe else 1.49),.54,-.29),.35,skin,.02,.48)
			arc(p,Vector3(s*.927,.04,.142),Vector3(s*1.18,.088,.028),Vector3(s*(1.82 if foe else 1.37),.46,-.217),.165,"976445" if foe else "d8836d",.014,.45)
			gem(p,s*1.043,-.18,.044,.127,.19,.121,gold)
		else:
			gem(p,s*.92,-.083,0,.302,.475,.254,skin,12)
			gem(p,s*.95,-.087,.073,.16,.294,.128,"bc6b57",10)
		if not foe and not real:
			gem(p,s*.609,-.346,.641,.198,.069,.076,"e68c77",10,Vector3(0,.63*s,.14*s))
	var eyes=group(p,Vector3(0,-.123,0))
	eyes.name="Gaze"
	for s in [-1,1]:
		var socket=group(eyes,Vector3(s*.386,0,.862))
		socket.rotation.y=s*.34
		var h=[.145,.428,.329,.233][style]
		var w=[.292,.33,.284,.245][style]
		var iris="ee9633" if foe else ("3991b3" if not elf else "3aa78f")
		var tilt=.12*s
		gem(socket,0,0,0,w*1.28,h*1.02,.121,INK,12,Vector3(0,0,tilt))
		gem(socket,0,-.012,.025,w*1.21,h*.86,.12,"fff3db",12,Vector3(0,0,tilt))
		var iw=min(w*.91,h*1.13)
		gem(socket,-.013*s,0,.071,iw,h*.98,.087,INK,14)
		gem(socket,-.013*s,-h*.075,.097,iw*.832,h*.79,.068,iris,14)
		gem(socket,-.015*s,.015,.125,iw*.54,h*.723,.043,"161c35",12)
		gem(socket,-iw*.25,h*.238,.149,h*.215,h*.238,.026,"ffffff",10,Vector3.ZERO,true)
		if not real:
			gem(socket,iw*.131,-h*.242,.142,.045,.045,.019,"96ffff",8,Vector3.ZERO,true)
		arc(socket,Vector3(-s*w*.616,h*.265,.068),Vector3(0,h*.65,.144),Vector3(s*w*.825,h*.707,.012),.024,INK,.006,1,6,.021)
		var lift=h*.58+.097
		arc(socket,Vector3(-s*.197,lift-.022,.065),Vector3(s*.068,lift+.045,.112),Vector3(s*.251,lift+.037,-.034),.037 if not anime else .03,INK,.007,.84)
	if not anime:
		form(p,[[-.41,.052,.03,0,.911],[-.361,.121,.113,0,.922],[-.291,.115,.128,0,.946],[.058,.049,.025,0,.915]],skin,8,low)
	else:
		gem(p,0,-.326,.903,.056,.041,.041,"ca8161",8)
	arc(p,Vector3(-.155,-.52,.839),Vector3(.006,-.573,.87),Vector3(.171,-.494,.842),.013,"763732",.009,1,7,.012)
	if foe:
		for s in [-1,1]:
			arc(p,Vector3(.275*s,-.609,.76),Vector3(.343*s,-.533,.88),Vector3(.351*s,-.323,.922),.093,"fff2d3")
	elif (real or low) and not elf:
		form(p,[[-1.119,.1,.1,0,.36],[-.968,.428,.365,0,.357],[-.782,.669,.523,0,.264],[-.611,.773,.638,0,.134]],hair,n,low)
		for s in [-1,1]:
			arc(p,Vector3(s*.853,-.147,.24),Vector3(s*.877,-.669,.547),Vector3(s*.249,-1.031,.579),.149,hair,.103,1,8,.074)
			arc(p,Vector3(0,-.437,.984),Vector3(s*.326,-.409,1.003),Vector3(s*.584,-.719,.734),.072,hair,.021,1,6,.044)
			for j in 4:
				arc(p,Vector3(s*(.046+j*.128),-.644,.765-j*.017),Vector3(s*j*.113,-.875,.857-j*.042),Vector3(s*(.018+j*.098),-1.089+j*.047,.568),.073,Color(hair).lightened(.04*(j%2)),.006)
	return eyes

func tresses(p):
	var high=Color(hair).lightened(.17)
	form(p,[[-.63,.69,.615,0,-.392],[-.077,1.038,.871,0,-.252],[.41,1.054,.952,0,-.139],[.82,.858,.845,0,-.073],[1.064,.541,.536],[1.145,.005,.005]],hair,n,low)
	if elf:
		for s in [-1,1]:
			for j in 4:
				var a=Vector3(s*(.48+.108*j),.27,-.48)
				arc(p,a,Vector3(s*(.74+j*.145),-1.21,-.863),Vector3(s*(.41+j*.185),-2.26+.172*j,-.85),.229,high if j%2==1 else hair,.019,1,8,.065)
			arc(p,Vector3(s*.757,.54,.407),Vector3(s*1.124,-.566,.539),Vector3(s*.739,-1.263,.631),.186,hair,.008,.62,10,.043)
	if foe:
		if kit==0 and (toy or low): return
		for j in 5:
			arc(p,Vector3(0,.934,.483-j*.29),Vector3(0,1.29,.341-j*.32),Vector3(0,1.3-j*.038,-.035-j*.323),.211,silk)
		return
	if kit==0 and (toy or low):
		for s in [-1,1]:
			arc(p,Vector3(.7*s,.382,.412),Vector3(.92*s,.119,.473),Vector3(.891*s,-.355,.361),.132,hair)
		return
	for j in range(-4,5):
		var u=j*.215
		var tip=.13+.122*abs(j)+.095*sin(j*2.95)
		if anime: tip-=.246 if j==0 else .081
		var a=Vector3(u*.8,.914-.019*j*j,.322)
		var b=Vector3(u+.205,.739-.021*j*j,1.165-.023*j*j)
		var c=Vector3(u-.123+.08*sin(j),tip,1.005-.025*j*j)
		if abs(j)>=4: c=Vector3(sign(j)*.947,-.354,.353)
		if low:
			a.x-=.24
			c.x+=.138
		arc(p,a,b,c,.208,Color(hair).lightened(.055*(j%3+1)),.009,.78,7,.055,5 if low else 8)
		if not low and abs(j)<4:
			arc(p,a+Vector3(.028,.095,.124),b+Vector3(.011,.04,.15),a.lerp(b,.32).lerp(c,.698)+Vector3(.03,.028,.15),.01,high,.003,1,6,.021)
	if anime and not hood:
		for s in [-1,1]:
			for j in 4:
				arc(p,Vector3(s*.415,.981-.27*j,-.126),Vector3(s*(1.102+.016*j),1.14-.337*j,-.109),Vector3(s*(1.263+.042*j),1.059-.457*j,-.258),.261,hair,.01,1,6,.06)
		arc(p,Vector3(-.171,1,.246),Vector3(.263,1.787,.228),Vector3(.753,1.212,.31),.071,high,.001,.9,12,.034)
		for s in [-1,1]:
			arc(p,Vector3(s*.74,.684,.53),Vector3(s*1.191,-.036,.415),Vector3(s*.847,-.733,.387),.145,hair,.009,.92,7,.045)
	if not hood and not toy and not anime:
		for j in range(-3,4):
			arc(p,Vector3(j*.216,.64,.316),Vector3(j*.247+.21,1.315-abs(j)*.09,.094),Vector3(j*.255+.205,1.11-abs(j)*.109,-.478),.216,Color(hair).lightened(.044*(j+3)),.03,1,6,.039,5 if low else 8)

func crown(p):
	if hood:
		form(p,[[.678,.16,.16],[.669,1.78,1.63],[.765,1.877,1.78],[.87,1.461,1.444],[1.03,1.252,1.216],[1.632,.871,.844,-.121],[2.143,.498,.49,-.328],[2.43,.283,.278,-.627],[2.497,.066,.072,-.997]],cloth,n,low)
		form(p,[[.685,1.823,1.692],[.733,1.874,1.777]],gold,n)
		form(p,[[.868,1.486,1.46],[1.104,1.244,1.196,-.025]],LEATHER,n)
		form(p,[[1.06,1.289,1.267,-.025],[1.124,1.242,1.225,-.027]],gold,n)
		gem(p,0,.98,1.39,.46,.55,.21,gold,6)
		gem(p,0,.993,1.49,.263,.361,.155,stone,6)
		for s in [-1,1]:
			for j in 3:
				gem(p,(.35+j*.293)*s,.98,1.414-.184*j,.088,.099,.105,gold,6)
		arc(p,Vector3(-.823,2.461,0),Vector3(-1.25,2.497,0),Vector3(-1.262,2.142,0),.153,cloth,.032)
		gem(p,-1.257,2.094,0,.175,.247,.17,gold,8)
		for i in 3:
			arc(p,Vector3(.78,.965,.972),Vector3(1.001+i*.157,1.693,.635),Vector3(1.45+i*.05,1.812-i*.244,.2),.1,silk if i!=1 else edge,.001,1.0,8,.049)
	elif toy and kit==0:
		form(p,[[.38,1.132,1.16],[.54,1.176,1.181],[.94,.943,.942],[1.212,.493,.483],[1.256,.044,.044]],steel,20)
		for h in [.371,.521]: form(p,[[h,1.189,1.21],[h+.07,1.191,1.21]],gold,20)
		for i in 12:
			var a=i*TAU/12
			gem(p,sin(a)*1.139,.633,cos(a)*1.139,.085,.085,.083,gold,8)
		for s in [-1,1]:
			gem(p,s*1.044,.24,.211,.294,.666,.539,gold,10)
			for j in 3:
				arc(p,Vector3(s*1.036,.145+j*.159,.422),Vector3(s*1.31,.256+j*.252,.24),Vector3(s*(1.417+.043*j),.62+j*.24,-.044),.118,IVORY)
		arc(p,Vector3(0,1.07,-.059),Vector3(0,1.354,1.075),Vector3(0,.366,1.229),.148,gold,.066)
		gem(p,0,.518,1.234,.347,.394,.164,gold,8)
		gem(p,0,.533,1.316,.201,.25,.113,stone,6)
		for j in range(-2,3):
			arc(p,Vector3(.04*j,1.19,-.07),Vector3(.163*j,2.436-.103*abs(j),-.455),Vector3(.294*j,1.041-.089*abs(j),-1.254),.156,Color(silk).lightened(.053*(j+2)),.036,1.37,12,.097)
		form(p,[[1.12,.32,.325],[1.326,.311,.342]],gold,12)
	elif low and kit==0:
		form(p,[[.44,1.207,1.19],[.77,1.177,1.186],[1.204,.691,.693],[1.365,.03,.03]],steel,8,true,PI/8)
		form(p,[[.399,1.254,1.273],[.568,1.246,1.263]],gold,8,true,PI/8)
		for s in [-1,1]:
			form(p,[[.26,.218,.245,s*1.014],[.756,.185,.233,s*1.322],[1.272,.01,.01,s*1.444]],IVORY,5,true)
			box(p,s*.937,.011,.427,.365,.84,.423,steel,Vector3(.06,.29*s,-.18*s))
	elif kit==2:
		for s in [-1,1]:
			arc(p,Vector3(s*.912,.07,.209),Vector3(s*1.22,1.06,-.128),Vector3(s*1.028,1.38,-.654),.082,gold)
			for j in 3:
				arc(p,Vector3(s*1.016,.11+j*.199,.204),Vector3(s*(1.29+j*.056),.185+j*.175,.009),Vector3(s*1.372,.583+j*.228,-.189),.105,cloth if j%2 else gold)

func mantle(b,shoulder):
	var rows=[]
	for j in 11:
		var row=[]
		var q=j*.1
		for i in 25:
			var u=(i-12)/12.0
			var y=lerpf(.084+u*u*.16+.03*cos(u*9),shoulder,q)
			var z=lerpf(-.415+.083*u*u,-.159,q)+.04*cos(15*u)*(1.1-q*.46)
			row.append(Vector3(u*lerpf(.454,.238,q),y,z))
		rows.append(row)
	strips(b,rows,silk,false,false)
	if not low:
		stitch(b,rows[0],.019,gold)
		for k in [0,24]:
			var pts=[]
			for r in rows: pts.append(r[k])
			stitch(b,pts,.018,gold)
	# An embroidered four-point star visible from behind.
	var cy=shoulder*.616
	for s in [-1,1]:
		stitch(b,[Vector3(0,cy+.228,-.347),Vector3(s*.089,cy,-.383),Vector3(0,cy-.234,-.417)],.024,gold)
	gem(b,0,cy,-.394,.297,.071,.035,gold,8)
	if anime:
		for j in 2:
			arc(b,Vector3(-.176,shoulder,-.069),Vector3(-.59,shoulder+.121-j*.19,-.274),Vector3(-.826,shoulder+.042-j*.226,-.271),.058,silk,.003,.61,9,.012)

func costume(b,h,s,w):
	mantle(b,s)
	var coat=steel if kit==0 else cloth
	var q=s-h
	form(b,[[h-.053,w*.77,.138],[h+.079,w*.68,.136],[s-.128,w,.204],[s-.046,w*.944,.187],[s+.035,.119,.114]],coat,n,low)
	var hem=.119 if hood else h-.227
	form(b,[[hem,w*1.374,.254],[h-.032,w*.8,.164],[h+.069,w*.683,.153]],cloth,n,low)
	for j in 2:
		var r=1.396-j*.08
		form(b,[[hem+j*.044,w*r,.263-j*.009],[hem+.021+j*.044,w*r-.006,.261-j*.009]],gold if j==0 else silk,n)
	for k in [-1,1]:
		var l=h-.04
		stitch(b,[Vector3(k*.092,l,.168),Vector3(k*.141,hem,.241)],.019,gold)
		if kit==0:
			# Layered tassets and breastplate filigree.
			for j in 3:
				var y=h-.191+j*.065
				var x=(.233-.019*j)*k
				form(b,[[y,.135,.148,x,.005],[y+.071,.117,.129,x,.009]],steel,n,low)
				form(b,[[y,.136,.149,x,.005],[y+.016,.135,.15,x,.005]],edge,n)
			for j in 3:
				arc(b,Vector3(0,s-.235+j*.05,.196),Vector3(k*.128,s-.203+j*.054,.219),Vector3(k*.219,s-.111+j*.034,.086),.015,edge if j!=2 else gold,.004)
		else:
			arc(b,Vector3(k*.157,s-.037,.148),Vector3(k*.139,s-.214,.191),Vector3(0,h+.046,.157),.026,gold,.01)
	if kit==2:
		rod(b,Vector3(-.218,s+.232,-.423),Vector3(-.172,h-.219,-.351),.164,LEATHER,.853)
		for i in 4:
			var v=Vector3(-.29+i*.049,s+.411+sin(i)*.029,-.424)
			rod(b,Vector3(-.218,s+.185,-.42),v,.023,OAK)
			gem(b,v.x,v.y,v.z,.056,.155,.041,silk,6)
		rod(b,Vector3(.203,s,.171),Vector3(-.172,h+.037,.199),.058,LEATHER)
		for j in 3: gem(b,.112-j*.055,s-.109-j*.058,.216,.028,.031,.028,gold)
	form(b,[[h-.051,w*.9,.19],[h+.049,w*.833,.172]],LEATHER,n)
	box(b,0,h,.187,.127,.098,.028,gold)
	box(b,0,h,.204,.085,.059,.019,LEATHER)
	box(b,.024,h,.221,.058,.017,.016,gold)
	box(b,.207,h-.045,.139,.111,.151,.095,"87422c",Vector3(0,.32,0))
	box(b,.211,h-.014,.151,.128,.067,.111,"ac6133",Vector3(0,.32,0))
	gem(b,.229,h-.031,.206,.027,.028,.026,gold)
	form(b,[[s-.055,w*1.04,.224],[s+.024,w*1.014,.241],[s+.095,.167,.168]],silk,n,low)
	for j in 2:
		arc(b,Vector3(-.189,s+.045-j*.063,.095),Vector3(-.061,s-.112-j*.079,.378),Vector3(.22,s-.005+j*.033,.108),.041,Color(silk).lightened(.066*j),.028)
	gem(b,0,s-.071,.237,.116,.138,.046,gold,10)
	gem(b,0,s-.065,.266,.071,.094,.038,stone,8)
	if hood:
		for side in [-1,1]:
			for j in 3:
				var t0=.19+j*.061
				var x=side*t0
				var z=.236-j*.043
				var y=hem+.119+(j%2)*.064
				gem(b,x,y,z,.032,.086,.03,gold,6)
				gem(b,x,y,z,.069,.024,.023,gold,6)
		gem(b,0,hem+.138,.241,.069,.113,.021,gold,6)
		gem(b,0,hem+.139,.255,.031,.066,.016,stone,6)
		for j in 3:
			gem(b,0,h+.091+j*.069,.159+j*.014,.031,.034,.031,gold,8)

func limbs(b,h,s,w):
	var legs=[]
	var arms=[]
	for side in [-1,1]:
		var leg=group(b,Vector3((.098 if hood else .123)*side,h,0))
		leg.name="Foot"+str(legs.size())
		leg.rotation.y=side*.134
		legs.append(leg)
		var boot=group(leg,Vector3(0,-h,0))
		var reach=.138 if hood else .203
		form(boot,[[.016,.082,.126,0,.042],[.04,.099,reach*.762,0,.052],[.093,.093,reach*.755,0,.052],[.155,.084,.093],[.295,.096,.098],[h,.099,.089]],LEATHER,10,low)
		form(boot,[[.015,.099,reach*.763,0,.051],[.053,.102,reach*.778,0,.052]],INK,10,low)
		if not hood:
			form(boot,[[.163,.095,.103],[h*.566,.119,.112]],steel if kit==0 else "884634",10,low)
			form(boot,[[h*.559,.123,.12],[h*.559+.041,.121,.114]],gold,10,low)
			gem(boot,0,h*.568,.092,.135,.167,.069,edge if kit==0 else LEATHER,8)
			gem(boot,0,.091,.158,.194,.12,.116,steel if kit==0 else "744637",10)
		var arm=group(b,Vector3(side*(w+.029),s-.066,0))
		arm.name="Shoulder"+str(arms.size())
		arms.append(arm)
		arm.rotation.z=side*.259
		form(arm,[[-.354,.077,.088],[-.28,.092,.092],[-.188,.12,.1],[-.079,.096,.099],[.07,.104,.091]],cloth,10,low)
		form(arm,[[-.36,.083,.087],[-.208,.107,.104]],steel if kit==0 else LEATHER,10,low)
		for y in [-.338,-.238]:
			form(arm,[[y,.109,.11],[y+.023,.108,.109]],gold,10)
		if kit==0:
			for j in 2:
				var y=-.143+j*.082
				form(arm,[[y,.161,.172],[y+.087,.152,.154],[y+.134,.113,.124],[y+.157,.006,.009]],steel,n,low)
				form(arm,[[y,.17,.176],[y+.028,.169,.174]],gold,n)
				gem(arm,0,y+.046,.153,.04,.041,.033,gold,8)
		else:
			gem(arm,0,-.015,0,.279,.232,.269,cloth,n)
			form(arm,[[-.112,.123,.126],[-.076,.138,.138]],gold,10)
		gem(arm,0,-.407,.036,.176,.158,.16,LEATHER,10)
		for i in 3: gem(arm,0,-.361-i*.036,.102,.129,.047,.059,"75402b",8)
	return [legs,arms]

const OAK="99492d"
func shield(arm):
	var p=group(arm,Vector3(0,-.317,.206))
	p.rotation=Vector3(.362,-.156,.22)
	if toy or foe:
		for layer in [[.717,0,INK],[.697,.03,gold],[.651,.047,LEATHER],[.588,.067,cloth]]:
			cone(p,0,0,layer[1],layer[0],.056,layer[0],layer[2],1,0,Vector3(PI/2,0,0))
		for i in 16:
			var a=i*TAU/16
			gem(p,.311*sin(a),.311*cos(a),.091,.029,.027,.028,gold,8)
			var r=.264 if i%2==0 else .181
			rod(p,Vector3(.097*sin(a),.097*cos(a),.108),Vector3(r*sin(a),r*cos(a),.11),.063 if i%2==0 else .043,gold,0,5)
	else:
		for layer in [[1.0,0,INK],[.959,.023,gold],[.84,.039,cloth]]:
			var m=layer[0]
			var z=layer[1]
			form(p,[[-.418*m,.012,.034,0,z],[-.202*m,.234*m,.057,0,z],[.201*m,.339*m,.068,0,z],[.305*m,.257*m,.054,0,z],[.384*m,.005,.026,0,z]],layer[2],8 if low else 16,low)
		for s in [-1,1]:
			for j in 3:
				arc(p,Vector3(s*.064,.036-j*.047,.125),Vector3(s*.187,.072-j*.058,.143),Vector3(s*(.264-.022*j),.213-j*.077,.08),.029,IVORY if anime else gold,.002,.54)
			stitch(p,[Vector3(0,-.297,.106),Vector3(s*.101,-.144,.111),Vector3(0,.237,.133)],.017,gold)
			for j in 4: gem(p,s*(.273-j*.017),.159-j*.09,.097,.024,.024,.027,gold,8)
	gem(p,0,0,.136,.236,.251,.067,INK,12)
	gem(p,0,0,.157,.205,.22,.091,gold,12)
	gem(p,0,0,.201,.132,.152,.07,stone,8)
	gem(p,-.021,.034,.237,.041,.039,.017,IVORY,8)

func loadout(arms):
	var p=group(arms[1],Vector3(0,-.397,.072))
	p.rotation.x=.345
	if kit==0:
		p.rotation.z=-.56
		shield(arms[0])
		cone(p,0,0,0,.053,.373,.054,LEATHER)
		gem(p,0,-.184,0,.104,.132,.106,gold)
		form(p,[[.103,.063,.03],[.213,.097,.051],[.314,.069,.043],[.813,.055,.021],[.981,.002,.001]],edge,4,true)
		form(p,[[.208,.046,.014,0,.043],[.718,.015,.009,0,.031],[.836,.003,.004,0,.024]],"397696",4,true)
		for s in [-1,1]:
			arc(p,Vector3(0,.174,0),Vector3(s*.149,.166,0),Vector3(s*.222,.248,0),.039,gold,.009)
			rod(p,Vector3(.08*s,.212,0),Vector3(.057*s,.81,0),.015,IVORY,.38)
		gem(p,0,.179,.052,.116,.177,.062,gold,6)
		gem(p,0,.181,.086,.071,.097,.031,stone,6)
	elif kit==1:
		p.rotation.z=-.762 if anime else -.548
		cone(p,0,.124,0,.048,1.168,.05,OAK)
		for j in [-.462,-.109,.117,.623,.694]:
			cone(p,0,j,0,.073,.056,.073,gold,.87,8)
		for k in [-1,1]:
			arc(p,Vector3(0,.658,0),Vector3(k*.312,.853,0),Vector3(k*.145,1.109,0),.043,gold,.014,1.0,10)
			arc(p,Vector3(k*.081,.749,0),Vector3(k*.293,.84,0),Vector3(k*.259,.982,0),.032,edge)
		form(p,[[.743,.001,.001],[.933,.111,.11],[1.133,.001,.001]],"31d7ef",6,true)
		gem(p,-.029,.974,.078,.047,.112,.051,IVORY,6,Vector3(0,0,-.231),true)
	else:
		p.rotation.z=-.614
		p.scale=Vector3.ONE*(.731 if anime else .858)
		for s in [-1,1]:
			arc(p,Vector3(0,0,0),Vector3(.244,s*.304,0),Vector3(-.093,s*.583,0),.037,OAK,.022,1,12)
			arc(p,Vector3(-.086,s*.576,0),Vector3(-.142,s*.629,0),Vector3(-.051,s*.664,0),.033,gold,.01)
			rod(p,Vector3(-.099,s*.594,0),Vector3(-.135,0,0),.012,IVORY)
			gem(p,.073,s*.153,0,.098,.121,.089,gold,6)
			arc(p,Vector3(.118,s*.236,0),Vector3(.231,s*.262,0),Vector3(.177,s*.404,0),.023,gold)

func make(parent,id,mode,k):
	var key=Vector3i(id,mode,k)
	var root
	if cache.has(key):
		root=cache[key].duplicate()
		parent.add_child(root)
	else:
		palette(id,k,mode)
		root=group(parent)
		var base="ab3e29" if foe else ("844493" if elf else "246586")
		for z in [[.031,.88,.067,INK],[.065,.886,.019,gold],[.084,.836,.031,LEATHER],[.103,.788,.011,base]]:
			cone(root,0,z[0],0,z[1],z[2],z[1],z[3],1,0)
		for j in 16:
			var a=j*TAU/16
			gem(root,.413*sin(a),.087,.413*cos(a),.025,.024,.025,gold,6)
		var b=group(root,Vector3(0,.109,0))
		b.name="Figure"
		if foe: b.scale=Vector3(.829,.792,.829)
		var h=[.713,.478,.554,.58][style]
		var s=h+[.567,.388,.484,.489][style]
		var radius=[.19,.338,.261,.247][style]
		var w=[.235,.214,.252,.245][style]
		costume(b,h,s,w)
		var parts=limbs(b,h,s,w)
		loadout(parts[1])
		cone(b,0,s+.063,0,.171,.209,.183,skin)
		var head=group(b,Vector3(0,s+.072+radius,0))
		head.name="Head"
		head.scale=Vector3.ONE*radius
		face(head)
		tresses(head)
		crown(head)
		finish()
		cache[key]=root.duplicate()
	var body=root.get_node("Figure")
	return {"node":root,"body":body,"origin":body.scale,"legs":[body.get_node("Foot0"),body.get_node("Foot1")],"arms":[body.get_node("Shoulder0"),body.get_node("Shoulder1")],"head":body.get_node("Head"),"eyes":body.get_node("Head/Gaze")}

func clear():
	for n0 in cache.values(): n0.free()
	cache.clear()

func animate(a,t,moving,swing,dead):
	var v=sin(t*14)*.63 if moving else 0.0
	a.body.position.y=.113+.011*sin(t*3)+abs(v)*.087
	a.body.rotation.x=1.45 if dead else swing*.32
	a.body.scale=a.origin*(.7 if dead else 1.0)
	a.head.rotation=Vector3(-.09+.023*sin(t*2.3)-swing*.29,.121*sin(t*1.39),.032*cos(t*1.73)) if not dead else Vector3.ZERO
	a.eyes.scale.y=clamp(abs(fmod(t,4.81)-.951)*14,.07,1.0) if not dead else .07
	for i in 2:
		a.legs[i].rotation.x=v*(1-i*2)
		a.arms[i].rotation.x=(-.28 if i else -.362)-v*(1-i*2)-swing*(1.89 if i else .44)
