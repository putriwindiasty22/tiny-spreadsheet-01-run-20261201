import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,V0='#VALUE!',D0='#DIV/0!',R0='#REF!',M0='#NAME?',A0='#N/A',U0='#NUM!',C0='#CIRC!',H0=Date.UTC(1899,11,30),
N=v=>{if(typeof v!='string')return+v||0;const m=NR.exec(v);if(!m)throw V0;return+m[1]/(m[2]?100:1)},
T=v=>typeof v=='string'?v:v===null?'':v===true?'TRUE':v===false?'FALSE':''+ +v.toPrecision(15),
B=v=>{if(typeof v!='string')return N(v)!==0;const u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw V0},
R=v=>+v===v?0:typeof v=='string'?1:2,
d=(a,b)=>{const r=R(b);return a??(r?r===1?'':false:0)},
Z=(a,b)=>{a=d(a,b);b=d(b,a);const x=R(a),y=R(b);if(x-y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
F=x=>{if(!isFinite(x))throw U0;return x},W=v=>Math.trunc(v),
M=()=>{throw M0},
S2=f=>{try{return f()}catch{return null}},
G=/\s*(?:(\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/,
K=s=>{const o=[];let a=0;while(a<s.length){const m=G.exec(s.slice(a));if(!m)break;a+=m[0].length;o.push(m[1]??m[2])}return o},
U=s=>{s=s.replace(/\$/g,'');return[s.charCodeAt(0)-64,+s.slice(1)]},
bn=(o,a,b)=>{if(o==='&')return T(a)+T(b);
if('<=>'.includes(o[0])){const g=Z(a,b);return[g===0,g!==0,g<0,g>0,g<=0,g>=0][['=','<>','<','>','<=','>='].indexOf(o)]}
const x=N(a),y=N(b);
if(o==='/'){if(y===0)throw D0;return F(x/y)}
if(o==='^'&&x===0&&y<=0)throw y?D0:U0;
return F(o==='^'?x**y:o=='+'?x+y:o==='-'?x-y:x*y)},
V=S=>{
const a=new Map(),Y=[];
for(const s of S.split('\n')){if(!s)continue;const i=s.indexOf('\t'),x=s.slice(i+1),fm=x[0]==='=',rf=[],cl={f:s.slice(0,i),c:s.charCodeAt(0)-64,r:+s.slice(1,i),a:fm?A(x.slice(1),rf):null,s:rf,v:fm?undefined:x[0]==="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x};a.set(cl.r*32+cl.c,cl);if(fm)Y.push(cl)}
function A(s,rf){const t=K(s);let i=0;
const j=v=>t[i]===v?i++||1:0;
const bi=(n,o)=>()=>{let a=n();while(o.includes(t[i])){const q=t[i++],l=a,r=n();a=()=>bn(q,l(),r())}return a};
const p=()=>{const w=t[i++];if(!w)throw 0;
if(/^\d/.test(w))return()=>+w;
if(w[0]=='"')return()=>w.slice(1,-1).replaceAll('""','"');
if(/^\$?[A-Z]\$?[1-9]\d{0,2}$/.test(w)){let a=U(w),b=a;if(j(':'))b=U(t[i++]);const g=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];const f=b===a?()=>v(a[0],a[1]):()=>{throw V0};f.q=g;rf.push(f);return f}
if(/^[A-Za-z_]/.test(w)){const n=w.toUpperCase();if(j('(')){const a=[];while(t[i]!==')'){a.push(y());if(!j(','))break}if(!j(')'))throw 0;return()=>Q[n]?Q[n](a):M()}if(n=='TRUE'||n=='FALSE')return()=>n=='TRUE';return M}
if(w=='('){const q=y();if(!j(')'))throw 0;return q}
throw 0};
const u=()=>{if(j('-')||j('+')){const o=t[i-1],a=u();return o==='+'?a:()=>-N(a())||0}return p()};
const c=()=>{let a=u();while(j('%')){const l=a;a=()=>N(l())/100}return a};
let y=c;['^','*/','+-','&','<>=<='].forEach(o=>y=bi(y,o));
const r=y();if(t[i])throw 0;return r}
const IN=(w,g)=>w.c>=g[0]&&w.c<=g[2]&&w.r>=g[1]&&w.r<=g[3];
for(const f of Y)f.deps=new Set(f.s.flatMap(q=>Y.filter(w=>IN(w,q.q))));
for(const f of Y){const n=[f],k=[f];while(k.length&&!f.circ){const w=k.pop();for(const x of w.deps)if(x===f){f.circ=1;break}else if(!n.includes(x)){n.push(x);k.push(x)}}}
const v=(c,r)=>{const x=a.get(r*32+c);if(!x)return null;if(x.a===null)return x.v;if(x.circ)throw C0;if(x.e)throw x.v;if(x.v===undefined)try{x.v=x.a()??0}catch(er){x.e=x.v=er;throw er}return x.v};
const g2=(c,r)=>S2(()=>v(c,r));
const L=(q,f)=>{const s=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)s.push(f(c,r));return s};
const k=(w,l,t)=>{let f=-1,j=-1;for(const x of l){j++;if(x===null||R(x)!==R(w))continue;const g=Z(x,w);if(t===0){if(g===0)return j}else if(t===1?g<=0:g>=0)f=j;else break}return f};
const X=(f,l,h)=>s=>{if(s.length<l||s.length>h)throw V0;return f(s)};
const ag=(s,k)=>{const x=s.flatMap(x=>x.q?L(x.q,v).filter(w=>typeof w=='number'):[N(x())]);if(k>1)return x.length?Math[k===2?'min':'max'](...x):0;let n=0;for(const w of x)n+=w;if(k===1){if(!x.length)throw D0;return F(n/x.length)}return F(n)};
const wl=s=>{const w=s[0]();if(w==null)throw A0;const g=s[1].q;if(!g)throw V0;return[w,g]};
const Q={__proto__:null,
SUM:s=>ag(s,0),AVERAGE:s=>ag(s,1),MIN:s=>ag(s,2),MAX:s=>ag(s,3),
COUNT:s=>s.reduce((n,x)=>n+(x.q?L(x.q,g2).filter(w=>typeof w=='number').length:(w=>w!==null&&(typeof w!='string'||NR.test(w))?1:0)(S2(x))),0),
IF:X(s=>{const w=B(s[0]());return w?s[1]():s[2]?s[2]():false},2,3),
VLOOKUP:X(s=>{const[w,g]=wl(s);const n=W(N(s[2]()));const p=s.length<4||B(s[3]());if(n<1)throw V0;if(n>g[2]-g[0]+1)throw R0;const j=k(w,L([g[0],g[1],g[0],g[3]],g2),+p);if(j<0)throw A0;return v(g[0]+n-1,g[1]+j)},3,4),
INDEX:X(s=>{const g=s[0].q;if(!g)throw V0;let n=W(N(s[1]())),p=s.length===3?W(N(s[2]())):1;if(s.length<3&&g[1]===g[3]&&g[2]>g[0]){p=n;n=1}if(n<1||p<1)throw V0;if(n>g[3]-g[1]+1||p>g[2]-g[0]+1)throw R0;return v(g[0]+p-1,g[1]+n-1)},2,3),
MATCH:X(s=>{const[w,g]=wl(s);let t=s.length===3?Math.sign(W(N(s[2]()))):1;if(g[1]-g[3]&&g[0]-g[2])throw A0;const j=k(w,L(g,g2),t);if(j<0)throw A0;return j+1},2,3),
CONCAT:s=>s.map(x=>x.q?L(x.q,v).map(T).join(''):T(x())).join(''),
LEN:X(s=>T(s[0]()).length,1,1),
DATE:X(s=>{const[y,m,d]=s.map(x=>W(N(x())));if(y<1900||y>9999)throw U0;const f=(Date.UTC(y,m-1,1)-H0)/864e5+d-1;if(!(f>=61&&f<=2958465))throw U0;return f},3,3)};
for(const[n,f,k]of[['LEFT',g,1],['RIGHT',g,0],['YEAR',h,0],['MONTH',h,1],['DAY',h,2]])Q[n]=X(s=>f(s,k),1,n[0]=='L'||n[0]=='R'?2:1);
function g(s,l){const t=T(s[0]());const n=s.length===2?W(N(s[1]())):1;if(n<0)throw V0;return l?t.slice(0,n):t.slice(t.length-n)}
function h(s,k){const n=W(N(s[0]()));if(n<61||n>2958465)throw U0;const d=new Date(H0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const t=w=>typeof w=='boolean'?w?'TRUE':'FALSE':typeof w=='string'?JSON.stringify(w):''+w;
return Y.map(x=>{try{return x.f+'\t'+t(v(x.c,x.r))}catch(er){return x.f+'\t'+er}}).join('\n')+'\n'};
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',V(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
