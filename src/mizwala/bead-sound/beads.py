# The hour bead coming down its brass wire: python3 beads.py <folder>. 4.0 s of travel (position = t^1.3, as in clock.js), it lands at 4.0 s; the hour strikes right then.
import sys, wave, subprocess, numpy as np
R=44100; rng=np.random.default_rng(5); out=sys.argv[1]; D=4.0
def tt(d): return np.arange(int(R*d))/R
def band(n,lo,hi):
    F=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/R)
    F*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4); s=np.fft.irfft(F,n); return s/np.abs(s).max()
def glass(f,d=.5,tau=.09): # two glass beads touch
    t=tt(d); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/(tau*q)) for r,a,q in [(1,1,1),(2.32,.5,.6),(4.1,.3,.35),(6.3,.15,.2)])*np.minimum(1,t/.0006)+.35*band(len(t),3000,11000)*np.exp(-t/.0025)
def wood(f,d=.25): # a small wooden knock
    t=tt(d); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/q) for r,a,q in [(1,1,.028),(1.83,.5,.016),(3.1,.3,.008)])+.4*band(len(t),600,5000)*np.exp(-t/.003)
def land(put,f=1750): put(D,glass(f),1); put(D+.085,glass(f*1.07),.4); put(D+.15,glass(f*.96),.18)
def make(kind):
    x=np.zeros(int(R*4.7))
    def put(t,s,v=1): k=int(R*t); m=min(len(s),len(x)-k); x[k:k+m]+=v*s[:m]
    t=tt(D); p=(t/D)**1.3
    if kind=='slide':   # glass on brass: a soft hiss that grows, then the touch
        h=band(len(t),1800,7500)*(.75+.25*np.sin(2*np.pi*17*t*(1+.25*p)))*(.25+.75*p)*np.minimum(1,t/.25); h=np.tanh(2.2*h)/np.tanh(2.2); put(0,h,.42)
        s=np.sin(2*np.pi*np.cumsum(2350-500*p)/R)*(.5+.5*np.sin(2*np.pi*5.3*t))*.05*np.minimum(1,t/.4); put(0,s); land(put)
    elif kind=='steps': # the wire has notches: ticks in the wood, closer and closer
        for i in range(1,17): put(D*(i/17)**(1/1.3),wood(820-14*i),.26+.02*i)
        put(D,wood(420,.3),1); put(D+.006,glass(1600),.45)
    else:               # drops of glass: it taps each place of the twelve it passes
        for i in range(1,10): put(D*(i/10)**(1/1.3),glass(2500-85*i,.35,.06),.16+.035*i)
        land(put,1500)
    x-=x.mean(); x*=.55/np.abs(x).max(); e=int(R*.1); x[-e:]*=np.linspace(1,0,e)
    w=out+'/bead-'+kind+'.wav'
    with wave.open(w,'wb') as o: o.setnchannels(1);o.setsampwidth(2);o.setframerate(R);o.writeframes((x*32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-b:a','96k',w[:-3]+'mp3'],check=True)
    print(kind,[round(float(np.abs(x[int(i*R):int((i+1)*R)]).max()),2) for i in range(4)],'landing',round(float(np.abs(x[int(3.99*R):]).max()),2))
for k in ['slide','steps','taps']: make(k)
