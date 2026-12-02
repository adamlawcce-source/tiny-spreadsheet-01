import{readdirSync as RD,readFileSync as RF,writeFileSync as W,mkdirSync as MK}from'node:fs';import{join as J}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},Q={e:'#NUM!'},C={e:'#CIRC!'},
er=v=>v&&v.e,Z=v=>typeof v==='number',T=v=>typeof v==='string',B=v=>typeof v==='boolean',
mi=Math.min,ma=Math.max,BASE=Date.UTC(1899,11,30),DY=864e5,
TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
CL=s=>[s.charCodeAt(0)-64,+s.slice(1)],OPS=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function P(s,d){const t=[];let i=0,y;TK.lastIndex=0;while(TK.lastIndex<s.length&&(y=TK.exec(s)))t.push(y);
const o=v=>t[i]&&t[i][5]===v,
U=()=>o('-')||o('+')?['u',t[i++][5],U()]:G(),
X=l=>{if(l>4){let a=U();for(;o('%');i++)a=['p',a];return a}let a=X(l+1);while(t[i]&&OPS[l].includes(t[i][5]))a=['b',t[i++][5],a,X(l+1)];return a};
function G(){const y=t[i++];
if(y[1])return['l',+y[1]];
if(y[2])return['l',y[2].slice(1,-1).replaceAll('""','"')];
if(y[3]){const u=y[3].replaceAll('$','').split(':'),p=CL(u[0]),w=u[1]?CL(u[1]):p,e=u[1]?['q',mi(p[0],w[0]),mi(p[1],w[1]),ma(p[0],w[0]),ma(p[1],w[1])]:['r',p[0],p[1]];d.push(e);return e}
if(y[4]){const w=y[4].toUpperCase();if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n'];
 i++;const a=[];if(!o(')')){a.push(X(0));while(o(',')){i++;a.push(X(0))}}i++;return['f',w,a]}
const e=X(0);i++;return e}
return X(0)}
function SB(t){const m=[],fs=[];
for(const l of t.split('\n')){if(!l)continue;
const[rf,s]=l.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1);
if(s[0]==='='){const d=[];fs.push(m[r*32+c]={c,r,rf,a:P(s.slice(1),d),d,v:void 0})}
else m[r*32+c]={c,r,v:s[0]==="'" ? s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}}
const bd=new Set,ck=new Map,sk=[],
dp=x=>{const o=new Set;
 for(const n of x.d){if(n[0]==='r'){const y=m[n[2]*32+n[1]];if(y&&y.a)o.add(y)}
  else for(const y of fs)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.add(y)}
 return o},
go=v=>{ck.set(v,1);sk.push(v);
 for(const w of dp(v)){const c=ck.get(w);
  if(c===1){for(let k=sk.indexOf(w);k<sk.length;k++)bd.add(sk[k])}else if(!c)go(w)}
 sk.pop();ck.set(v,2)};
for(const x of fs)if(!ck.get(x))go(x);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>Z(v)?v:v===null?0:er(v)?v:B(v)?(v?1:0):(p=>p?(p[2]?+p[1]/100:+p[1]):V)(NT.exec(v)),
tx=v=>T(v)?v:v===null?'':er(v)?v:B(v)?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15))),
tb=v=>B(v)?v:er(v)?v:v===null?false:Z(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase()),
rk=v=>Z(v)?0:T(v)?1:2,
od=(a,b)=>{if(a===null||b===null){if(a===b)return 0;
 if(a===null)a=Z(b)?0:T(b)?'':false;else b=Z(a)?0:T(a)?'':false}
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
return a<b?-1:a>b?1:0},
rc=n=>n[0]==='q'?n:n[0]==='r'?['q',n[1],n[2],n[1],n[2]]:null,
cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o},
ns=a=>{const o=[];for(const x of a){const q=rc(x);
 if(q){for(const v of cs(q)){if(er(v))return v;if(Z(v))o.push(v)}}
 else{const v=tn(ev(x));if(er(v))return v;o.push(v)}}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
 if(x===null||er(x)||rk(x)!==rk(v))continue;
 const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},
tr=v=>er(v)?v:Math.trunc(v),
ac=(a,x,y)=>a.length<x||a.length>y,
fn=x=>isFinite(x)?x:Q,
cv=(c,r)=>{const x=m[r*32+c];if(!x)return null;if(!x.a)return x.v;
 if(bd.has(x))return C;if(x.v===void 0){const v=ev(x.a);x.v=v===null?0:v===void 0?V:v}return x.v};
