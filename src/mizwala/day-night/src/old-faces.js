// More historical faces, same arguments as face.js. Both show a 12-hour run: full at 12, down one mark an hour.
// Water clock after the Karnak vessel (JE 37525): calcite, flowerpot shape, rows of small holes inside. Drawn cut open.
// m: time in seconds (the drops fall), glow 0..1 on the mark of this hour, big 0..1 heavier drops
function water(c,W,GH,t,pr,note,m){
  m=m||{};var big=m.big||0;
  var cx=W/2,y0=34,y1=322,a=196,b=112,h=t%12,i,g,in0=y0+14,step=(y1-22-in0)/12;
  var half=function(y){return a+(b-a)*(y-y0)/(y1-y0)};
  function pot(d,top,bot){c.beginPath();c.moveTo(cx-half(top)+d,top);c.lineTo(cx+half(top)-d,top);c.lineTo(cx+half(bot)-d,bot);c.lineTo(cx-half(bot)+d,bot);c.closePath()}
  c.lineJoin='round';
  pot(0,y0,y1);g=c.createLinearGradient(cx-a,0,cx+a,0);g.addColorStop(0,'#cdb07a');g.addColorStop(.25,'#fbf1d8');g.addColorStop(.7,'#ecd9ae');g.addColorStop(1,'#b8975c');c.fillStyle=g;c.fill();c.lineWidth=4;c.strokeStyle='#8a5f2a';c.stroke();
  // inside
  c.save();pot(21,y0+2,y1-20);c.clip();g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#c9ab74');g.addColorStop(1,'#e6d0a0');c.fillStyle=g;c.fillRect(0,0,W,GH);
  var lv=in0+h*step;
  g=c.createLinearGradient(0,lv,0,y1);g.addColorStop(0,'rgba(92,189,242,.85)');g.addColorStop(1,'rgba(30,110,170,.92)');c.fillStyle=g;c.fillRect(0,lv,W,GH);
  for(i=0;i<12;i++){var y=in0+i*step,wet=y>=lv-1,col=wet?'#eaf8ff':'#5d3a12';
    [-1,1].forEach(function(s){for(var k=0;k<3;k++){c.fillStyle=col;c.globalAlpha=.8;c.beginPath();c.arc(cx+s*(38+k*21),y,3.2,0,7);c.fill()}});c.globalAlpha=1;
    [[0,lv,'#5d3a12'],[lv,GH,'#eaf8ff']].forEach(function(z){c.save();c.beginPath();c.rect(0,z[0],W,z[1]-z[0]);c.clip();tx(c,String(i||12),cx,y+1,22,z[2]);c.restore()})}
  if(m.glow){var mk=m.mark===undefined?Math.round(h)%12:m.mark%12;y=in0+mk*step;c.fillStyle='rgba(255,226,138,'+.55*m.glow+')';c.beginPath();c.roundRect(cx-96,y-12,192,24,12);c.fill();tx(c,String(mk||12),cx,y+1,22+6*m.glow,'#4a2b0c')}
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(0,lv-1.5,cx-20,3);c.fillRect(cx+20,lv-1.5,W,3);
  c.restore();
  // rim
  c.beginPath();c.roundRect(cx-a-9,y0-16,2*a+18,19,7);g=c.createLinearGradient(cx-a,0,cx+a,0);g.addColorStop(0,'#cdb07a');g.addColorStop(.3,'#fff6de');g.addColorStop(1,'#b8975c');c.fillStyle=g;c.fill();c.lineWidth=3;c.strokeStyle='#8a5f2a';c.stroke();
  // the jet
  g=c.createLinearGradient(0,y1,0,440);g.addColorStop(0,'#bfe8fb');g.addColorStop(1,'#58b9ec');c.fillStyle=g;c.beginPath();c.moveTo(cx-4,y1-20);c.lineTo(cx+4,y1-20);c.lineTo(cx+2.5,y1+50);c.lineTo(cx-2.5,y1+50);c.fill();
  (m.time===undefined?[68,92,112]:[0,1,2].map(function(i){var f=(m.time/1.15+i/3)%1;return 56+f*f*66})).forEach(function(d,i){c.beginPath();c.moveTo(cx,y1+d-11);c.quadraticCurveTo(cx+7,y1+d+2,cx,y1+d+6);c.quadraticCurveTo(cx-7,y1+d+2,cx,y1+d-11);c.fill()});
  // two stone feet carry the pot
  [-1,1].forEach(function(s){c.beginPath();c.moveTo(cx+s*(b+6),y1+2);c.lineTo(cx+s*62,y1+2);c.lineTo(cx+s*150,GH-6);c.lineTo(cx+s*196,GH-6);c.closePath();c.fillStyle=s<0?'#a9793a':'#8a5f2a';c.fill();c.lineWidth=3;c.strokeStyle='#5d3e0c';c.stroke()});
  // bowl below
  var by=444;c.beginPath();c.moveTo(cx-128,by);c.bezierCurveTo(cx-120,GH-2,cx-70,GH-6,cx,GH-6);c.bezierCurveTo(cx+70,GH-6,cx+120,GH-2,cx+128,by);c.closePath();g=c.createLinearGradient(cx-128,0,cx+128,0);g.addColorStop(0,'#cdb07a');g.addColorStop(.35,'#fbf1d8');g.addColorStop(1,'#b8975c');c.fillStyle=g;c.fill();c.lineWidth=3.5;c.strokeStyle='#8a5f2a';c.stroke();
  c.beginPath();c.ellipse(cx,by,128,13,0,0,7);c.fillStyle='#4aa9dd';c.fill();c.stroke();var rp=m.time===undefined?.25:(m.time/1.15*3)%1;[rp,(rp+.5)%1].forEach(function(f){c.beginPath();c.ellipse(cx,by,8+(70+40*big)*f,1.5+(8+3*big)*f,0,0,7);c.lineWidth=2+2*big;c.strokeStyle='rgba(223,244,255,'+(1-f)+')';c.stroke()});
  if(big)for(i=0;i<8;i++){var sf=(m.time*1.8+i/8)%1,sa=(i-3.5)*.3;c.beginPath();c.arc(cx+Math.sin(sa)*70*sf,by-Math.sin(Math.PI*sf)*38*big,3.5,0,7);c.fillStyle='rgba(191,232,251,'+(1-sf)+')';c.fill()}
}
// Candle clock after al-Jazari: the candle burns down, and each hour the falcon drops a bronze ball.
// m: flame -1..1, tilt 0..1 of the falcon, fall 0..1 of its ball, down = this hour's ball lies in the tray, ring 0..1; n = the hour for the balls
function candle(c,W,GH,t,pr,note,m,hr){
  m=m||{};var fl=m.flame||0;
  var cx=W/2,h=t%12,i,g,top=96,step=23,lv=top+h*step,base=398,w=36;
  function brass(x0,x1){var g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#7a5314');g.addColorStop(.35,'#ffe9a0');g.addColorStop(.6,'#d3a548');g.addColorStop(1,'#7a5314');return g}
  g=c.createRadialGradient(cx,lv-34,6,cx,lv-34,Math.min(200,lv+10));g.addColorStop(0,'rgba(255,190,80,.6)');g.addColorStop(.35,'rgba(255,150,40,.22)');g.addColorStop(1,'rgba(255,130,20,0)');c.fillStyle=g;c.fillRect(0,0,W,GH);
  // scale
  var sx=cx-112;c.beginPath();c.roundRect(sx-28,top-24,56,GH-76-top+24,12);c.fillStyle=brass(sx-28,sx+28);c.fill();c.lineWidth=2.5;c.strokeStyle='#5d3e0c';c.stroke();
  for(i=0;i<12;i++){var y=top+i*step;tx(c,String(i||12),sx-4,y+1,20,'#3a2206');c.fillStyle='#3a2206';c.fillRect(sx+15,y-1,11,2.5)}
  c.fillStyle='#ffd766';c.beginPath();c.moveTo(sx+31,lv);c.lineTo(sx+47,lv-8);c.lineTo(sx+47,lv+8);c.fill();c.fillRect(sx+46,lv-1.5,cx-w-sx-50,3);
  // candle
  g=c.createLinearGradient(cx-w,0,cx+w,0);g.addColorStop(0,'#d9b36a');g.addColorStop(.4,'#fff6da');g.addColorStop(1,'#c9994a');c.fillStyle=g;c.beginPath();c.moveTo(cx-w,base);c.lineTo(cx-w,lv+4);c.quadraticCurveTo(cx,lv-9,cx+w,lv+4);c.lineTo(cx+w,base);c.fill();
  c.beginPath();c.roundRect(cx+12,lv,13,Math.min(46,base-lv),6);c.fillStyle='#fff3cf';c.fill();
  c.strokeStyle='#3a2206';c.lineWidth=4;c.beginPath();c.moveTo(cx,lv);c.lineTo(cx,lv-14);c.stroke();
  c.save();c.translate(cx,lv-10);c.transform(1,0,-.09*fl,1+.05*fl,0,0);c.translate(-cx,-lv+10);c.beginPath();c.moveTo(cx,lv-78);c.bezierCurveTo(cx+10,lv-52,cx+21,lv-36,cx+15,lv-20);c.bezierCurveTo(cx+9,lv-6,cx-9,lv-6,cx-15,lv-20);c.bezierCurveTo(cx-21,lv-36,cx-8,lv-50,cx,lv-78);g=c.createLinearGradient(0,lv-78,0,lv-6);g.addColorStop(0,'#ff9a2e');g.addColorStop(.5,'#ffd766');g.addColorStop(1,'#fffbe6');c.fillStyle=g;c.fill();c.restore();
  // foot
  c.lineWidth=3;c.strokeStyle='#5d3e0c';
  [[62,base-8,24],[178,GH-76,16],[196,GH-26,20]].forEach(function(q){c.beginPath();c.roundRect(cx-q[0],q[1],2*q[0],q[2],6);c.fillStyle=brass(cx-q[0],cx+q[0]);c.fill();c.stroke()});
  c.beginPath();c.moveTo(cx-54,base+16);c.bezierCurveTo(cx-54,base+44,cx-120,GH-90,cx-168,GH-76);c.lineTo(cx+168,GH-76);c.bezierCurveTo(cx+120,GH-90,cx+54,base+44,cx+54,base+16);c.closePath();c.fillStyle=brass(cx-168,cx+168);c.fill();c.stroke();
  // balls already dropped
  c.fillStyle='#241203';c.fillRect(cx-182,GH-60,364,34);var n=hr||Math.floor(h)||12,lie=m.down===0?n-1:n;
  for(i=0;i<12;i++){var x=cx-165+i*30;c.beginPath();c.arc(x,GH-42,12,0,7);if(i<lie){g=c.createRadialGradient(x-4,GH-47,1,x,GH-42,13);g.addColorStop(0,'#fff6c8');g.addColorStop(.45,'#e3a745');g.addColorStop(1,'#7a4a10');c.fillStyle=g;c.fill()}else{c.strokeStyle='rgba(227,167,69,.35)';c.lineWidth=2;c.stroke()}}
  // falcon, facing left, on the shoulder of the foot
  c.save();c.translate(cx+118,GH-88);c.scale(1.12,1.12);c.rotate(-.24*(m.tilt||0));c.lineWidth=2.5;c.strokeStyle='#5d3e0c';c.fillStyle=brass(-34,44);
  c.beginPath();c.moveTo(-6,4);c.bezierCurveTo(-34,-22,-32,-62,-20,-86);c.lineTo(-27,-87);c.quadraticCurveTo(-33,-85,-35,-77);c.bezierCurveTo(-42,-88,-38,-97,-29,-100);c.bezierCurveTo(-25,-110,-16,-113,-8,-113);c.bezierCurveTo(8,-118,14,-98,14,-82);c.bezierCurveTo(36,-58,38,-20,50,26);c.lineTo(30,20);c.bezierCurveTo(22,10,10,6,-6,4);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(4,-74);c.bezierCurveTo(-10,-40,10,-12,40,14);c.moveTo(12,-58);c.bezierCurveTo(6,-36,18,-16,36,-2);c.stroke();
  c.fillStyle='#2a1206';c.beginPath();c.arc(-17,-99,3.6,0,7);c.fill();c.beginPath();c.moveTo(-18,-94);c.quadraticCurveTo(-18,-84,-12,-78);c.lineTo(-10,-90);c.fill();c.fillStyle='#5d3e0c';c.fillRect(-6,2,5,12);c.fillRect(6,4,5,10);c.restore();
  var bx=cx-165+(n-1)*30;
  if(m.fall){var q=m.fall,x0=cx+52,y0=GH-176;x=x0+(bx-x0)*q;y=y0+(GH-42-y0)*q*q-30*Math.sin(Math.PI*q);g=c.createRadialGradient(x-4,y-5,1,x,y,13);g.addColorStop(0,'#fff6c8');g.addColorStop(.45,'#e3a745');g.addColorStop(1,'#7a4a10');c.fillStyle=g;c.beginPath();c.arc(x,y,11,0,7);c.fill()}
  if(m.ring>0&&m.ring<1){c.lineWidth=3;c.strokeStyle='rgba(255,246,208,'+(1-m.ring)+')';c.beginPath();c.ellipse(bx,GH-52,12+40*m.ring,4+14*m.ring,0,Math.PI,2*Math.PI);c.stroke()}
}
