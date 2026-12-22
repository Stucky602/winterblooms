"""Original performances for Winter of Blooms. Optional authoring tool.
Python 3 with NumPy, SciPy, FluidSynth 2, TimGM6mb and FFmpeg.
Run from the repository root. The game ships rendered tracks only.
"""
from pathlib import Path
from ctypes import CDLL, c_int as I, c_char_p as S, c_void_p as P, c_double as D, c_float as F
import os, random, math, subprocess, tempfile, base64, json
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR=32000
bank=os.environ.get('WINTER_SF2','/usr/share/sounds/sf2/TimGM6mb.sf2')
lib=CDLL('libfluidsynth.so.3')
def api(name,ret,*args):
    fn=getattr(lib,name)
    fn.argtypes=list(args)
    fn.restype=ret
    return fn
cfg=api('new_fluid_settings',P)()
for k,v in [('synth.sample-rate',SR),('synth.gain',.6)]:
    api('fluid_settings_setnum',I,P,S,D)(cfg,k.encode(),v)
for k in ['synth.chorus.active','synth.reverb.active']:
    api('fluid_settings_setint',I,P,S,I)(cfg,k.encode(),0)
synth=api('new_fluid_synth',P,P)(cfg)
assert api('fluid_synth_sfload',I,P,S,I)(synth,bank.encode(),1)>=0
program=api('fluid_synth_program_change',I,P,I,I)
on=api('fluid_synth_noteon',I,P,I,I,I)
off=api('fluid_synth_noteoff',I,P,I,I)
write=api('fluid_synth_write_float',I,P,I,P,I,I,P,I,I)
def instrument(prog,events,duration):
    api('fluid_synth_system_reset',I,P)(synth)
    program(synth,0,prog)
    pcm=np.zeros((int((duration+6)*SR),2),np.float32)
    queue=[]
    for t,m,v,l in events:
        queue.extend([(int(t*SR),1,int(m),int(v)),(int((t+l)*SR),0,int(m),0)])
    queue.append((len(pcm),-1,0,0))
    prev=0
    for pos,attack,m,v in sorted(queue):
        if pos>prev:
            assert write(synth,pos-prev,pcm.ctypes.data,prev*2,2,pcm.ctypes.data,prev*2+1,2)==0
        if attack==1:on(synth,0,m,v)
        elif attack==0:off(synth,0,m)
        prev=pos
    return pcm.mean(axis=1)
# Root, left hand fifth, and three tones of the inner voice, in C.
chords={
 'C':[36,48,55,64,67], 'C6':[36,43,57,64,67], 'C9':[36,48,55,62,64],
 'Ce':[40,48,55,60,64], 'Cg':[43,48,55,60,64], 'G':[43,50,55,59,62],
 'Gb':[35,43,55,59,62], 'G7':[43,50,53,59,62], 'G4':[43,50,55,60,65],
 'Am':[33,45,52,60,64], 'Am7':[33,45,55,60,64], 'Ag':[31,45,52,60,64],
 'F':[41,48,53,57,60], 'F9':[41,48,55,57,60], 'F6':[41,48,57,60,62],
 'Fm':[41,48,56,60,65], 'Dm':[38,45,53,57,62], 'Dm7':[38,48,53,57,60],
 'D7':[38,45,54,60,62], 'Dfs':[42,50,54,57,60], 'Em':[40,47,55,59,64],
 'E7':[40,47,56,59,62], 'A7':[33,45,55,61,64], 'Bb':[34,46,53,58,62],
 'Ab':[32,44,51,60,63], 'Dg':[43,50,53,57,60]
}
# An eighth note is one step. A dash holds the last pitch. Dots are rests.
notes='c d e f g a b C D E F G A B h i j k l m'.split()
pitch=dict(zip(notes,[60,62,64,65,67,69,71,72,74,76,77,79,81,83,68,70,73,75,66,80]))
# Four eight-bar phrases with a contrasting bridge and a quieter closing answer.
snow=[
 ('C9 Gb Am7 Em F9 Ce Dm7 G4','E--D-C|b-g-d-|e-a-C-|b---g-|a--g-f|e-g-C-|D--C-a|g---..'),
 ('C6 Gb Am7 Ag F Em Dm7 G7','E--D-C|D--b-g|C-E-G-|E---D-|C-a-g-|b-g-e-|f-a-C-|b---g-'),
 ('F9 Ce Dm7 G7 C9 Gb Am7 G','a--C-E|D-C-g-|f-a-D-|b---g-|e-g-D-|D-b-g-|C--b-a|g---..'),
 ('F Cg Bb A7 Dm7 Fm Cg G7','C--a-g|E---D-|D-f-i-|a---g-|f--e-d|c-f-h-|g-C-E-|D---..'),
 ('C9 Gb Am7 Em F9 Ce Dm7 G7','E--D-C|b-g-d-|e-a-C-|b---g-|a-C-F-|E-D-C-|a-C-D-|b---g-'),
 ('Am7 Em F9 Fm Ce Dg C6 C9','C-E-G-|b---g-|a-C-E-|D--C-h|g-e-c-|d---g-|c-----|......')]
