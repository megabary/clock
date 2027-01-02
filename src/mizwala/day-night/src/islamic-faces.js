// Islamic faces, same arguments as face.js: al-Jazari's elephant clock and castle clock, and an astrolabe. Drawn freely after the originals.
function met(c,x0,x1){var g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#7a5314');g.addColorStop(.35,'#ffe9a0');g.addColorStop(.6,'#d3a548');g.addColorStop(1,'#7a5314');return g}
function dot(c,x,y,r,col,st){c.beginPath();c.arc(x,y,r,0,7);if(col){c.fillStyle=col;c.fill()}if(st){c.strokeStyle=st;c.stroke()}}
function shape(c,d,f,s,w){var p=new Path2D(d);c.fillStyle=f;c.fill(p);if(s){c.lineWidth=w||3;c.strokeStyle=s;c.stroke(p)}}
function ball(c,x,y,r){var g=c.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);g.addColorStop(0,'#fff6c8');g.addColorStop(.45,'#e3a745');g.addColorStop(1,'#7a4a10');dot(c,x,y,r,g)}
// m, while the hour strikes (see ../moving/moves.js): bird -1..1, ball [x,y], snake 0..1, arm 0..1 (raised), trunk 0..1, ear 0..1, ring 0..1, hit 0..1
function mix(a,b,k){return a.map(function(v,i){return v+(b[i]-v)*k})}
function elephant(c,W,GH,t,pr,note,m){
  m=m||{};
  var cx=W/2,i,g,K='#4a2b0c';c.lineJoin='round';c.lineCap='round';
  c.save();c.translate(cx-215,0);c.scale(430/430,1);
  // ground
  c.beginPath();c.roundRect(6,GH-20,430,16,8);c.fillStyle=met(c,6,436);c.fill();c.lineWidth=2.5;c.strokeStyle='#5d3e0c';c.stroke();
  g=c.createLinearGradient(0,300,0,GH);g.addColorStop(0,'#b9c3cc');g.addColorStop(1,'#77848f');var D='#3d4750';
  // far legs, tail, body
  shape(c,'M118 440 L118 512 L160 512 L162 440Z M262 440 L264 512 L306 512 L304 440Z','#68747e',D);
  shape(c,'M382 372 C404 392 402 430 396 458','rgba(0,0,0,0)',D,7);
  shape(c,'M110 372 C130 312 210 304 270 308 C340 310 388 340 388 404 C390 440 384 470 384 512 L334 512 C334 492 332 474 322 464 C270 476 220 474 186 464 C182 480 182 496 182 512 L134 512 C132 480 122 450 112 430 Z',g,D);
  // head and trunk
  var T=mix([40,346,44,380,42,412,40,446,34,470,22,480,14,488,20,500,32,498,58,492,68,456,72,424],[42,342,42,366,34,374,22,386,16,366,18,346,18,334,2,332,0,344,-8,396,24,436,72,424],m.trunk||0);
  shape(c,'M150 336 C136 300 84 290 60 322 C'+T.slice(0,6)+' C'+T.slice(6,12)+' C'+T.slice(12,18)+' C'+T.slice(18)+' C86 434 112 434 128 420 C150 400 158 366 150 336Z',g,D);
  shape(c,'M70 414 C66 436 50 446 36 440 C52 438 54 424 56 408Z','#fbf3df',D,2);
  c.save();c.translate(150,345);c.scale(1-.28*(m.ear||0),1);c.translate(-150,-345);shape(c,'M112 322 C146 306 170 330 164 366 C158 398 130 408 116 384 C106 366 102 338 112 322Z','#a4b0ba',D);c.restore();
  dot(c,82,352,4.5,'#1b1f23');
  [144,154,164,174].forEach(function(x){shape(c,'M'+(x-4)+' 511 q4 -7 8 0Z','#e6e9ec')});
  // cloth
  shape(c,'M172 312 C230 300 300 302 342 322 L350 424 C300 440 230 440 180 426Z','#9c2b22','#5a130e');
  c.lineWidth=5;c.strokeStyle='#e3b752';c.beginPath();c.moveTo(185,416);c.bezierCurveTo(232,430,300,430,342,414);c.stroke();
  for(i=0;i<7;i++)dot(c,192+i*24,442-Math.abs(i-3)*2.2,5,'#e3b752');
  for(i=0;i<3;i++){c.save();c.translate(212+i*50,372);c.lineWidth=2.5;c.strokeStyle='#e3b752';c.strokeRect(-11,-11,22,22);c.rotate(Math.PI/4);c.strokeRect(-11,-11,22,22);c.restore()}
  // tower: four posts, platform, dome
  c.beginPath();c.roundRect(158,292,208,20,5);c.fillStyle=met(c,158,366);c.fill();c.lineWidth=2.5;c.strokeStyle='#5d3e0c';c.stroke();
  g=c.createLinearGradient(0,110,0,292);g.addColorStop(0,'#1d4a63');g.addColorStop(1,'#12303f');c.fillStyle=g;c.fillRect(178,110,168,182);
  [172,338].forEach(function(x){c.beginPath();c.roundRect(x,106,14,188,4);c.fillStyle=met(c,x,x+14);c.fill();c.stroke()});
  c.beginPath();c.roundRect(156,96,212,16,5);c.fillStyle=met(c,156,368);c.fill();c.stroke();
  shape(c,'M176 96 C172 52 224 44 262 26 C300 44 352 52 348 96Z','#2f8f8a','#0e4441');
  c.lineWidth=2;c.strokeStyle='rgba(240,225,170,.6)';[[212,96,212,60,262,28],[262,96,262,60,262,28],[312,96,312,60,262,28]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2],q[3],q[4],q[5]);c.stroke()});
  // the bird
  c.save();c.translate(260,30);c.rotate(.16*Math.abs(m.bird||0));c.scale(m.bird===undefined?1:Math.cos(m.turn||0)||.01,1);c.translate(-260,-30);
  shape(c,'M246 22 C240 8 256 0 264 6 C268 -2 280 0 279 8 L287 12 L279 14 C280 24 268 30 258 28 L238 32Z','#e3b752','#5d3e0c',2);dot(c,273,8,1.8,'#2a1206');
  if(m.bird){c.save();c.translate(252,18);c.rotate(-.9*Math.abs(m.bird));shape(c,'M0 0 C-10 -4 -20 2 -26 10 C-14 14 -4 12 4 6Z','#ffe9a0','#5d3e0c',2);c.restore()}c.restore();
  if(m.bird){c.lineWidth=2.5;c.strokeStyle='rgba(255,233,160,'+Math.min(1,Math.abs(m.bird)*1.2)+')';[13,23,33].forEach(function(q){c.beginPath();c.arc(262+30*Math.cos(m.turn||0),14,q,(Math.cos(m.turn||0)<0?Math.PI:0)-.5,(Math.cos(m.turn||0)<0?Math.PI:0)+.5);c.stroke()})}
  // dial
  var dx=262,dy=196,R=72;dot(c,dx,dy,R+7,met(c,dx-R,dx+R));c.lineWidth=2.5;c.strokeStyle='#5d3e0c';c.stroke();dot(c,dx,dy,R,'#fbf3df');c.lineWidth=1.5;c.stroke();
  for(i=1;i<=12;i++){var a=i*Math.PI/6;tx(c,String(i),dx+Math.sin(a)*(R-15),dy-Math.cos(a)*(R-15)+1,21,K)}
  a=(t%12)*Math.PI/6;c.save();c.translate(dx,dy);c.rotate(a);shape(c,'M-4 10 L-3 -34 L-8 -32 L0 -46 L8 -32 L3 -34 L4 10Z','#9c2b22','#5a130e',1.5);c.restore();dot(c,dx,dy,7,met(c,dx-7,dx+7));
  // serpents on both sides with a ball
  [-1,1].forEach(function(s){c.save();c.translate(262,0);c.scale(s,1);if(s>0&&m.snake){c.translate(92,286);c.rotate(.1*m.snake);c.translate(-92,-286)}
    c.lineWidth=13;c.strokeStyle='#0e4441';c.beginPath();c.moveTo(92,286);c.bezierCurveTo(140,270,140,200,116,178);c.bezierCurveTo(100,162,106,138,126,138);c.stroke();
    c.lineWidth=8;c.strokeStyle='#3fae8f';c.stroke();
    shape(c,'M118 130 C130 122 146 130 152 140 L138 142 L150 150 C140 156 124 152 118 146Z','#3fae8f','#0e4441',2.5);dot(c,130,136,2.5,'#fff');c.restore()});
  // the vase that takes the ball
  shape(c,'M402 474 h30 c0 8 -4 8 -4 14 c6 6 4 16 -2 24 h-18 c-6 -8 -8 -18 -2 -24 c0 -6 -4 -6 -4 -14Z',met(c,402,432),'#5d3e0c',2.5);
  if(m.ring>0&&m.ring<1){c.lineWidth=3;c.strokeStyle='rgba(255,233,160,'+(1-m.ring)+')';c.beginPath();c.ellipse(417,472,14+34*m.ring,5+12*m.ring,0,Math.PI,2*Math.PI);c.stroke()}
  if(m.ball!==null){var bp=m.ball||[419,147];ball(c,bp[0],bp[1],8)}
  // the driver
  shape(c,'M104 306 C100 276 108 254 124 250 C142 252 150 276 150 318 C134 326 114 322 104 306Z','#2f6fa3','#163a58');
  dot(c,124,236,14,'#c98d5c');shape(c,'M108 232 C106 212 142 210 141 232 C130 226 118 226 108 232Z','#fbf3df','#8a5f2a',2);
  c.save();c.translate(117,258);c.rotate((m.arm||0)*.95);c.translate(-117,-258);shape(c,'M118 264 L84 276 L80 268 L114 252Z','#2f6fa3','#163a58',2);c.lineWidth=5;c.strokeStyle='#7a5314';c.beginPath();c.moveTo(82,272);c.lineTo(62,312);c.stroke();dot(c,61,314,7,'#e3b752','#5d3e0c');c.restore();
  if(m.hit>0&&m.hit<1){c.lineWidth=3;c.strokeStyle='rgba(255,233,160,'+(1-m.hit)+')';for(i=0;i<5;i++){a=-2.9+i*.45;c.beginPath();c.moveTo(61+Math.cos(a)*(12+16*m.hit),314+Math.sin(a)*(12+16*m.hit));c.lineTo(61+Math.cos(a)*(20+24*m.hit),314+Math.sin(a)*(20+24*m.hit));c.stroke()}}
  c.restore();
}
// Twelve doors: each hour one more opens and a figure stands in it, while the crescent walks above them.
// m: door 0..1 of this hour's door, tilt 0..1 of the falcons, balls [y left, y right] or null, rings [0..1,0..1]
function castle(c,W,GH,t,pr,note,m){
  m=m||{};
  var cx=W/2,x0=cx-210,w=420,h=t%12,n=Math.floor(h)||12,i,g;c.lineJoin='round';
  g=c.createLinearGradient(0,0,0,GH);g.addColorStop(0,'#e9c98e');g.addColorStop(1,'#b98648');
  c.beginPath();c.moveTo(x0,GH-4);c.lineTo(x0,34);for(i=0;i<9;i++){var a=x0+i*w/9;c.lineTo(a,i%2?34:10);c.lineTo(a+w/9,i%2?34:10)}c.lineTo(x0+w,GH-4);c.closePath();c.fillStyle=g;c.fill();c.lineWidth=4;c.strokeStyle='#6b4217';c.stroke();
  c.save();c.clip();c.lineWidth=1.5;c.strokeStyle='rgba(107,66,23,.22)';for(i=0;i<20;i++){var y=42+i*26;c.beginPath();c.moveTo(x0,y);c.lineTo(x0+w,y);for(var k=0;k<9;k++){var x=x0+k*52+(i%2)*26;c.moveTo(x,y);c.lineTo(x,y+26)}c.stroke()}c.restore();
  // night blue strip with the crescent
  c.beginPath();c.roundRect(x0+14,46,w-28,58,10);c.fillStyle='#143a5c';c.fill();c.lineWidth=3;c.strokeStyle='#b8862f';c.stroke();
  for(i=0;i<26;i++)dot(c,x0+24+nz(i)*(w-48),54+nz(i+50)*42,1.2+nz(i+9),'rgba(255,240,190,.75)');
  var mx=x0+36+((m.moon===undefined?h:m.moon)/12)*(w-72);c.beginPath();c.arc(mx,75,20,Math.PI*.35,Math.PI*1.65);c.quadraticCurveTo(mx-7,75,mx+20*Math.cos(Math.PI*.35),75+20*Math.sin(Math.PI*.35));c.fillStyle='#ffe28a';c.fill();
  // doors, two rows of six, 1 to 12 from the left
  for(i=1;i<=12;i++){var dw=56,dh=108,r=i>6?1:0,x=x0+20+((i-1)%6)*65,y=118+r*(dh+18),open=i<=n;
    c.beginPath();c.moveTo(x,y+dh);c.lineTo(x,y+30);c.quadraticCurveTo(x,y+12,x+dw/2,y);c.quadraticCurveTo(x+dw,y+12,x+dw,y+30);c.lineTo(x+dw,y+dh);c.closePath();
    if(open){g=c.createLinearGradient(0,y,0,y+dh);g.addColorStop(0,'#ffcf6b');g.addColorStop(1,'#c9711e');c.fillStyle=g}else c.fillStyle='#5a3315';c.fill();c.lineWidth=i===n?5:3;c.strokeStyle=i===n?'#fff0b8':'#4a2b0c';c.stroke();
    if(open){var dk=i===n&&m.door!==undefined?m.door:1;c.save();c.clip();c.translate(0,(1-dk)*64);dot(c,x+dw/2,y+40,8.5,'#a8683a');shape(c,'M'+(x+dw/2-9)+' '+(y+36)+' q9 -17 18 0 q-9 -5 -18 0Z','#fbf3df');shape(c,'M'+(x+dw/2-15)+' '+(y+78)+' C'+(x+dw/2-13)+' '+(y+48)+' '+(x+dw/2+13)+' '+(y+48)+' '+(x+dw/2+15)+' '+(y+78)+'Z',['#9c2b22','#1d5f86','#2f7f5a'][i%3]);c.translate(0,(dk-1)*64);if(dk<1){c.fillStyle='#5a3315';c.fillRect(x,y,dw/2*(1-dk),dh);c.fillRect(x+dw-dw/2*(1-dk),y,dw/2*(1-dk),dh)}c.restore()}
    else{c.lineWidth=2;c.strokeStyle='#2f1907';c.beginPath();c.moveTo(x+dw/2,y+2);c.lineTo(x+dw/2,y+dh-28);c.stroke();dot(c,x+dw/2-7,y+54,2.6,'#e3b752');dot(c,x+dw/2+7,y+54,2.6,'#e3b752')}
    c.fillStyle=open?'#fbf3df':'#d9b578';c.fillRect(x+2,y+dh-28,dw-4,26);tx(c,String(i),x+dw/2,y+dh-14,23,'#4a2b0c')}
  // two falcons and their vases
  [-1,1].forEach(function(s,q){c.save();c.translate(cx+s*142,466);c.scale(s*.72,.72);c.rotate(-.3*(m.tilt||0));if(m.tilt)c.scale(1+.16*m.tilt,1);
    shape(c,'M-40 -8 C-70 -46 -52 -86 -26 -96 C-24 -116 2 -118 6 -100 C34 -92 64 -58 50 -14 C30 -40 20 -44 16 -40 L10 2 L-14 2 L-18 -40 C-26 -42 -34 -30 -40 -8Z',met(c,-60,60),'#5d3e0c');
    shape(c,'M-24 -102 L-36 -94 L-25 -91Z','#3a2206');dot(c,-15,-104,3,'#2a1206');c.restore();
    shape(c,'M'+(cx+s*92-22)+' 492 h44 c0 24 -8 24 -10 36 h-24 c-2 -12 -10 -12 -10 -36Z',met(c,cx+s*92-22,cx+s*92+22),'#5d3e0c',2.5);
    var yy=m.balls===undefined?442+(s>0?0:18):m.balls&&m.balls[q];if(yy!==null&&yy!==undefined)ball(c,cx+s*(m.balls?97:106),yy,7);
    var rg=m.rings?m.rings[q]:0;if(rg>0&&rg<1){c.lineWidth=3;c.strokeStyle='rgba(255,240,180,'+(1-rg)+')';c.beginPath();c.ellipse(cx+s*92,490,18+34*rg,6+14*rg,0,Math.PI,2*Math.PI);c.stroke()}});
  // gate
  c.beginPath();c.moveTo(cx-44,GH-5);c.lineTo(cx-44,440);c.quadraticCurveTo(cx-44,404,cx,384);c.quadraticCurveTo(cx+44,404,cx+44,440);c.lineTo(cx+44,GH-5);c.closePath();c.fillStyle='#5a3315';c.fill();c.lineWidth=4;c.strokeStyle='#b8862f';c.stroke();
  c.save();c.translate(cx,466);c.lineWidth=3;c.strokeStyle='#e3b752';c.strokeRect(-17,-17,34,34);c.rotate(Math.PI/4);c.strokeRect(-17,-17,34,34);c.restore();
}
// Astrolabe: hours round the rim, the ruler points to the time. (24 h as on the originals' rim would be hard to read: 12 here.)
function astrolabe(c,W,GH,t){
  var cx=W/2,cy=314,R=204,i,a,g;
  g=c.createRadialGradient(cx-70,cy-90,20,cx,cy,R*1.1);g.addColorStop(0,'#fff0b0');g.addColorStop(.5,'#d9ac4c');g.addColorStop(1,'#8a611c');
  // ring and throne
  c.lineWidth=9;c.strokeStyle='#d3a548';c.beginPath();c.arc(cx,26,18,0,7);c.stroke();
  shape(c,'M'+(cx-74)+' 130 C'+(cx-70)+' 92 '+(cx-36)+' 96 '+(cx-30)+' 74 C'+(cx-24)+' 56 '+(cx-12)+' 56 '+cx+' 40 C'+(cx+12)+' 56 '+(cx+24)+' 56 '+(cx+30)+' 74 C'+(cx+36)+' 96 '+(cx+70)+' 92 '+(cx+74)+' 130Z',g,'#5d3e0c');
  c.lineWidth=3;c.strokeStyle='#7a5314';c.beginPath();c.moveTo(cx-34,108);c.bezierCurveTo(cx-10,112,cx-16,78,cx,66);c.bezierCurveTo(cx+16,78,cx+10,112,cx+34,108);c.stroke();
  dot(c,cx,cy,R,g);c.lineWidth=3;c.strokeStyle='#5d3e0c';c.stroke();
  for(i=0;i<72;i++){a=i*Math.PI/36;c.lineWidth=i%6?1.3:3;c.beginPath();c.moveTo(cx+Math.sin(a)*(R-4),cy-Math.cos(a)*(R-4));c.lineTo(cx+Math.sin(a)*(R-(i%6?10:13)),cy-Math.cos(a)*(R-(i%6?10:13)));c.stroke()}
  for(i=1;i<=12;i++){a=i*Math.PI/6;tx(c,String(i),cx+Math.sin(a)*(R-29),cy-Math.cos(a)*(R-29)+1,28,'#3a2206')}
  // plate with the sky lines
  var r=R-50;dot(c,cx,cy,r,'#f3dc9c');c.lineWidth=3;c.strokeStyle='#5d3e0c';c.stroke();
  c.save();c.beginPath();c.arc(cx,cy,r-2,0,7);c.clip();c.lineWidth=1.3;c.strokeStyle='rgba(107,66,23,.5)';
  for(i=0;i<8;i++){c.beginPath();c.arc(cx,cy-34-i*3+i*-1,150-i*19,0,7);c.stroke()}
  c.beginPath();c.moveTo(cx-r,cy);c.lineTo(cx+r,cy);c.moveTo(cx,cy-r);c.lineTo(cx,cy+r);c.stroke();c.restore();
  // star net, turned with the time
  c.save();c.translate(cx,cy);c.rotate((t/24)*2*Math.PI);c.lineWidth=9;c.strokeStyle='#8a5a14';c.beginPath();c.arc(0,0,r-7,0,7);c.stroke();c.lineWidth=12;c.beginPath();c.arc(0,-46,92,0,7);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(-r+6,0);c.lineTo(r-6,0);c.stroke();
  c.lineWidth=2;c.strokeStyle='#ffe9a0';c.beginPath();c.arc(0,-46,92,0,7);c.stroke();
  [[120,62,.6],[74,104,1],[-58,110,2.6],[-118,66,2.2],[40,60,1.3],[-44,58,2],[122,-50,-.4],[-124,-44,3.5]].forEach(function(q){c.save();c.translate(q[0],q[1]);c.rotate(q[2]);shape(c,'M-16 -9 C-4 -9 6 -6 20 0 C6 6 -4 9 -16 9 C-9 3 -9 -3 -16 -9Z','#8a5a14','#4a2b0c',1.5);c.restore()});c.restore();
  // ruler
  a=(t%12)*Math.PI/6;c.save();c.translate(cx,cy);c.rotate(a);shape(c,'M-8 '+(r-14)+' L-8 -110 L0 '+(-R+46)+' L8 -110 L8 '+(r-14)+' Z','#7d2018','#3d0c08',2);c.restore();
  dot(c,cx,cy,15,met(c,cx-15,cx+15));c.lineWidth=2.5;c.strokeStyle='#5d3e0c';c.stroke();dot(c,cx,cy,5,'#5d3e0c');
}
