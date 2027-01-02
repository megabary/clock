# The sounds of the moving clocks: python3 sounds.py <out folder>. All synthesized, no recordings. Times match moves.js.
import sys, wave, subprocess, numpy as np
R=44100; rng=np.random.default_rng(7); out=sys.argv[1]
def tt(d): return np.arange(int(R*d))/R
def band(n,lo,hi):
    F=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/R)
    F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4); s=np.fft.irfft(F,n); return s/np.abs(s).max()
class T:
    def __init__(s,d): s.x=np.zeros(int(R*d))
    def put(s,t,a,v=1):
        k=int(R*t); m=min(len(a),len(s.x)-k); s.x[k:k+m]+=v*a[:m]
    def save(s,name,peak):
        x=s.x-s.x.mean(); k=int(R*.006); ir=np.zeros(int(R*.5)); ir[0]=1   # a little room
        for d,g in [(.019,.16),(.031,.13),(.047,.1),(.071,.07),(.113,.05)]: ir[int(R*d)]=g
        n=len(x)+len(ir); x=np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n)[:len(x)]
        x*=peak/np.abs(x).max(); e=int(R*.15); x[-e:]*=np.linspace(1,0,e)
        w=out+'/'+name+'.wav'
        with wave.open(w,'wb') as o: o.setnchannels(1);o.setsampwidth(2);o.setframerate(R);o.writeframes((x*32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-ac','1','-b:a','80k',out+'/'+name+'.mp3'],check=True)
        print(name,round(len(x)/R,1),'s, rms',round(float(20*np.log10(np.sqrt((x**2).mean()))),1))
# brass plate struck by a ball: many partials that do not fit together, plus the hit itself
def brass(f,d,tau,bright=1):
    t=tt(d); s=0
    for r,a,q in [(1,1,1),(1.006,.5,.9),(1.52,.55,.75),(2.13,.6*bright,.6),(2.77,.45*bright,.45),(3.46,.4*bright,.36),(4.31,.3*bright,.26),(5.6,.22*bright,.18),(7.2,.15*bright,.12)]:
        s=s+a*np.sin(2*np.pi*f*r*t+rng.uniform(0,6))*np.exp(-t/(tau*q))
    k=band(len(t),2500,11000)*np.exp(-t/.02)*.9+band(len(t),3000,9000)*np.exp(-t/(tau*.16))*.28*bright
    return (s/3+k)*np.minimum(1,t/.0012)
def bounce(tr,t,f,v,n=4):   # the ball jumps a few times after it lands
    g=.16
    for i in range(1,n): t+=g; g*=.62; tr.put(t,brass(f*1.9,.3,.09),v*.34*.6**i)
def knock(f,d=.12):
    t=tt(d); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/q) for r,a,q in [(1,1,.03),(1.83,.5,.018),(3.1,.3,.009)])+.5*band(len(t),500,5000)*np.exp(-t/.004)
def roll(d,v0,v1): t=tt(d); return band(len(t),500,2600)*(.6+.4*np.sin(2*np.pi*21*t))*np.linspace(v0,v1,len(t))*np.minimum(1,t/.05)
def whistle(f0,f1,d,v=1,trill=0):
    t=tt(d); u=t/d; f=f0+(f1-f0)*np.sin(np.pi*u)**1.2+trill*np.sin(2*np.pi*24*t); e=np.sin(np.pi*u)**.6
    p=2*np.pi*np.cumsum(f)/R; return v*e*(np.sin(p)+.1*np.sin(2*p)+.05*band(len(t),f0,f1+800))
a=T(7.5)   # elephant: the bird, the ball in the serpent's mouth, the vase, the driver twice
a.put(.1,whistle(2300,3000,.3)); a.put(.5,whistle(2300,3000,.3)); a.put(.92,whistle(2450,3250,.55,1,160))
a.put(1.6,roll(.25,.1,.16)); a.put(2.2,brass(1500,.5,.1),.35); a.put(3.5,brass(520,3.2,1.05),1); bounce(a,3.5,520,.9)
for t,v in [(4.05,1),(4.65,.85)]:
    a.put(t,knock(150,.3),.75*v); a.put(t,brass(690,2.4,.55,.8),.6*v)