waltz=[
 ('C6 Ce F9 G7 Em Am7 Dm7 G7','g-E-D-|C--g-e|a-C-F-|D---b-|g-b-E-|C--b-a|f-a-D-|g---..'),
 ('C9 G Am7 Ce F9 Cg D7 G7','g-E-G-|D--b-g|C-E-A-|G---E-|F-E-C-|g-C-E-|D--C-a|b---g-'),
 ('Em A7 Dm G7 Ce F Dfs G','b-D-G-|E---j-|D--a-f|g-b-D-|C-e-g-|a--C-F|E-D-C-|b---..'),
 ('F9 Em Dm7 C9 F6 Fm Cg G4','a-C-F-|E-D-b-|a--g-f|e---g-|a-D-F-|h---f-|g-C-E-|D---..'),
 ('C6 Ce F9 G7 Em Am7 Dm7 G7','g-E-D-|C--g-e|a-C-F-|D---b-|g-b-E-|C--b-a|f-a-D-|g---b-'),
 ('Am7 Em F9 Fm Ce G7 C6 C6','C-E-A-|G---E-|F--E-C|h-C-F-|E-D-C-|b--g-d|c-----|......')]
def perform(w):
    rng=random.Random(421 if w else 330)
    parts={k:[] for k in ['piano','bass','guitar','harp','bell','strings','pizz','carillon','clarinet','celesta','answer']}
    base=.317 if w else .352
    key=5 if w else 3
    t=.09
    shakes=[]
    for section,(line,motif) in enumerate(waltz if w else snow):
        for i,(name,bar) in enumerate(zip(line.split(),motif.split('|'))):
            assert len(bar)==6,bar
            pace=base*[1.01,.998,.984,1.012,.995,.985,1.014,1.07][i]*(1.06 if section==5 else 1)
            tones=chords[name]
            nth=section*8+i
            swell=[0,3,-2,2,4,-5][section]+int(3*math.sin(i*math.pi/7))
            def note(part,m,step,length,v,late=0):
                start=t+pace*step+late+rng.uniform(-.012,.012)
                parts[part].append((start,m+key,max(16,v+rng.randint(-3,3)+swell),pace*length))
            root,low,a,b,c=tones
            if nth==47:
                t+=pace*6
                continue
            note('bass',root,0,4.9 if not w else 2.95,53)
            if w:
                note('pizz',root+12,0,1.7,54)
                for step in (2,4):
                    for j,m in enumerate((a,b,c)):
                        note('guitar',m,step,1.45,45-(step-2)*2-j*2,j*.019)
                if i in [1,3,5] and section!=5:note('bass',low,4,1.2,39)
            else:
                roll=[low,a,b,c,b,a] if i%2==0 else [low,a,c,b,a,c]
                for k,m in enumerate(roll):
                    if (k==5 and i in (3,7)) or (section==5 and k>3):continue
                    note('guitar',m,k,3.5,[53,47,42,48,40,36][k],.012)
                note('piano',low,0,5.4,45)
            if section in (1,3,4) or i in (3,7):
                for j,m in enumerate((a,b,c)):
                    note('strings',m,0,5.9,39+j*2,.055+j*.024)
            if i in (3,7) and nth<43:
                for j,m in enumerate([a,b,c,a+12]):
                    note('harp',m,3.5+j*.53,2.2,44+j*3)
            if nth in (0,7,8,16,24,31,32,40,46):note('carillon',root+24,0,4.7,42,.012)
            for k,ch in enumerate(bar):
                if ch in '.-':continue
                length=1
                while k+length<6 and bar[k+length]=='-':length+=1
                n=pitch[ch]
                vol=61+(k==0)*5-(n>=76)*4-(k in (1,5))*8
                if section==2:
                    note('clarinet',n,k,length*.9,55)
                    if k in (0,3):note('piano',n-12,k,length*1.1,54)
                else:note('piano',n,k,length*1.06,vol,.015)
                if (k==0 and i in (0,2,4,6)) or (w and i%2==0 and k==2):
                    note('bell',n,k,2.35,42)
                if (k==0 and i%2==1) or (i in (0,4) and k>1):
                    note('celesta',n+12,k,length*1.2,49,.027)
                if k==0 and section in (1,4) and i%2==0:
                    note('clarinet',n-12,k,4,40,.07)
            if i in (1,3,5,7) and nth<46:
                for k,m in enumerate([c,b,a]):
                    note('answer',m+12,3+k,1.55,40+(2-k)*3)
            if section in (1,4) or w and section in (0,2) or nth in (2,3,6,7):
                for k in ([0,2,4] if w else [0,3]):
                    shakes.append((t+pace*k+.01,1 if k==0 else .62))
            t+=pace*6
    return parts,shakes,t+.28
