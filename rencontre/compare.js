/* Comparaison locale de deux voix (aucun envoi en ligne). Score indicatif. */
/* ================= COMPARAISON DE PRONONCIATION (démo) =================
   Compare la voix de l'élève à celle du prof : MFCC + alignement DTW.
   Résultat indicatif, la validation finale reste au prof. */
const VC={
  async decode(blob){
    const buf=await blob.arrayBuffer();
    const ac=new (window.AudioContext||window.webkitAudioContext)();
    const a=await ac.decodeAudioData(buf);ac.close&&ac.close();
    const sr=16000,len=Math.max(1,Math.ceil(a.duration*sr));
    const off=new OfflineAudioContext(1,len,sr);const src=off.createBufferSource();src.buffer=a;src.connect(off.destination);src.start();
    const r=await off.startRendering();return r.getChannelData(0).slice();
  },
  trim(x){
    const F=400,H=160,e=[];for(let i=0;i+F<=x.length;i+=H){let s=0;for(let j=0;j<F;j++)s+=x[i+j]*x[i+j];e.push(Math.sqrt(s/F));}
    if(!e.length)return x;const mx=Math.max(...e),th=mx*0.12;
    let a=e.findIndex(v=>v>th),b=e.length-1;while(b>0&&e[b]<=th)b--;
    if(a<0)return x;return x.slice(a*H,Math.min(x.length,b*H+F));
  },
  fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
    for(let len=2;len<=n;len<<=1){const ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang);
      for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let j=0;j<len/2;j++){const ur=re[i+j],ui=im[i+j],vr=re[i+j+len/2]*cr-im[i+j+len/2]*ci,vi=re[i+j+len/2]*ci+im[i+j+len/2]*cr;
        re[i+j]=ur+vr;im[i+j]=ui+vi;re[i+j+len/2]=ur-vr;im[i+j+len/2]=ui-vi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t;}}}},
  mel(){if(this._mel)return this._mel;const N=512,sr=16000,nf=26,m=f=>2595*Math.log10(1+f/700),im=v=>700*(10**(v/2595)-1);
    const lo=m(80),hi=m(7600),pts=[];for(let i=0;i<nf+2;i++)pts.push(Math.floor((N+1)*im(lo+(hi-lo)*i/(nf+1))/sr));
    const fb=[];for(let k=1;k<=nf;k++){const f=new Float32Array(N/2+1);for(let j=pts[k-1];j<pts[k];j++)f[j]=(j-pts[k-1])/(pts[k]-pts[k-1]);for(let j=pts[k];j<pts[k+1];j++)f[j]=(pts[k+1]-j)/(pts[k+1]-pts[k]);fb.push(f);}
    return this._mel=fb;},
  mfcc(x){
    const F=400,H=160,N=512,fb=this.mel(),out=[];
    const y=new Float32Array(x.length);y[0]=x[0];for(let i=1;i<x.length;i++)y[i]=x[i]-0.97*x[i-1];
    for(let i=0;i+F<=y.length;i+=H){const re=new Float32Array(N),im=new Float32Array(N);
      for(let j=0;j<F;j++)re[j]=y[i+j]*(0.54-0.46*Math.cos(2*Math.PI*j/(F-1)));
      this.fft(re,im);const p=new Float32Array(N/2+1);for(let j=0;j<=N/2;j++)p[j]=re[j]*re[j]+im[j]*im[j];
      const le=fb.map(f=>{let s=0;for(let j=0;j<f.length;j++)s+=f[j]*p[j];return Math.log(s+1e-8);});
      const c=[];for(let k=1;k<=12;k++){let s=0;for(let n=0;n<le.length;n++)s+=le[n]*Math.cos(Math.PI*k*(n+.5)/le.length);c.push(s);}
      out.push(c);}
    // normalisation moyenne/variance (soustraction de la moyenne : atténue les différences de micro et de voix)
    if(out.length){for(let k=0;k<12;k++){let m=0;out.forEach(c=>m+=c[k]);m/=out.length;out.forEach(c=>c[k]-=m);}}
    return out;
  },
  dtw(a,b){const n=a.length,m=b.length;if(!n||!m)return Infinity;
    const d=(p,q)=>{let s=0;for(let k=0;k<p.length;k++)s+=(p[k]-q[k])**2;return Math.sqrt(s);};
    let prev=new Float64Array(m+1).fill(Infinity),cur;prev[0]=0;
    for(let i=1;i<=n;i++){cur=new Float64Array(m+1).fill(Infinity);for(let j=1;j<=m;j++){cur[j]=d(a[i-1],b[j-1])+Math.min(prev[j],cur[j-1],prev[j-1]);}prev=cur;}
    return prev[m]/(n+m);},
  async compare(refBlob,tryBlob){
    const [r,t]=await Promise.all([this.decode(refBlob),this.decode(tryBlob)]);
    const rt=this.trim(r),tt=this.trim(t);
    if(tt.length<16000*0.12)return {score:0,silent:true};
    const dist=this.dtw(this.mfcc(rt),this.mfcc(tt));
    const score=Math.round(100/(1+Math.exp((dist-VC.MID)/VC.SLOPE)));
    return {score,dist};
  },
  MID:20, SLOPE:1.5, PASS:50
};
