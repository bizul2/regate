import sys,re
src,out,test=sys.argv[1:4]
s=open(src).read()
i=s.index('<script>\n{\nconst $=')+8; j=s.index('</script>',i)
g=s[i:j]
g=g.rstrip(); assert g.endswith('}')
stub='''
var __els={};
function __el(id){return new Proxy(function(){},{get(t,k){if(k in t&&k!=='name'&&k!=='length')return t[k];
 if(k==='classList')return t[k]={s:{},add(x){this.s[x]=1},remove(x){delete this.s[x]},toggle(x,v){if(v)this.s[x]=1;else delete this.s[x]},contains(x){return !!this.s[x]}};
 if(k==='style'||k==='dataset')return t[k]={};
 if(k==='children'||k==='options')return [];
 if(k==='getBoundingClientRect')return ()=>({width:375,height:600,top:0,left:0,bottom:600,right:375});
 if(k===Symbol.toPrimitive)return ()=>'';if(k==='textContent'||k==='innerHTML'||k==='content')return '';
 if(k==='querySelectorAll')return ()=>[];
 if(k==='width'||k==='height')return 375;
 if(typeof k==='symbol')return undefined;
 return t[k]=__el(id+'.'+k)},set(t,k,v){t[k]=v;return true},apply(){return __el(id+'()')}})}
var document={getElementById(id){return __els[id]=__els[id]||__el(id)},documentElement:__el('html'),body:__el('body'),querySelector:()=>__el('q'),querySelectorAll:()=>[],createElement:()=>__el('c'),addEventListener(){}};
var window=globalThis;window.scrollTo=()=>{};window.innerWidth=375;window.innerHeight=812;
var localStorage={getItem:()=>null,setItem(){}},location={search:'',protocol:'http:'},devicePixelRatio=2,navigator={};
var matchMedia=()=>({matches:false,addEventListener(){}}),addEventListener=()=>{},requestAnimationFrame=()=>0,performance={now:()=>0},setTimeout=()=>0,clearTimeout=()=>{},setInterval=()=>0,clearInterval=()=>{};
var getComputedStyle=()=>({color:'#000'}),MutationObserver=class{observe(){}},ResizeObserver=class{observe(){}},Path2D=class{};
'''
open(out,'w').write(stub+g[:-1]+'\n'+open(test).read()+'\n}\n')
