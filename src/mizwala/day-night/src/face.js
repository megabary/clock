// Day faces for the middle of the clock (drawing only). S = {W,GH}, t = hour of the day (0..24), pr = {dhuhr,asr}, note = [line, line] or null
var ST='"Ub"',RQF='Ruqaa';
function nz(i){return Math.abs(Math.sin(i*127.1+3.7)*43758.5453)%1}
function tx(c,s,x,y,z,col,f){c.font='bold '+z+'px '+(f||ST);c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(/[\u0600-\u06ff]/.test(s)?'\u202b'+s+'\u202c':s,x,y)}
function carve(c,s,x,y,z,f){tx(c,s,x,y+z*.05,z,'rgba(255,250,232,.9)',f);tx(c,s,x,y,z,'#6b4217',f)}
var ang=function(t){return(t-12)*Math.PI/12};
var tw=function(h){return String(h%12||12)};
// 1: marble slab shaped like a mihrab, brass pin
function marble(c,W,GH,t,pr,note){
  var cx=W/2,w=211,top=5,bot=GH-5,sp=235,cy=338,R=150,i;
  function arch(d){c.beginPath();c.moveTo(cx-w+d,bot-d);c.lineTo(cx-w+d,sp);c.bezierCurveTo(cx-w+d,sp-130,cx-95,top+62+d,cx,top+d*1.25);c.bezierCurveTo(cx+95,top+62+d,cx+w-d,sp-130,cx+w-d,sp);c.lineTo(cx+w-d,bot-d);c.closePath()}
  arch(0);var g=c.createLinearGradient(0,0,W,GH);g.addColorStop(0,'#f7eed9');g.addColorStop(.5,'#eadbbb');g.addColorStop(1,'#cfb88c');c.fillStyle=g;c.fill();
  c.save();c.clip();
  for(i=0;i<1500;i++){c.fillStyle=i%2?'rgba(120,85,40,.10)':'rgba(255,255,255,.28)';c.fillRect(nz(i)*W,nz(i+7777)*GH,2.4,2.4)}
  c.lineWidth=2;c.strokeStyle='rgba(140,104,58,.16)';[[60,190,230,120,360,250,560,90],[40,470,210,380,330,500,560,400]].forEach(function(q){c.beginPath();c.moveTo(q[0],q[1]);c.bezierCurveTo.apply(c,q.slice(2));c.stroke()});
  c.restore();
  arch(1);c.lineWidth=5;c.strokeStyle='#8a5f2a';c.stroke();
  arch(13);c.lineWidth=3.5;c.strokeStyle='#b8862f';c.stroke();
  // eight-pointed star
  c.save();c.translate(cx,88);c.strokeStyle='#8a5f2a';c.lineWidth=3;for(i=0;i<2;i++){c.rotate(Math.PI/4*i);c.strokeRect(-17,-17,34,34)}c.restore();
  // hour lines
  c.lineCap='round';
  for(i=6;i<=18;i++){var a=ang(i),s=Math.sin(a),k=-Math.cos(a);
    c.lineWidth=2.6;c.strokeStyle='rgba(107,66,23,.75)';c.beginPath();c.moveTo(cx+s*34,cy+k*34);c.lineTo(cx+s*R,cy+k*R);c.stroke();
    carve(c,tw(i),cx+s*(R+22),cy+k*(R+22),25)}
  // shadow
  var b=ang(t),L=R-4;c.save();c.translate(cx,cy);c.rotate(b);c.shadowColor='rgba(50,28,6,.55)';c.shadowBlur=9;c.fillStyle='rgba(50,28,6,.72)';c.beginPath();c.moveTo(-9,0);c.lineTo(-4,-L);c.quadraticCurveTo(0,-L-7,4,-L);c.lineTo(9,0);c.closePath();c.fill();c.restore();
  // pin
  g=c.createRadialGradient(cx-6,cy-6,2,cx,cy,22);g.addColorStop(0,'#fff0b8');g.addColorStop(.5,'#d3a548');g.addColorStop(1,'#7a5314');c.fillStyle=g;c.beginPath();c.arc(cx,cy,19,0,7);c.fill();c.strokeStyle='#5d3e0c';c.lineWidth=2;c.stroke();
  g=c.createLinearGradient(cx-7,0,cx+7,0);g.addColorStop(0,'#8a611c');g.addColorStop(.4,'#ffe9a0');g.addColorStop(1,'#8a611c');c.fillStyle=g;c.beginPath();c.moveTo(cx-6,cy);c.lineTo(cx-4,cy+50);c.lineTo(cx+4,cy+50);c.lineTo(cx+6,cy);c.fill();
  g=c.createRadialGradient(cx-3,cy+49,1,cx,cy+53,11);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,'#e3b752');g.addColorStop(1,'#7a5314');c.fillStyle=g;c.beginPath();c.arc(cx,cy+53,10,0,7);c.fill();
  if(note){carve(c,note[0],cx,cy+98,56,RQF);carve(c,note[1],cx,cy+152,42,RQF)}
}
// 2: an obelisk in the sand, looking south: the sun crosses the sky and the shadow comes round in front
function obelisk(c,W,GH,t,pr,note){
  var x0=74,w=W-148,cx=W/2,hz=218,by=318,i,f=Math.min(1,Math.max(0,(t-6)/12)),up=Math.sin(Math.PI*f),g;
  c.save();c.beginPath();c.roundRect(x0,3,w,GH-6,26);c.clip();
  var mix=function(a,b,k){return'rgb('+a.map(function(v,j){return Math.round(v+(b[j]-v)*k)})+')'},k=Math.min(1,up*1.7);
  g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,mix([86,110,160],[74,164,218],k));g.addColorStop(1,mix([250,178,104],[190,229,246],k));c.fillStyle=g;c.fillRect(0,0,W,hz+2);
  var sx=cx-(w/2-42)*Math.cos(Math.PI*f),sy=hz-14-up*150;
  g=c.createRadialGradient(sx,sy,8,sx,sy,80);g.addColorStop(0,'rgba(255,240,170,.95)');g.addColorStop(.3,'rgba(255,226,130,.45)');g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.fillRect(0,0,W,hz);
  c.fillStyle='#fff3c0';c.beginPath();c.arc(sx,sy,21,0,7);c.fill();
  g=c.createLinearGradient(0,hz-10,0,GH);g.addColorStop(0,'#f6cc70');g.addColorStop(.5,'#e3a745');g.addColorStop(1,'#cf8d31');c.fillStyle=g;
  c.beginPath();c.moveTo(0,hz+4);c.bezierCurveTo(W*.3,hz-16,W*.5,hz+12,W,hz-6);c.lineTo(W,GH);c.lineTo(0,GH);c.fill();
  for(i=0;i<2600;i++){var y=hz+8+Math.pow(nz(i+4444),.8)*(GH-hz);c.fillStyle=i%2?'rgba(138,85,20,.28)':'rgba(255,240,192,.4)';c.fillRect(nz(i)*W,y,2.5,2.5)}
  // seen from above, flattened; 6 in the morning to the right, noon in front
  var RX=178,RY=142,P=function(h,r){var a=ang(h);return[cx-Math.sin(a)*-1*-1*RX*r,by+Math.cos(a)*RY*r]};
  for(i=6;i<=18;i++){var p=P(i,1);
    c.fillStyle='rgba(60,32,6,.3)';c.beginPath();c.ellipse(p[0]+2,p[1]+5,21,14,0,0,7);c.fill();
    g=c.createLinearGradient(0,p[1]-15,0,p[1]+13);g.addColorStop(0,'#fbf3df');g.addColorStop(1,'#cdb68a');c.fillStyle=g;c.beginPath();c.ellipse(p[0],p[1],20,14,0,0,7);c.fill();c.strokeStyle='#8a5f2a';c.lineWidth=1.5;c.stroke();
    tx(c,tw(i),p[0],p[1]+1,21,'#4a2b0c')}
  var q=P(t,.84),dx=q[0]-cx,dy=q[1]-by,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
  c.save();c.shadowColor='rgba(60,30,4,.5)';c.shadowBlur=7;c.fillStyle='rgba(60,30,4,.62)';c.beginPath();c.moveTo(cx+nx*19,by+ny*12);c.lineTo(q[0]-dx/l*16+nx*9,q[1]-dy/l*16+ny*9);c.lineTo(q[0],q[1]);c.lineTo(q[0]-dx/l*16-nx*9,q[1]-dy/l*16-ny*9);c.lineTo(cx-nx*19,by-ny*12);c.fill();c.restore();
  // obelisk
  var tp=62,lit=sx<cx;
  function side(a,b,col){c.fillStyle=col;c.beginPath();c.moveTo(cx+a*22,by+6);c.lineTo(cx+a*14,tp+28);c.lineTo(cx,tp);c.lineTo(cx,by+12);c.fill()}
  c.fillStyle='#a9793a';c.fillRect(cx-31,by-2,62,17);c.fillStyle='#d9b578';c.fillRect(cx-31,by-2,62,5);
  side(-1,0,lit?'#f3ddb0':'#b98d50');side(1,0,lit?'#b98d50':'#f3ddb0');
  c.fillStyle='#e9bd55';c.beginPath();c.moveTo(cx-14,tp+28);c.lineTo(cx,tp);c.lineTo(cx+14,tp+28);c.lineTo(cx,tp+32);c.fill();
  c.fillStyle='rgba(122,83,20,.45)';c.beginPath();c.moveTo(lit?cx+14:cx-14,tp+28);c.lineTo(cx,tp);c.lineTo(cx,tp+32);c.fill();
  c.restore();
  c.beginPath();c.roundRect(x0,3,w,GH-6,26);c.lineWidth=7;c.strokeStyle='#58b9ec';c.stroke();
}