a.save('elephant',.75)
a=T(6.5)   # castle: latch, door, two balls into the two vases
a.put(.15,knock(900),.3); t=tt(.75); a.put(.22,band(len(t),300,1500)*np.sin(np.pi*t/.75)*(.4+.6*(np.sin(2*np.pi*(26+14*t)*t)>.2)),.1); a.put(1.0,knock(210,.2),.5)
a.put(2.15,brass(560,3.6,1.1),1); bounce(a,2.15,560,.8); a.put(2.42,brass(640,3.4,1.05),.9); bounce(a,2.42,640,.75); a.save('castle',.75)
for i,f in enumerate([760,735,785]):   # one ball on the cymbal; the page plays one for every hour
    a=T(3); a.put(0,brass(f,2.9,.85,1.15),1); bounce(a,0,f,.6,3); a.save('ball%d'%i,.6)
def drop(f,big=1):
    t=tt(.34*big); p=2*np.pi*np.cumsum(f*(1+1.1*(1-np.exp(-t/(.05*big)))))/R; return np.sin(p)*np.exp(-t/(.045*big))*(1-np.exp(-t/.003))
for i,f in enumerate([640,560,720]):
    a=T(.9); a.put(0,band(1300,1500,6000)*np.exp(-np.arange(1300)/R/.006),.1); a.put(.02,drop(f)); a.put(.15,drop(f*1.2),.15); a.save('drip%d'%i,.5)
a=T(5)   # the hour of the water clock: heavier drops, then a short pour
for t,f in [(0,420),(.55,470),(1.1,400),(1.65,450)]: a.put(t,drop(f,1.7),1); a.put(t,band(2600,900,5000)*np.exp(-np.arange(2600)/R/.012),.2); a.put(t+.13,drop(f*1.6),.3)
for t in np.cumsum(rng.uniform(.018,.06,42)): a.put(2.15+t,drop(rng.uniform(450,1150),.8),rng.uniform(.2,.6)*np.sin(np.pi*min(1,t/1.7))**.5)
a.save('water',.7)
# ---------- the phone app ----------
a=T(.9+12*.42+3)   # Harun's clock: twelve balls; for n o'clock the player starts (12-n)*.42 s in, so that n are heard
for i in range(12): a.put(.9+i*.42,brass([760,735,785][i%3],2.9,.85,1.15),1); bounce(a,.9+i*.42,760,.45,3)
a.save('baghdad',.7)
a=T(5.5)   # candle: the falcon lets one ball go into the tray
a.put(.9,knock(700),.12); a.put(1.5,brass(640,3.6,1.1),1); bounce(a,1.5,640,1,5); a.put(2.25,roll(.5,.1,.03)); a.save('candle',.7)
def tick(f):
    t=tt(.12); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/q) for r,a,q in [(1,.8,.012),(1.83,.6,.008),(.24,.9,.022)])+.6*band(len(t),900,9000)*np.exp(-t/.0025)
def gong(f,d=3.2):   # a small house bell
    t=tt(d); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/q) for r,a,q in [(1,1,1.1),(1.003,.4,1),(2.74,.5,.45),(5.3,.22,.18),(8.6,.1,.07)])*np.minimum(1,t/.001)+.3*band(len(t),2000,7000)*np.exp(-t/.006)
a=T(8.2)   # pendulum: four ticks, three strokes of its bell, ticks going on under them
for i in range(15): a.put(.1+i*.5,tick([1500,1120][i%2]),.28)
for i in range(3): a.put(2.1+i*1.25,gong(880),1)
a.save('pendulum',.6)
