import{mkdirSync as K,readdirSync as J,readFileSync as Q,writeFileSync as G}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[V,A,R,U,D,C,M]=['#VALUE!','#N/A','#REF!','#NUM!','#DIV/0!','#CIRC!','#NAME?'].map(c=>({e:c}));
const e=v=>v?.e;
const T=v=>{throw v;};
const ck=(a,l,h)=>{if(a.length<l||a.length>h)throw V;};
const Y=x=>isFinite(x)?x:T(U);
const P=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RQ=[];
function ps(src){
const ts=[];let m;RX.lastIndex=0;RQ=[];
while(RX.lastIndex<src.length&&(m=RX.exec(src)))ts.push(m);
let i=0;
const op=v=>ts[i]?.[5]===v;
const pr=()=>{
const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const z=t[3].replaceAll('$','').split(':'),p=P(z[0]),q=z[1]?P(z[1]):p,n=z[1]?['R',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]];RQ.push(z[1]?n:['R',p[0],p[1],p[0],p[1]]);return n;}
if(t[4]){
const w=t[4].toUpperCase();
if(op('(')){i++;const a=[];while(!op(')')){a.push(ex(0));if(op(','))i++;}i++;return['f',w,a];}
return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['w',w];
}
const x=ex(0);i++;return x;
};
const pc=()=>{let a=op('-')||op('+')?['u',ts[i++][5],pc()]:pr();while(op('%')){i++;a=['u','%',a];}return a;};
const lv={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a=pc();while(lv[ts[i]?.[5]]>p){const o=ts[i++][5];a=['b',o,a,ex(lv[o])];}return a;};
return ex(0);
}
function wb(text){
const H=new Map(),fs=[];
for(const ln of text.split('\n'))if(ln){
const[rf,s]=ln.split('\t'),[c,r]=P(rf),x={c,r,f:rf};
if(s[0]==='='){x.a=ps(s.slice(1));x.q=RQ;fs.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
H.set(r*32+c,x);
}
const dps=f=>{const o=new Set();for(const t of f.q)for(const g of fs)if(g.c>=t[1]&&g.c<=t[3]&&g.r>=t[2]&&g.r<=t[4])o.add(g);return[...o];};
const cc=(r,f,sn)=>dps(f).some(w=>w===r||!sn.includes(w)&&sn.push(w)&&cc(r,w,sn));
const cy=new Set(fs.filter(f=>cc(f,f,[f])));
const g=(c,r)=>{
const x=H.get(r*32+c);
if(x==null)return null;
if(!x.a)return x.v;
if(cy.has(x))return C;
if(x.v==null)try{x.v=ev(x.a)??0;}catch(z){x.v=z;}
return x.v;
};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v===+v?v:v==null?0:e(v)?T(v):typeof v==='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:T(V))(NR.exec(v));
const S=v=>v===v+''?v:v==null?'':e(v)?T(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
const B=v=>v===!!v?v:e(v)?T(v):v==null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:T(V))(v.toUpperCase());
const rk=v=>v===+v?0:typeof v==='string'?1:2;
const zb=y=>y===+y?0:typeof y==='string'?'':false;
function cp(a,b){
if(a===null)a=b===null?0:zb(b);
if(b===null)b=zb(a);
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0;
}
function lk(v,ls,t){
let f=-1;
for(let k=0;k<ls.length;k++){
const x=ls[k];
if(x===null||e(x)||rk(x)!==rk(v))continue;
const o=cp(x,v);
if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k;}
else if(t)break;
}
return f;
}
const rc=n=>n[0]==='R'?n:n[0]==='r'?['R',n[1],n[2],n[1],n[2]]:null;
function cf(q){
const o=[];
for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));
return o;
}
function nm(a){
const o=[];
for(const n of a){
const q=rc(n);
if(q!==null){for(const v of cf(q)){if(e(v))throw v;if(typeof v==='number')o.push(v);}}
else o.push(N(ev(n)));
}
return o;
}
const W=a=>Math.trunc(N(ev(a)));
function ag(a,k){
const x=nm(a);
if(k<2){const s=x.reduce((a,b)=>a+b,0);return k===0?Y(s):x.length?Y(s/x.length):T(D);}
let m=x.length?x[0]:0;
for(const y of x)if(k===2?y<m:y>m)m=y;
return m;
}
function sd(a,lf){
ck(a,1,2);
const t=S(ev(a[0]));
const n=a.length===2?W(a[1]):1;
if(n<0)throw V;
return lf?t.slice(0,n):n===0?'':t.slice(-n);
}
function pt(a,k){
ck(a,1,1);
let n=N(ev(a[0]));
n=Math.floor(n);
if(n<61||n>2958465)throw U;
const d=new Date(n*864e5-2209161600000);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
const F={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{
let n=0;
for(const t of a){
const q=rc(t);
if(q!==null){for(const v of cf(q))if(typeof v==='number')n++;continue;}
let v;try{v=ev(t);}catch(x){continue;}
if(typeof v==='number')n++;
else if(typeof v==='boolean'||(typeof v==='string'&&NR.test(v)))n++;
}
return n;
},
IF:a=>{
ck(a,2,3);
const c=B(ev(a[0]));
return c?ev(a[1]):a.length===3?ev(a[2]):false;
},
VLOOKUP:a=>{
ck(a,3,4);
const v=ev(a[0]);
if(e(v))throw v;
if(v==null)throw A;
const q=rc(a[1]);
if(!q)throw V;
const cl=W(a[2]);
const ap=a.length===4?B(ev(a[3])):true;
if(cl<1)throw V;
if(cl>q[3]-q[1]+1)throw R;
const k=lk(v,cf(['R',q[1],q[2],q[1],q[4]]),ap?1:0);
return k<0?T(A):g(q[1]+cl-1,q[2]+k);
},
INDEX:a=>{
ck(a,2,3);
const q=rc(a[0]);
if(!q)throw V;
let rw=W(a[1]);
let cl=1;
if(a.length===3)cl=W(a[2]);
else if(q[2]===q[4]&&q[3]>q[1]){cl=rw;rw=1;}
if(rw<1||cl<1)throw V;
if(rw>q[4]-q[2]+1||cl>q[3]-q[1]+1)throw R;
return g(q[1]+cl-1,q[2]+rw-1);
},
MATCH:a=>{
ck(a,2,3);
const v=ev(a[0]);
if(e(v))throw v;
if(v==null)throw A;
const q=rc(a[1]);
if(!q)throw V;
let t=1;
if(a.length===3)t=Math.sign(W(a[2]));
if(q[2]!==q[4]&&q[1]!==q[3])throw A;
const k=lk(v,cf(q),t);
return k<0?T(A):k+1;
},
CONCAT:a=>{
let s='';
for(const t of a){
const q=rc(t);
for(const v of q!==null?cf(q):[ev(t)])s+=S(v);
}
return s;
},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{ck(a,1,1);return S(ev(a[0])).length;},
DATE:a=>{
ck(a,3,3);
const y=W(a[0]),m=W(a[1]),d=W(a[2]);
if(y<1900||y>9999)throw U;
const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;
return s<61||s>2958465||s!==s?T(U):s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function bn(op,a,b){
if(op==='&')return S(a)+S(b);
const ci=['=','<>','<','>','<=','>='].indexOf(op);
if(ci>=0){
if(e(a))throw a;
if(e(b))throw b;
const o=cp(a,b);
return[o===0,o!==0,o<0,o>0,o<=0,o>=0][ci];
}
const x=N(a),y=N(b);
if(op==='/'){if(y===0)throw D;return Y(x/y);}
if(op==='^'){if(x===0){if(y===0)throw U;if(y<0)throw D;return 0;}const p=Math.pow(x,y);if(p!==p)throw U;return Y(p);}
return Y(op==='+'?x+y:op==='-'?x-y:x*y);
}
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='r')return g(n[1],n[2]);
if(k==='R')throw V;
if(k==='w')throw M;
if(k==='u'){if(n[1]==='+')return ev(n[2]);const x=N(ev(n[2]));return n[1]==='%'?x/100:x===0?0:-x;}
if(k==='f'){const f=F[n[1]];if(f)return f(n[2]);throw M;}
return bn(n[1],ev(n[2]),ev(n[3]));
}
const fm=v=>v?.e||(typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+(v||0));
return fs.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
for(const id of J(I).sort()){
const d=O+'/'+id;
K(d,{recursive:true});
G(d+'/values.txt',wb(Q(I+'/'+id+'/workbook.txt','utf8')));
}
