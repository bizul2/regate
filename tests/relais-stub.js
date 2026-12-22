class Resp{constructor(b,o={}){this.body=b;this.status=o.status||200;this.webSocket=o.webSocket}}
globalThis.Response=Resp;
class URL{constructor(s){const m=s.match(/^https?:\/\/[^/]+(\/[^?]*)?(?:\?(.*))?$/);this.pathname=m[1]||'/';const q={};(m[2]||'').split('&').forEach(p=>{const[k,v]=p.split('=');q[k]=v});this.searchParams={get:k=>q[k]??null}}}
class Sock{constructor(){this.readyState=1;this.recu=[]}send(m){if(this.readyState!==1)throw Error('fermé');this.pair.recu.push(m)}close(c){if(this.readyState===1){this.readyState=2;this.pair.readyState=3;this.pair.code=c}}serializeAttachment(a){this.att=JSON.stringify(a)}deserializeAttachment(){return this.att?JSON.parse(this.att):null}}
globalThis.WebSocketPair=class{constructor(){const a=new Sock,b=new Sock;a.pair=b;b.pair=a;this[0]=a;this[1]=b}};
globalThis.WebSocketRequestResponsePair=class{};
class Ctx{constructor(){this.l=[]}setWebSocketAutoResponse(){}acceptWebSocket(w,t){this.l.push([w,t]);w.srv=true}getWebSockets(t){return this.l.filter(([w,g])=>(!t||g.includes(t))&&w.readyState<3).map(x=>x[0])}getWebSocketAutoResponseTimestamp(w){return w.vu||null}}