def filt(x,freq):
    return signal.sosfilt(signal.butter(2,freq,fs=SR,output='sos'),x).astype('f')
def room(x,rng):
    # Predelay, early wood reflections, then a diffuse, dark room tail.
    t=np.arange(2*SR)/SR
    ir=rng.normal(size=len(t))*np.exp(-t*4.3)
    ir[t<.035]=0
    ir=filt(ir,5200)
    ir*=.23/np.linalg.norm(ir)
    for secs,v in ((.013,.09),(.027,.073),(.043,.06),(.067,.04)):
        ir[int(SR*(secs+rng.uniform(-.002,.002)))]+=v
    return signal.oaconvolve(x,ir,mode='full')[:len(x)]
def jingles(shakes,n,rng):
    out=np.zeros(n,'f')
    t=np.arange(int(SR*.26))/SR
    for start,vol in shakes:
        for j in range(6):
            k=int((start+rng.uniform(-.028,.018))*SR)
            f=rng.uniform(3500,7500)
            hit=np.sin(2*np.pi*f*t)+.62*np.sin(2*np.pi*f*1.417*t)+rng.normal(size=len(t))*.52
            out[k:k+len(t)]+=vol*.026*hit*np.exp(-t*rng.uniform(26,49))*np.minimum(1,t*1800)
    return out
def mix(w,dest):
    tracks,shakes,t=perform(w)
    rand=np.random.default_rng(120+w)
    N=round(t*SR)
    base=np.zeros((N,2),'f')
    extra=np.zeros_like(base)
    for part,prog,gain,pan,hz in [
      ('carillon',14,.13,.31,5200),('piano',0,.91,-.08,4100),('bass',32,.5,.03,1800),('guitar',24,.52,-.37,4300),
      ('harp',46,.34,.42,6500),('strings',48,.29,.18,3200),('pizz',45,.32,-.24,4600),
      ('clarinet',71,.54,.32,4700),('bell',10,.235,-.24,8500),
      ('celesta',8,.205,.24,7300),('answer',46,.30,-.28,6900)]:
        if not tracks[part]:continue
        x=filt(instrument(prog,tracks[part],t)[:N],hz)
        peak=np.quantile(abs(x),.99995)
        assert peak>1e-5,part
        x*=gain/peak
        if part=='bell':x*=.72
        target=extra if part in ('celesta','answer') else base
        target+=x[:,None]*np.sqrt([1-pan,1+pan])
    base+=jingles(shakes,N,rand)[:,None]
    fade=np.minimum(1,np.arange(N)[::-1]/(SR*1.6))
    for pair in (base,extra):
        dry=pair.mean(axis=1)
        for j in range(2):
            pair[:,j]=(pair[:,j]+room(dry,rand))*fade
    level=.83/np.max(np.abs(base+extra))
    print('Waltz' if w else 'Snowfall',round(t,2),'seconds',sum(map(len,tracks.values())),'notes',flush=True)
    for label,bus in [('main',base),('trim',extra)]:
        if label=='trim':bus=bus.mean(axis=1)
        wavfile.write(dest/(label+'.wav'),SR,np.int16(np.clip(bus*level,-1,1)*32767))
    wavfile.write(dest/'mix.wav',SR,np.int16((base+extra)*level*32767))
    return t
def encode(root):
    records=[]
    for w in (0,1):
        target=root/('waltz' if w else 'snowfall')
        target.mkdir(exist_ok=True,parents=True)
        dur=mix(w,target)
        data={'length':round(dur,5)}
        for name,rate in [('main',112),('trim',48)]:
            mp3=target/(name+'.mp3')
            subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(target/(name+'.wav')),'-b:a',str(rate)+'k','-map_metadata','-1',str(mp3)],check=True)
            data[name]=base64.b64encode(mp3.read_bytes()).decode()
        records.append(data)
    Path('recordings.js').write_text('// Two original scores and their synchronized harvest parts. See tools/winter_score.py.\nconst WinterRecordings='+json.dumps(records,separators=(',',':'))+'\n')
if __name__=='__main__':
    with tempfile.TemporaryDirectory() as tmp:
        encode(Path(os.environ.get('WINTER_MIX',tmp)))
