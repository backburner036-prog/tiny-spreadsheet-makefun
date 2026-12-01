import{mkdirSync as m,readdirSync as r,readFileSync as f,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fl=Math.floor;
function parse(src){
const ts=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const s=t[3].replaceAll('$','').split(':').map(at),p=s[0],q=s[1]||p,z={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])};return s[1]?['g',z]:['r',z]}
if(t[4]){const w=t[4].toUpperCase(),a=[];
if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w];
for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()};const days=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};const civil=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1]};
const EP=-25569;function wb(t){
const C=new Map(),od=[];for(const ln of t.split('\n')){if(!ln)continue;const[r,s]=ln.split('\t'),[c,w]=at(r),x={c,r:w};
if(s[0]==='='){x.a=parse(s.slice(1));x.f=1;od.push([r,c,w])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(w*32+c,x)}const E=v=>v&&v.e,F=c=>({e:c}),Q=x=>isFinite(x)?x:F('#NUM!');
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(E(v))return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:F('#VALUE!')};const S=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));const L=v=>{if(typeof v=='boolean')return v;if(E(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:F('#VALUE!')};const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;const D=(a,b)=>{if(a===null)a=[0,'',false][K(b)];if(b===null)b=[0,'',false][K(a)];
const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return(p>q)-(p<q)}
return(a>b)-(a<b)};const q=n=>n[0]==='g'||n[0]==='r'?n[1]:null;const fm=[...C.values()].filter(x=>x.f),dp=new Map();for(const f of fm){const s=new Set();const w=n=>{const k=n[0];
if(k==='r'||k==='g'){const z=q(n);for(const h of fm)if(h.c>=z.c1&&h.c<=z.c2&&h.r>=z.r1&&h.r<=z.r2)s.add(h)}
else if(k==='b'){w(n[2]);w(n[3])}else if(k==='n')w(n[2]);else if(k==='p')w(n[1]);else if(k==='f')for(const a of n[2])w(a)};
w(f.a);dp.set(f,[...s])}const Z=new Set();for(const f of fm){const sn=new Set(),st=[...dp.get(f)];
while(st.length){const x=st.pop();if(x===f){Z.add(f);break}if(!sn.has(x)){sn.add(x);st.push(...dp.get(x))}}}
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Z.has(x))return F('#CIRC!');if(x.v===undefined)x.v=V(x.a)??0;return x.v};const A=r=>{const o=[];for(let y=r.r1;y<=r.r2;y++)for(let c=r.c1;c<=r.c2;c++)o.push(G(c,y));return o};
const U=a=>{const o=[];for(const n of a){const r=q(n);if(r){for(const v of A(r)){if(E(v))return v;if(v===+v)o.push(v)}}else{const v=N(V(n));if(E(v))return v;o.push(v)}}return o};const k=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x===null||v===null||E(x)||E(v)||K(x)!==K(v))continue;const o=D(x,v);if(!t){if(!o)return i}else if(t>0?o<=0:o>=0)f=i;else break}return f};const W=v=>E(v)?v:Math.trunc(v);const ck=(a,l,h)=>a.length<l||a.length>h?F('#VALUE!'):0;const ex=(a,h)=>{const x=U(a);if(E(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};const Fn={SUM:a=>{const x=U(a);if(E(x))return x;let s=0;for(const y of x)s+=y;return Q(s)},AVERAGE:a=>{const x=U(a);if(E(x))return x;if(!x.length)return F('#DIV/0!');let s=0;for(const y of x)s+=y;return Q(s/x.length)},MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let n=0;for(const x of a){const r=q(x);
if(r){for(const v of A(r))if(v===+v)n++}else{const v=V(x);if(v===+v)n++;else if(typeof v=='boolean'||(typeof v=='string'&&!E(N(v))))n++}}return n},
IF:a=>{const e=ck(a,2,3);if(e)return e;const c=L(V(a[0]));if(E(c))return c;return c?V(a[1]):a.length===3?V(a[2]):false},VLOOKUP:a=>{const e=ck(a,3,4);if(e)return e;const v=V(a[0]);if(E(v))return v;if(v===null)return F('#N/A');
const r=q(a[1]);if(!r)return F('#VALUE!');const c=W(N(V(a[2])));if(E(c))return c;const p=a.length===4?L(V(a[3])):true;if(E(p))return p;
if(c<1)return F('#VALUE!');if(c>r.c2-r.c1+1)return F('#REF!');const j=k(v,A({c1:r.c1,r1:r.r1,c2:r.c1,r2:r.r2}),p?1:0);return j<0?F('#N/A'):G(r.c1+c-1,r.r1+j)},
INDEX:a=>{const e=ck(a,2,3);if(e)return e;const r=q(a[0]);if(!r)return F('#VALUE!');
let w=W(N(V(a[1])));if(E(w))return w;let c=1;if(a.length===3){c=W(N(V(a[2])));if(E(c))return c}
else if(r.r1===r.r2&&r.c2>r.c1){c=w;w=1}if(w<1||c<1)return F('#VALUE!');if(w>r.r2-r.r1+1||c>r.c2-r.c1+1)return F('#REF!');
return G(r.c1+c-1,r.r1+w-1)},MATCH:a=>{const e=ck(a,2,3);if(e)return e;const v=V(a[0]);if(E(v))return v;if(v===null)return F('#N/A');
const r=q(a[1]);if(!r)return F('#VALUE!');let t=1;if(a.length===3){t=W(N(V(a[2])));if(E(t))return t;t=Math.sign(t)}
if(r.r1!==r.r2&&r.c1!==r.c2)return F('#N/A');const j=k(v,A(r),t);return j<0?F('#N/A'):j+1},CONCAT:a=>{let s='';for(const x of a){const r=q(x);for(const v of r?A(r):[V(x)]){const t=S(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{const e=ck(a,1,1);if(e)return e;const t=S(V(a[0]));return E(t)?t:t.length},DATE:a=>{const e=ck(a,3,3);if(e)return e;const p=[];for(const x of a){const y=W(N(V(x)));if(E(y))return y;p.push(y)}
const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return F('#NUM!');const t=y*12+m-1,yy=fl(t/12),s=days(yy,t-yy*12+1,1)+d-1-EP;return s<61||s>2958465?F('#NUM!'):s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};function sd(a,l){const e=ck(a,1,2);if(e)return e;const t=S(V(a[0]));if(E(t))return t;
const n=a.length===2?W(N(V(a[1]))):1;if(E(n))return n;if(n<0)return F('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,i){const e=ck(a,1,1);if(e)return e;let n=N(V(a[0]));if(E(n))return n;n=fl(n);return n<61||n>2958465?F('#NUM!'):civil(n+EP)[i]}
function V(n){const t=n[0];
if(t==='l')return n[1];if(t==='r')return G(n[1].c1,n[1].r1);if(t==='g'||t==='m')return F(t==='g'?'#VALUE!':'#NAME?');
if(t==='n'){const v=V(n[2]);if(n[1]==='+')return v;const x=N(v);return E(x)?x:-x}if(t==='p'){const x=N(V(n[1]));return E(x)?x:x/100}if(t==='f'){const f=Fn[n[1]];return f?f(n[2]):F('#NAME?')}return H(n[1],V(n[2]),V(n[3]))}
function H(o,a,b){
if(o==='&'){const s=S(a);if(E(s))return s;const t=S(b);return E(t)?t:s+t}if(!'+-*/^'.includes(o)){
if(E(a))return a;if(E(b))return b;const d=D(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;if(o==='/')return y===0?F('#DIV/0!'):Q(x/y);if(o==='^'){if(x===0&&y===0)return F('#NUM!');if(x===0&&y<0)return F('#DIV/0!');const p=Math.pow(x,y);return p!==p?F('#NUM!'):Q(p)}return Q(o==='+'?x+y:o==='-'?x-y:x*y)}
const fmt=v=>E(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v||0);return od.map(a=>a[0]+'\t'+fmt(G(a[1],a[2]))+'\n').join('')}
for(const id of r(I).sort()){m(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',wb(f(I+'/'+id+'/workbook.txt','utf8')))}
