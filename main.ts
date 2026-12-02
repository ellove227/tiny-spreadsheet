import{mkdirSync as K,readdirSync as J,readFileSync as Q,writeFileSync as G}from'fs';
let E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
let[V,A,R,U,D,C,M]=['#VALUE!','#N/A','#REF!','#NUM!','#DIV/0!','#CIRC!','#NAME?'].map(c=>({e:c}));
let e=v=>v?.e,T=v=>{throw v},Y=x=>isFinite(x)?x:T(U),P=s=>[s.charCodeAt(0)-64,+s.slice(1)],ck=(a,l,h)=>a.length<l||a.length>h?T(V):0;
let X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let t,i,_,L=o=>o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:/[<>=]/.test(o||'')?1:0;
function ps(s){t=[];i=0;_=[];let m;for(X.lastIndex=0;X.lastIndex<s.length&&(m=X.exec(s));)t.push(m);
let o=v=>t[i]&&t[i][5]==v;
let q=()=>{let x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){let z=x[3].replaceAll('$','').split(':'),a=P(z[0]),b=z[1]?P(z[1]):a,n=['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];_.push(n);return z[1]?n:['r',a[0],a[1]];}if(x[4]){let w=x[4].toUpperCase();if(o('(')){i++;let a=[];for(;!o(')');a.push(ex(0)),o(',')&&i++);i++;return['f',w,a];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w];}let y=ex(0);i++;return y;};
let ex=p=>{let a;if(o('-')||o('+'))a=['u',t[i++][5],ex(6)];else a=q();for(;o('%');)i++,a=['u','%',a];for(;L(t[i]&&t[i][5])>p;){let y=t[i++][5];a=['b',y,a,ex(L(y))];}return a;};
return ex(0);}
function wb(s){let H=new Map(),Z=[];for(let l of s.split('\n'))if(l){let d=l.split('\t'),y=P(d[0]),x={c:y[0],r:y[1],f:d[0]};if(d[1][0]=='=')x.a=ps(d[1].slice(1)),x.q=_,Z.push(x);else x.v=d[1][0]=="'"?d[1].slice(1):d[1]=='TRUE'||d[1]=='FALSE'?d[1]=='TRUE':/^-?\d+(\.\d+)?$/.test(d[1])?+d[1]:d[1];H.set(y[1]*32+y[0],x);}
let d=f=>{let o=new Set();for(let t of f.q)for(let x of Z)if(x.c>=t[1]&&x.c<=t[3]&&x.r>=t[2]&&x.r<=t[4])o.add(x);return[...o]};
let cc=(a,b,s)=>d(b).some(w=>w==a||!s.includes(w)&&s.push(w)&&cc(a,w,s));
let cy=new Set(Z.filter(x=>cc(x,x,[x])));
let g=(c,r)=>{let x=H.get(r*32+c);if(x==null)return null;if(!x.a)return x.v;if(cy.has(x))return C;if(x.v==null)try{x.v=ev(x.a)??0}catch(z){x.v=z}return x.v};
let NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let N=v=>v===+v?v:v==null?0:e(v)?T(v):typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:T(V))(NR.exec(v));
let S=v=>v===v+''?v:v==null?'':e(v)?T(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
let B=v=>v===!!v?v:e(v)?T(v):v==null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:T(V))(v.toUpperCase());
let rk=v=>v===+v?0:typeof v=='string'?1:2,zb=y=>y===+y?0:typeof y=='string'?'':false;
function cp(a,b){a==null&&(a=b==null?0:zb(b));b==null&&(b=zb(a));let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;}
function lk(v,l,t){let f=-1;for(let j=0;j<l.length;j++){let x=l[j];if(x==null||e(x)||rk(x)!=rk(v))continue;let o=cp(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return j;f=j}else if(t)break}return f}
let rc=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
function cf(q){let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o;}
function nm(a){let o=[];for(let n of a){let q=rc(n);if(q)for(let v of cf(q)){if(e(v))throw v;if(typeof v=='number')o.push(v)}else o.push(N(ev(n)))}return o}
let W=a=>Math.trunc(N(ev(a)));
function ag(a,k){let x=nm(a),m=x[0],s=0;for(let y of x){s+=y;if(k==2?y<m:y>m)m=y}if(k<2)return k==0?Y(s):x.length?Y(s/x.length):T(D);return x.length?m:0}
function sd(a,l){ck(a,1,2);let t=S(ev(a[0])),n=a.length==2?W(a[1]):1;if(n<0)throw V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){ck(a,1,1);let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)throw U;let d=new Date(n*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
let F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let t of a){let q=rc(t);if(q){for(let v of cf(q))typeof v=='number'&&n++;continue}let v;try{v=ev(t)}catch(x){continue}typeof v=='number'?n++:typeof v=='boolean'||typeof v=='string'&&NR.test(v)?n++:0}return n},
IF:a=>{ck(a,2,3);return B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{ck(a,3,4);let v=ev(a[0]);if(e(v))throw v;if(v==null)throw A;let q=rc(a[1]);if(!q)throw V;let cl=W(a[2]),ap=a.length==4?B(ev(a[3])):true;if(cl<1)throw V;if(cl>q[3]-q[1]+1)throw R;let k=lk(v,cf(['R',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?T(A):g(q[1]+cl-1,q[2]+k)},
INDEX:a=>{ck(a,2,3);let q=rc(a[0]);if(!q)throw V;let rw=W(a[1]),cl=1;if(a.length==3)cl=W(a[2]);else if(q[2]==q[4]&&q[3]>q[1])cl=rw,rw=1;if(rw<1||cl<1)throw V;if(rw>q[4]-q[2]+1||cl>q[3]-q[1]+1)throw R;return g(q[1]+cl-1,q[2]+rw-1)},
MATCH:a=>{ck(a,2,3);let v=ev(a[0]);if(e(v))throw v;if(v==null)throw A;let q=rc(a[1]);if(!q)throw V;let t=a.length==3?Math.sign(W(a[2])):1;if(q[2]!=q[4]&&q[1]!=q[3])throw A;let k=lk(v,cf(q),t);return k<0?T(A):k+1},
CONCAT:a=>{let s='';for(let t of a){let q=rc(t);for(let v of q?cf(q):[ev(t)])s+=S(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{ck(a,1,1);return S(ev(a[0])).length},
DATE:a=>{ck(a,3,3);let y=W(a[0]),m=W(a[1]),d=W(a[2]);if(y<1900||y>9999)throw U;let s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s<61||s>2958465||s!=s?T(U):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){if(o=='&')return S(a)+S(b);let ci=['=','<>','<','>','<=','>='].indexOf(o);if(ci>=0){e(a)?T(a):e(b)?T(b):0;let p=cp(a,b);return[p==0,p!=0,p<0,p>0,p<=0,p>=0][ci]}let x=N(a),y=N(b);if(o=='/')return y==0?T(D):Y(x/y);if(o=='^'){if(x==0)return y==0?T(U):y<0?T(D):0;let p=Math.pow(x,y);return p!=p?T(U):Y(p)}return Y(o=='+'?x+y:o=='-'?x-y:x*y)}
function ev(n){let k=n[0];if(k=='l')return n[1];if(k=='r')return g(n[1],n[2]);if(k=='R')throw V;if(k=='w')throw M;if(k=='u'){if(n[1]=='+')return ev(n[2]);let x=N(ev(n[2]));return n[1]=='%'?x/100:x==0?0:-x}if(k=='f'){let f=F[n[1]];if(f)return f(n[2]);throw M}return bn(n[1],ev(n[2]),ev(n[3]))}
let fm=v=>v?.e||(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0));
return Z.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');}
for(let d of J(I)){let p=O+'/'+d;K(p,{recursive:true});G(p+'/values.txt',wb(Q(I+'/'+d+'/workbook.txt','utf8')))}
