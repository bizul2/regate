// Relais de la régate à deux : il transmet les messages entre les deux joueurs d'un même code, sans rien enregistrer.
// Adresse : wss://…/r/ABCD?role=host|guest&who=<identifiant de la page>&v=<version>
const ORIGINES = [/^https:\/\/bizul2\.github\.io$/, /^http:\/\/localhost(:\d+)?$/];
const MAX = 32000; // taille maximale d'un message

export default {
  async fetch(req, env) {
    const u = new URL(req.url), code = u.pathname.match(/^\/r\/([A-Z]{4})$/);
    if (!code) return new Response('Relais de la régate des règles', { status: u.pathname === '/' ? 200 : 404 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket attendu', { status: 426 });
    if (!ORIGINES.some(o => o.test(req.headers.get('Origin') || ''))) return new Response('Refusé', { status: 403 });
    if (!/^(host|guest)$/.test(u.searchParams.get('role')) || !/^[a-z0-9]{4,20}$/.test(u.searchParams.get('who'))) return new Response('Requête invalide', { status: 400 });
    return env.SALON.get(env.SALON.idFromName(code[1])).fetch(req);
  }
};

// Un salon par code : au plus un créateur (host) et un invité (guest).
export class Salon {
  constructor(ctx) {
    this.ctx = ctx;
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  ouverts(role, sauf) { return this.ctx.getWebSockets(role).filter(w => w !== sauf && w.readyState === 1); }
  muet(ws) { // plus de signe de vie depuis 45 s : la place est libre
    const vu = this.ctx.getWebSocketAutoResponseTimestamp(ws), t = vu ? vu.getTime() : ws.deserializeAttachment().t;
    return Date.now() - t > 45000;
  }
  async fetch(req) {
    const q = new URL(req.url).searchParams, role = q.get('role'), who = q.get('who'), v = +q.get('v') || 0;
    const [client, ws] = Object.values(new WebSocketPair());
    const avant = this.ouverts(role);
    if (avant.some(w => w.deserializeAttachment().who !== who && !this.muet(w))) {
      this.ctx.acceptWebSocket(ws, ['refus']);
      ws.send('{"k":"_full"}'); ws.close(4001, 'complet');
      return new Response(null, { status: 101, webSocket: client });
    }
    this.ctx.acceptWebSocket(ws, [role]);
    ws.serializeAttachment({ role, who, v, t: Date.now() });
    for (const w of avant) w.close(4000, 'remplacé'); // la même page qui revient, ou une place abandonnée
    const autre = this.ouverts(role === 'host' ? 'guest' : 'host')[0];
    if (autre) {
      ws.send(JSON.stringify({ k: '_in', v: autre.deserializeAttachment().v }));
      autre.send(JSON.stringify({ k: '_in', v }));
    } else ws.send('{"k":"_wait"}');
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, m) {
    const a = ws.deserializeAttachment();
    if (!a || typeof m !== 'string') return;
    if (m.length > MAX) return ws.close(1009, 'trop long');
    for (const w of this.ouverts(a.role === 'host' ? 'guest' : 'host')) w.send(m);
  }
  webSocketClose(ws) { try { ws.close(); } catch (e) {} this.parti(ws); } // sans cette réponse, l'appareil attend 10 s avant de se reconnecter
  webSocketError(ws) { this.parti(ws); }
  parti(ws) {
    const a = ws.deserializeAttachment();
    if (!a || this.ouverts(a.role, ws).length) return; // refusé, ou déjà remplacé
    for (const w of this.ouverts(a.role === 'host' ? 'guest' : 'host')) w.send('{"k":"_out"}');
  }
}
