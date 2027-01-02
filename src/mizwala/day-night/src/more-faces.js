// Three more faces, same arguments as face.js; needs face.js and islamic-faces.js for the small helpers.
// Harun al-Rashid's clock: no picture of it survives. Known: brass, twelve windows, twelve horsemen, balls on a cymbal. The rest is imagined.
// A horseman stands in every window of an hour that has passed.
// m: out 0..1 (this hour's horseman comes out), bob 0..1, fallen = balls already down, fall [x index, y] of the one in the air, ring 0..1
function baghdad(c,W,GH,t,pr,note,m){
  m=m||{};var fallen=m.fallen===undefined?99:m.fallen,mo=m.out===undefined?1:m.out;
  var cx=W/2,cy=286,R=150,h=t%12,n=Math.floor(h)||12,i,g,K='#5d3e0c';c.lineJoin='round';c.lineCap='round';
  // body
  c.beginPath();c.moveTo(cx-206,GH-34);c.lineTo(cx-206,250);c.bezierCurveTo(cx-206,120,cx-90,92,cx,40);c.bezierCurveTo(cx+90,92,cx+206,120,cx+206,250);c.lineTo(cx+206,GH-34);c.closePath();
  g=c.createLinearGradient(cx-206,0,cx+206,GH);g.addColorStop(0,'#f6dc92');g.addColorStop(.45,'#cf9f40');g.addColorStop(1,'#8a611c');c.fillStyle=g;c.fill();c.lineWidth=4;c.strokeStyle=K;c.stroke();
  c.save();c.clip();c.lineWidth=2;c.strokeStyle='rgba(93,62,12,.4)';[-182,182].forEach(function(x){for(i=0;i<9;i++){c.save();c.translate(cx+x,246+i*30);c.rotate(Math.PI/4);c.strokeRect(-9,-9,18,18);c.restore()}});c.restore();
  // crescent on top
  c.fillStyle=met(c,cx-5,cx+5);c.fillRect(cx-3,24,6,20);c.beginPath();c.arc(cx,15,11,-Math.PI*.35,Math.PI*1.35);c.quadraticCurveTo(cx,20,cx+11*Math.cos(Math.PI*.35),15-11*Math.sin(Math.PI*.35));c.fillStyle='#ffe9a0';c.fill();
  // blue field
  dot(c,cx,cy,R+38,'#6b4a12');dot(c,cx,cy,R+33,'#174a63');
  for(i=0;i<60;i++){var a=nz(i)*6.28,q=Math.sqrt(nz(i+90))*(R+28);dot(c,cx+Math.cos(a)*q,cy+Math.sin(a)*q,1.3,'rgba(255,230,160,.5)')}
  // twelve windows in the places of the hours
  for(i=1;i<=12;i++){a=i*Math.PI/6;var x=cx+Math.sin(a)*R,y=cy-Math.cos(a)*R,open=i<=n,now=i===n;
    c.beginPath();c.moveTo(x-26,y+27);c.lineTo(x-26,y-8);c.quadraticCurveTo(x-25,y-22,x,y-33);c.quadraticCurveTo(x+25,y-22,x+26,y-8);c.lineTo(x+26,y+27);c.closePath();
    c.fillStyle=open?(now?'#ffe08a':'#e9b65a'):'#4a2b0c';c.fill();c.lineWidth=now?5:3;c.strokeStyle=now?'#fff6d0':'#d3a548';c.stroke();
    if(open){c.save();c.clip();rider(c,x+(now?(1-mo)*56:0),y+2,.62,['#8e2018','#1a5276','#256b4a'][i%3]);c.restore()}else{c.lineWidth=1.5;c.strokeStyle='#241203';c.beginPath();c.moveTo(x,y-30);c.lineTo(x,y+26);c.stroke()}}
  for(i=1;i<=12;i++){a=i*Math.PI/6;tx(c,String(i),cx+Math.sin(a)*(R-52),cy-Math.cos(a)*(R-52)+1,25,i===n?'#ffe08a':'#f6ead2')}
  // the horseman of this hour, large
  dot(c,cx,cy,68,met(c,cx-68,cx+68));c.lineWidth=3;c.strokeStyle=K;c.stroke();dot(c,cx,cy,60,'#fbf0d2');c.save();c.beginPath();c.arc(cx,cy,60,0,7);c.clip();if(mo<1)rider(c,cx-130*mo,cy+8-4*(m.bob||0),1.5,['#8e2018','#1a5276','#256b4a'][(n+2)%3]);rider(c,cx+130*(1-mo),cy+8-4*(m.bob||0),1.5,['#8e2018','#1a5276','#256b4a'][n%3]);c.restore();
  // cymbal and the ball falling on it
  c.beginPath();c.roundRect(cx-212,GH-38,424,32,8);c.fillStyle=met(c,cx-212,cx+212);c.fill();c.lineWidth=3;c.strokeStyle=K;c.stroke();
  for(i=0;i<12;i++){x=cx-176+i*32;if(i<Math.min(n,fallen))ball(c,x,GH-22,10);else{c.lineWidth=2;c.strokeStyle='rgba(60,34,6,.6)';dot(c,x,GH-22,9,null,'rgba(60,34,6,.6)')}}
  if(m.fall)ball(c,cx-176+m.fall[0]*32,m.fall[1],10);
  if(m.ring>0&&m.ring<1){c.lineWidth=3;c.strokeStyle='rgba(255,246,208,'+(1-m.ring)+')';c.beginPath();c.ellipse(cx-176+(fallen-1)*32,GH-40,12+40*m.ring,4+14*m.ring,0,Math.PI,2*Math.PI);c.stroke()}
}
function rider(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';c.lineCap='round';var H='#3a2206';
  // horse facing left
  shape(c,'M-16 -2 C-6 -5 8 -5 17 -3 C24 0 24 8 22 14 L24 34 L19 34 L16 19 C8 21 0 21 -8 19 L-9 34 L-14 34 L-15 17 C-19 12 -20 6 -19 0 L-26 -6 C-29 -4 -33 -2 -35 -4 C-36 -8 -32 -12 -28 -16 L-27 -21 L-24 -18 C-19 -16 -17 -8 -16 -2Z',H);
  shape(c,'M-10 18 L-20 26 L-17 34 L-22 33 L-25 24 L-15 14Z',H);
  c.lineWidth=4;c.strokeStyle=H;c.beginPath();c.moveTo(21,2);c.quadraticCurveTo(32,6,29,22);c.stroke();
  // man
  shape(c,'M-5 2 C-7 -12 -4 -20 3 -20 C10 -20 12 -10 11 3 L4 14 L-2 13 L1 3Z',col);c.lineWidth=3.5;c.strokeStyle=col;c.beginPath();c.moveTo(0,-14);c.lineTo(-14,-7);c.stroke();
  dot(c,3,-25,5,'#b87c4c');shape(c,'M-3 -26 C-3 -35 9 -35 9 -26 C5 -29 1 -29 -3 -26Z','#fffaf0',H,1);
  c.lineWidth=2;c.strokeStyle='#7a5314';c.beginPath();c.moveTo(-14,10);c.lineTo(-14,-34);c.stroke();shape(c,'M-14 -42 L-17 -33 L-11 -33Z','#7a5314');c.restore()}
