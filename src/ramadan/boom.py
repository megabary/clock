# Two cannon shots made from noise and falling tones: nothing recorded, so no rights to clear.
import numpy as np, subprocess, wave
R=44100
def lp(x,f,n=2):
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(X/(1+(q/f)**(2*n)),len(x))
def boom(seed,dur,near):
    g=np.random.default_rng(seed); n=int(R*dur); t=np.arange(n)/R; w=g.standard_normal(n)
    u=lambda x:x/np.max(np.abs(x))
    f=38+95*np.exp(-t*9); body=np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*3.2)
    body=np.tanh(3*body)                       # overtones, so that small TV speakers carry it
    crack=u(lp(w,3500))*np.exp(-t*30); blast=u(lp(w,420))*np.exp(-t*5.5); roll=u(lp(g.standard_normal(n),170))*np.exp(-t*1.3)*(1-np.exp(-t*6))
    d=body*.9+crack*.7*near+blast*1.1+roll*.55
    out=d.copy()
    for s,a in((.31,.30),(.52,.2),(.83,.14),(1.27,.09)):   # answers from the houses round about
        k=int(s*R); e=lp(d,700); out[k:]+=a*e[:n-k]
    out=np.tanh(1.3*u(out)*1.4) if near==1 else u(lp(out,900))
    out*=np.minimum(1,t/.002)*np.minimum(1,(dur-t)/.6); return u(out)
def save(x,name,lev):
    a=(x*lev*32767).astype('<i2'); w=wave.open(name+'.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(a.tobytes()); w.close()
save(boom(7,4.5,1),'cannon-iftar',.92); save(boom(11,4.5,.25),'cannon-suhoor',.6)