const F={
SUM:a=>{const x=ns(a);return er(x)?x:fn(x.reduce((p,y)=>p+y,0))},
AVERAGE:a=>{const x=ns(a);return er(x)?x:x.length?fn(x.reduce((p,y)=>p+y,0)/x.length):D},
MIN:a=>{const x=ns(a);return er(x)?x:x.length?x.reduce((p,y)=>y<p?y:p):0},
MAX:a=>{const x=ns(a);return er(x)?x:x.length?x.reduce((p,y)=>y>p?y:p):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);
 if(q){for(const v of cs(q))if(Z(v))n++;continue}
 const v=ev(x);if(Z(v)||B(v)||(T(v)&&!er(tn(v))))n++}return n},
IF:a=>{if(ac(a,2,3))return V;const c=tb(ev(a[0]));return er(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ac(a,3,4))return V;const v=ev(a[0]);if(er(v))return v;if(v===null)return A;
 const q=rc(a[1]);if(!q)return V;const c=tr(tn(ev(a[2])));if(er(c))return c;
 const p=a.length===4?tb(ev(a[3])):true;if(er(p))return p;
 if(c<1)return V;if(c>q[3]-q[1]+1)return R;
 const k=lk(v,cs(['q',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ac(a,2,3))return V;const q=rc(a[0]);if(!q)return V;
 let r=tr(tn(ev(a[1])));if(er(r))return r;let c=1;
 if(a.length===3){c=tr(tn(ev(a[2])));if(er(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}
 if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;
 return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ac(a,2,3))return V;const v=ev(a[0]);if(er(v))return v;if(v===null)return A;
 const q=rc(a[1]);if(!q)return V;let t=1;
 if(a.length===3){t=tr(tn(ev(a[2])));if(er(t))return t;t=Math.sign(t)}
 if(q[2]!==q[4]&&q[1]!==q[3])return A;
 const k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);
 for(const v of q?cs(q):[ev(x)]){const t=tx(v);if(er(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(ac(a,1,1))return V;const t=tx(ev(a[0]));return er(t)?t:t.length},
DATE:a=>{if(ac(a,3,3))return V;const p=[];
 for(const x of a){const v=tr(tn(ev(x)));if(er(v))return v;p.push(v)}
 const y=p[0],o=p[1],d=p[2];if(y<1900||y>9999)return Q;
 const s=(Date.UTC(y,o-1,d)-BASE)/DY;
 return s<61||s>2958465?Q:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function side(a,l){if(ac(a,1,2))return V;const t=tx(ev(a[0]));if(er(t))return t;
const n=a.length===2?tr(tn(ev(a[1]))):1;if(er(n))return n;if(n<0)return V;
return l?t.slice(0,n):n?t.slice(-n):''}
function pt(a,k){if(ac(a,1,1))return V;let n=tn(ev(a[0]));if(er(n))return n;n=Math.floor(n);
if(n<61||n>2958465)return Q;const d=new Date(BASE+n*DY);
return k===0?d.getUTCFullYear():k===1?d.getUTCMonth()+1:d.getUTCDate()}
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return cv(n[1],n[2]);
if(k==='q')return V;
if(k==='n')return M;
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return er(x)?x:x===0?0:-x}
if(k==='p'){const x=tn(ev(n[1]));return er(x)?x:x/100}
if(k==='f')return Object.hasOwn(F,n[1])?F[n[1]](n[2]):M;
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){
if(o==='&'){const s=tx(a);if(er(s))return s;const t=tx(b);return er(t)?t:s+t}
if('=,<>,<,>,<=,>='.includes(o)){if(er(a))return a;if(er(b))return b;
 const x=od(a,b);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}
const x=tn(a);if(er(x))return x;const y=tn(b);if(er(y))return y;
if(o==='+')return fn(x+y);if(o==='-')return fn(x-y);if(o==='*')return fn(x*y);
if(o==='/')return y===0?D:fn(x/y);
if(x===0)return y===0?Q:y<0?D:0;
const p=x**y;return p!==p?Q:fn(p)}
const fm=v=>er(v)?v.e:B(v)?(v?'TRUE':'FALSE'):T(v)?JSON.stringify(v):v===null?'0':String(v===0?0:v);
return fs.map(x=>x.rf+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(const id of RD(I).sort()){const o=J(O,id);MK(o,{recursive:true});W(J(o,'values.txt'),SB(RF(J(I,id,'workbook.txt'),'utf8')))}