// Merkhet: bronze bar with a plumb line. The sky turns behind it once a day (a star's own pace), and the star on the line tells the hour.
function merkhet(c,W,GH,t){
  var x0=74,w=W-148,cx=W/2,i,g,h=t%12;c.lineJoin='round';c.lineCap='round';
  c.save();c.beginPath();c.roundRect(x0,3,w,GH-6,26);c.clip();
  g=c.createLinearGradient(0,0,0,GH);g.addColorStop(0,'#081a38');g.addColorStop(.62,'#1f4a78');g.addColorStop(.8,'#6b6a86');c.fillStyle=g;c.fillRect(0,0,W,GH);
  for(i=0;i<150;i++)dot(c,x0+nz(i)*w,6+nz(i+300)*390,.7+nz(i+600)*1.3,'rgba(255,246,215,'+(.25+nz(i+900)*.5)+')');
  // hour stars on an arc that turns about a point below; the one over the plumb line is the hour
  var ox=cx,oy=470,R=330,st=Math.PI/13;
  c.lineWidth=1.5;c.strokeStyle='rgba(255,236,170,.28)';c.beginPath();c.arc(ox,oy,R,Math.PI,2*Math.PI);c.stroke();
  for(i=-5;i<=6;i++){var k=Math.floor(h)+i,a=(k-h)*st,x=ox+Math.sin(a)*R,y=oy-Math.cos(a)*R,now=i===0;if(Math.abs(x-cx)>w/2-8)continue;
    var r=now?21:12;c.fillStyle=now?'#ffe28a':'#f6ead2';c.save();c.translate(x,y);if(now){c.shadowColor='#ffd766';c.shadowBlur=22}c.beginPath();for(var j=0;j<10;j++){var q=j*Math.PI/5,z=j%2?r*.36:r;c.lineTo(Math.sin(q)*z,-Math.cos(q)*z)}c.closePath();c.fill();c.restore();
    tx(c,String(((k%12)+12)%12||12),x,y-(now?40:28),now?34:22,now?'#ffe28a':'rgba(246,234,210,.85)')}
  // desert and a temple gate
  c.beginPath();c.moveTo(0,432);c.bezierCurveTo(W*.3,414,W*.6,444,W,424);c.lineTo(W,GH);c.lineTo(0,GH);g=c.createLinearGradient(0,420,0,GH);g.addColorStop(0,'#8f6c3c');g.addColorStop(1,'#54391a');c.fillStyle=g;c.fill();
  [[-1,'#3b2c22'],[1,'#3b2c22']].forEach(function(s){c.beginPath();c.moveTo(cx+s[0]*58,432);c.lineTo(cx+s[0]*66,318);c.lineTo(cx+s[0]*142,318);c.lineTo(cx+s[0]*158,432);c.closePath();c.fillStyle=s[1];c.fill();c.fillRect(Math.min(cx+s[0]*62,cx+s[0]*147),310,85,9)});
  // the plumb line, from the bar's end down to its weight
  var by=150+26;
  c.strokeStyle='#fff3cf';c.lineWidth=2.5;c.beginPath();c.moveTo(cx,by+18);c.lineTo(cx,446);c.stroke();
  shape(c,'M'+(cx-11)+' 446 h22 l-4 26 q-7 9 -14 0Z',met(c,cx-11,cx+11),'#5d3e0c',2);
  // the bar: upright block at the line's end, long foot to the right
  shape(c,'M'+(cx-15)+' '+(by-0)+' h30 v22 h142 v20 h-172Z',met(c,cx-15,cx+157),'#4a2b0c',2.5);
  c.lineWidth=2;c.strokeStyle='#4a2b0c';for(i=0;i<9;i++){var u=cx+32+i*13,v=by+32;c.beginPath();if(i%3===0){c.arc(u,v,4,0,7)}else if(i%3===1){c.moveTo(u-4,v+4);c.lineTo(u,v-5);c.lineTo(u+4,v+4)}else{c.moveTo(u-4,v-3);c.lineTo(u+4,v-3);c.moveTo(u-4,v+3);c.lineTo(u+4,v+3)}c.stroke()}
  c.fillStyle='#2a1206';c.fillRect(cx-1.5,by,3,20);
  c.restore();c.beginPath();c.roundRect(x0,3,w,GH-6,26);c.lineWidth=7;c.strokeStyle='#58b9ec';c.stroke();
}
// Pendulum clock: a plain wooden case, black dial, short pendulum (swing: -1..1)
function pendulum(c,W,GH,t,pr,note,swing){
  var cx=W/2,i,a,g,K='#2f1907';swing=swing===undefined?.7:swing;c.lineJoin='round';c.lineCap='round';
  g=c.createLinearGradient(cx-180,0,cx+180,0);g.addColorStop(0,'#5a2a14');g.addColorStop(.3,'#a25a2e');g.addColorStop(.7,'#86451f');g.addColorStop(1,'#4a2110');
  shape(c,'M'+(cx-176)+' 88 L'+cx+' 14 L'+(cx+176)+' 88Z',g,K,4);shape(c,'M'+(cx-118)+' 78 L'+cx+' 30 L'+(cx+118)+' 78Z','#6b3517','#d3a548',2.5);dot(c,cx,60,10,met(c,cx-10,cx+10));
  c.beginPath();c.roundRect(cx-190,84,380,20,5);c.fillStyle=g;c.fill();c.lineWidth=3;c.strokeStyle=K;c.stroke();
  c.fillStyle=g;c.fillRect(cx-172,104,344,GH-138);c.strokeRect(cx-172,104,344,GH-138);
  c.beginPath();c.roundRect(cx-194,GH-36,388,30,6);c.fillStyle=g;c.fill();c.stroke();
  // pendulum behind a window
  c.beginPath();c.roundRect(cx-120,350,240,138,12);c.fillStyle='#1a0d05';c.fill();c.lineWidth=4;c.strokeStyle='#d3a548';c.stroke();
  c.save();c.beginPath();c.roundRect(cx-118,352,236,134,11);c.clip();c.translate(cx,250);c.rotate(-swing*.3);c.lineWidth=5;c.strokeStyle='#d3a548';c.beginPath();c.moveTo(0,0);c.lineTo(0,188);c.stroke();g=c.createRadialGradient(-8,180,3,0,190,27);g.addColorStop(0,'#fffbe0');g.addColorStop(.45,'#e3b752');g.addColorStop(1,'#7a5314');dot(c,0,190,26,g);c.lineWidth=2;c.strokeStyle='#5d3e0c';c.stroke();c.restore();
  // dial
  var cy=226,R=112;c.beginPath();c.roundRect(cx-132,cy-116,264,232,10);c.fillStyle='#17100c';c.fill();c.lineWidth=3;c.strokeStyle='#d3a548';c.stroke();
  dot(c,cx,cy,R,met(c,cx-R,cx+R));c.lineWidth=2;c.strokeStyle='#5d3e0c';c.stroke();dot(c,cx,cy,R-36,'#17100c');
  for(i=0;i<60;i++){a=i*Math.PI/30;c.lineWidth=i%5?1.2:3;c.strokeStyle='#3a2206';c.beginPath();c.moveTo(cx+Math.sin(a)*(R-3),cy-Math.cos(a)*(R-3));c.lineTo(cx+Math.sin(a)*(R-9),cy-Math.cos(a)*(R-9));c.stroke()}
  for(i=1;i<=12;i++){a=i*Math.PI/6;tx(c,String(i),cx+Math.sin(a)*(R-22),cy-Math.cos(a)*(R-22)+1,24,'#2a1206')}
  function hand(a,l,w){c.save();c.translate(cx,cy);c.rotate(a);shape(c,'M'+(-w)+' 12 L'+(-w*.6)+' '+(-l+18)+' L0 '+(-l)+' L'+(w*.6)+' '+(-l+18)+' L'+w+' 12Z','#fff0b8','#5d3e0c',1.5);c.restore()}
  hand((t%12)*Math.PI/6,62,6);hand((t%1)*2*Math.PI,98,4.5);dot(c,cx,cy,8,met(c,cx-8,cx+8));
}
