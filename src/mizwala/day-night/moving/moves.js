// What moves when the hour strikes. s = seconds since the strike began, H = the hour it strikes. Times match sounds.py.
var ease=function(s,a,b){var k=Math.min(1,Math.max(0,(s-a)/(b-a)));return k*k*(3-2*k)},part=function(s,a,b){return(s-a)/(b-a)},pulse=function(s,a,b){var k=part(s,a,b);return k<=0||k>=1?0:Math.sin(Math.PI*k)};
var drop1=function(s,a,b,y0,y1){var k=Math.min(1,Math.max(0,part(s,a,b)));return y0+(y1-y0)*k*k};
var CLOCKS={
 elephant:{len:7,draw:function(c,W,G,H,s){
  var b=null,p;
  if(s>=1.6&&s<2.2){p=part(s,1.6,2.2);b=[334+85*p,98-26*Math.sin(Math.PI*Math.min(1,p*1.15))*.6+49*p*p]}
  else if(s>=2.2&&s<3.05)b=[419+14*ease(s,2.5,3),147+6*ease(s,2.5,3)];
  else if(s>=3.05&&s<3.5){p=part(s,3.05,3.5);b=[433-16*p,153+321*p*p]}
  var chirp=pulse(s,.1,.4)+pulse(s,.5,.8)+pulse(s,.92,1.47)*(.7+.3*Math.sin(s*60)),hit=s<4.65?part(s,4.05,4.5):part(s,4.65,5.1);
  elephant(c,W,G,LIVE?H:H-1+ease(s,0,1.4),null,null,{bird:chirp,turn:Math.PI*(ease(s,.4,.52)-ease(s,.82,.92)),ball:b,snake:ease(s,2.5,3)-ease(s,3.3,4),ring:part(s,3.5,4.1),
   arm:s<4.05?ease(s,3.6,3.9)*(1-part(Math.max(3.93,s),3.93,4.05)):s<4.65?ease(s,4.15,4.45)*(1-part(Math.max(4.53,s),4.53,4.65)):0,hit:hit,
   trunk:ease(s,4.7,5.3)-ease(s,6,6.7),ear:pulse(s,4.1,4.4)+pulse(s,4.7,5)+pulse(s,5.2,5.5)})}},
 castle:{len:5.5,draw:function(c,W,G,H,s){
  var y=function(a,b,e){return s<a||s>e?null:s<b?drop1(s,a,b,400,488):488-26*Math.abs(Math.sin((s-b)*19))*Math.exp(-(s-b)*7)};
  castle(c,W,G,H,null,null,{moon:LIVE?H%12:(H-1)%12+ease(s,0,1),door:ease(s,.22,1),tilt:ease(s,1.3,1.75)-ease(s,2.7,3.4),balls:[y(1.75,2.15,2.7),y(2.02,2.42,2.95)],rings:[part(s,2.15,2.8),part(s,2.42,3.05)]})}},
 baghdad:{len:0,gap:.42,at:.9,draw:function(c,W,G,H,s){
  var n=Math.floor(H)%12||12,A=this.at,g=this.gap,d=s<A?0:Math.min(n,Math.floor((s-A)/g)+1),f=null,k=(s-A)/g+1-d;
  if(s>1e5)d=n;
  if(d<n&&s>A-g){var q=part(s,A+(d-1)*g,A+d*g);if(q>.15)f=[d,drop1(q,.15,1,452,GH0-22)]}
  baghdad(c,W,G,H,null,null,{out:ease(s,.1,1.5),bob:s<1.5?Math.abs(Math.sin(s*9)):0,fallen:d,fall:f,ring:d?k:0})}},
 water:{len:5,draw:function(c,W,G,H,s,T){
  water(c,W,G,H-1+ease(s,0,3.4),null,null,{time:T,mark:H,glow:ease(s,.3,1)-ease(s,4,5),big:ease(s,0,.3)-ease(s,3.6,4.3)})}}};
var GH0=533;
var LIVE=false; // true in the app, where the time is already on the hour when it strikes; the preview comes from the hour before

