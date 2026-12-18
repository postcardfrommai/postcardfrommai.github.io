/* Postcard from Mai: the envelope that opens on every post.
   Untie the twine bow, lift the wax seal, open the flap, and the keepsake slides out.
   All artwork is original SVG drawn for this site. */
(() => {
const NS = 'http://www.w3.org/2000/svg';

/* ---------- painted stamps (one per section) ---------- */
const perf = (id) => `<mask id="${id}"><rect width="120" height="150" fill="#fff"/>${
  [...Array(12)].map((_, i) => `<circle cx="${5 + i * 10}" cy="0" r="4.2" fill="#000"/><circle cx="${5 + i * 10}" cy="150" r="4.2" fill="#000"/>`).join('')}${
  [...Array(15)].map((_, i) => `<circle cx="0" cy="${5 + i * 10}" r="4.2" fill="#000"/><circle cx="120" cy="${5 + i * 10}" r="4.2" fill="#000"/>`).join('')}</mask>`;
const stampWrap = (id, bg, art, value, word) => `<svg viewBox="0 0 120 150" class="env-stamp-svg" aria-hidden="true"><defs>${perf('pm-' + id)}<clipPath id="cl-${id}"><rect x="11" y="11" width="98" height="128" rx="2"/></clipPath></defs>
<g mask="url(#pm-${id})"><rect width="120" height="150" fill="#FBF5E6"/></g>
<rect x="11" y="11" width="98" height="128" rx="2" fill="${bg}"/>
<g clip-path="url(#cl-${id})">${art}</g>
<text x="18" y="34" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="19" fill="#FBF5E6" stroke="#2E1A12" stroke-width=".5" paint-order="stroke">${value}</text>
<text x="60" y="133" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="8" letter-spacing="1.6" fill="#FBF5E6" stroke="#2E1A12" stroke-width=".35" paint-order="stroke">${word}</text></svg>`;
const ink = 'stroke="#2E1A12" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
const ART = {
  coffee: ['#C65F3E', `
    <g>${[...Array(12)].map((_, c) => [...Array(5)].map((_, r) => (c + r) % 2 ? '' : `<rect x="${c * 9}" y="${104 + r * 8}" width="9" height="8" fill="#F2C9B8"/>`).join('')).join('')}</g>
    <rect x="0" y="102" width="120" height="40" fill="#E9967D" opacity=".55"/>
    <path d="M54 50c-5-6 5-9 0-16M66 48c-5-6 6-10 0-18M78 50c-5-6 5-9 0-16" fill="none" stroke="#FBF5E6" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="60" cy="104" rx="38" ry="8" fill="#FBF5E6" ${ink}/>
    <path d="M33 58h54c0 26-10 42-27 42S33 84 33 58z" fill="#FBF5E6" ${ink}/>
    <ellipse cx="60" cy="58" rx="27" ry="6" fill="#7A4228" ${ink}/>
    <path d="M54 57c0-2.6 3.5-3.2 4.5-.8 1-2.4 4.5-1.8 4.5.8 0 2-4.5 4.2-4.5 4.2S54 59 54 57z" fill="#F2D9B8"/>
    <path d="M86.5 66c11-3 15 9 5 14-2.4 1.2-5 1.6-7.5 1.7" fill="none" ${ink} stroke-width="2.2"/>
    <path d="M41 74c2 7 6 12 11 14" fill="none" stroke="#E7CDB1" stroke-width="2" stroke-linecap="round"/>`, 'POST'],
  book: ['#46624B', `
    <rect x="18" y="104" width="84" height="20" rx="2" fill="#B5452F" ${ink}/><path d="M24 104v20M96 104v20" stroke="#E8C9A0" stroke-width="2"/>
    <rect x="24" y="85" width="74" height="19" rx="2" fill="#E3B54A" ${ink} transform="rotate(-3 61 94)"/><path d="M31 85.5v18M90 82v18" stroke="#8A5A1E" stroke-width="1.6" transform="rotate(-3 61 94)"/>
    <rect x="16" y="66" width="80" height="19" rx="2" fill="#7E9CAA" ${ink} transform="rotate(2 56 75)"/><path d="M24 66v19M86 66v19" stroke="#DCE8EE" stroke-width="1.6" transform="rotate(2 56 75)"/>
    <path d="M44 61h26c0 4-4 6-13 6s-13-2-13-6z" fill="#FBF5E6" ${ink}/><path d="M46 61c0-8 22-8 22 0" fill="#FBF5E6" ${ink}/>
    <path d="M69.5 58c6 0 6 7 0 7" fill="none" ${ink}/><path d="M52 48c-3-4 3-6 0-10M60 47c-3-4 3-6 0-10" fill="none" stroke="#FBF5E6" stroke-width="2" stroke-linecap="round"/>
    <circle cx="28" cy="48" r="1.6" fill="#E3B54A"/><circle cx="92" cy="52" r="1.3" fill="#E3B54A"/>`, 'POSTAGE'],
  watched: ['#22304F', `
    <path d="M86 40a15 15 0 1 1-13-20 12 12 0 0 0 13 20z" fill="#F4E3B2"/>
    ${[[28, 44], [44, 30], [98, 70], [24, 76], [62, 52]].map(([x, y]) => `<path d="M${x} ${y - 4}l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#E8C36A"/>`).join('')}
    <path d="M36 82c-6-9 4-17 11-11 2-9 14-10 17-2 4-8 16-6 16 3 8-3 13 7 7 11z" fill="#FBF5E6" ${ink}/>
    <path d="M38 82h46l-7 52H45z" fill="#FBF5E6" ${ink}/>
    <path d="M47 82l3 52M59 82v52M71 82l-2 52" stroke="#C0392B" stroke-width="5"/>
    <path d="M38 82h46l-7 52H45z" fill="none" ${ink}/>`, 'FILM NIGHT'],
  music: ['#E2B03E', `
    <circle cx="60" cy="88" r="40" fill="#231511" ${ink}/>
    ${[34, 28, 22].map(r => `<circle cx="60" cy="88" r="${r}" fill="none" stroke="#4A3229" stroke-width="1"/>`).join('')}
    <path d="M38 70a30 30 0 0 1 22-12" fill="none" stroke="#6B5246" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="60" cy="88" r="13" fill="#B5452F"/><circle cx="60" cy="88" r="2.4" fill="#FBF5E6"/>
    <path d="M86 40v20a5 5 0 1 1-3-4.6V44l12-4v16a5 5 0 1 1-3-4.6V42" fill="#2E1A12"/>
    <path d="M26 52v12a4 4 0 1 1-2.4-3.7V52z" fill="#2E1A12"/>`, 'SIDE A'],
  outfit: ['#F4D3CC', `
    <path d="M60 28c-6 0-7.5 7-2.8 9.6L60 40" fill="none" ${ink}/><path d="M60 40L26 58h68z" fill="none" ${ink}/>
    <path d="M48 53h24l-3 14 18 58H33l18-58z" fill="#A9BE9C" ${ink}/><path d="M50 67h20" stroke="#2E1A12" stroke-width="1.8" stroke-linecap="round"/>
    ${[[55, 78], [66, 84], [49, 95], [60, 100], [71, 97], [45, 113], [57, 116], [70, 114]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#FBF5E6"/>`).join('')}
    <circle cx="28" cy="44" r="1.6" fill="#E3B54A"/><circle cx="94" cy="40" r="1.3" fill="#E3B54A"/>`, 'STYLE'],
  photo: ['#9DC5D9', `
    <circle cx="80" cy="50" r="13" fill="#F7E3A3"/>
    <path d="M18 62c0-6 8-8 12-4 2-6 12-6 13 1 6-1 8 6 3 8H20c-2 0-2-3-2-5z" fill="#FBF5E6"/>
    <path d="M66 80c0-5 7-7 10-3 2-5 10-5 11 1 5-1 7 5 2 7H68c-2 0-2-3-2-5z" fill="#FBF5E6" opacity=".9"/>
    <path d="M0 116c20-14 40-14 60-4s40 8 60-4v40H0z" fill="#7F9E73"/>
    <path d="M0 128c24-10 46-8 66 0s38 6 54-2v24H0z" fill="#5E7C55"/>
    <path d="M38 88c4-4 8-4 10 0 2-4 6-4 10 0" fill="none" stroke="#2E1A12" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M30 98c3-3 5-3 7 0 2-3 4-3 7 0" fill="none" stroke="#2E1A12" stroke-width="1.4" stroke-linecap="round"/>`, 'POST'],
};
const stamp = (type, value) => { const a = ART[type] || ART.coffee; return stampWrap(type, a[0], a[1], value, a[2]); };

/* ---------- wax seal with a leafy sprig ---------- */
const seal = `<svg viewBox="0 0 100 100" class="env-seal-svg" aria-hidden="true"><defs>
<radialGradient id="wx" cx="42%" cy="38%" r="65%"><stop offset="0" stop-color="#B23A35"/><stop offset=".6" stop-color="#8C2222"/><stop offset="1" stop-color="#5E1212"/></radialGradient>
<radialGradient id="wx2" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#9A2A28"/><stop offset="1" stop-color="#6E1717"/></radialGradient></defs>
<ellipse cx="53" cy="56" rx="44" ry="42" fill="#2A0808" opacity=".28"/><path d="M50 4c9 1 13 5 20 5 8 1 13 7 16 14 3 6 9 10 9 19 0 8-3 11-3 18 1 9-5 15-11 20-6 5-11 10-20 11-8 1-12-3-19-3-9 0-15-4-20-10-5-7-10-11-11-20-1-8 3-12 3-19 0-9 3-15 9-20 6-5 10-11 18-13 4-1 6-2 9-2z" fill="url(#wx)"/>
<circle cx="50" cy="50" r="31" fill="url(#wx2)"/>
<circle cx="50" cy="50" r="31" fill="none" stroke="#4E0E0E" stroke-width="2.2"/><circle cx="49.3" cy="49.3" r="31" fill="none" stroke="#C4544D" stroke-width="1" opacity=".7"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#4E0E0E" stroke-width="2.4"><path d="M38 72c6-12 10-26 22-42"/><path d="M44 60c-9-1-13-7-13-7 7-3 12 1 13 7zM47 54c6-6 14-5 16-3-5 6-12 6-16 3zM51 45c-7-3-9-10-9-10 7 0 10 5 9 10zM55 40c4-7 11-8 14-6-3 7-10 8-14 6zM59 33c-3-6-1-11-1-11 5 3 5 8 1 11z"/></g>
<g stroke="#D06A60" stroke-width="1.1" opacity=".85" transform="translate(-.9 -.9)"><path d="M38 72c6-12 10-26 22-42"/><path d="M44 60c-9-1-13-7-13-7 7-3 12 1 13 7zM47 54c6-6 14-5 16-3-5 6-12 6-16 3zM51 45c-7-3-9-10-9-10 7 0 10 5 9 10zM55 40c4-7 11-8 14-6-3 7-10 8-14 6zM59 33c-3-6-1-11-1-11 5 3 5 8 1 11z"/></g></g>
<path d="M22 34c5-10 14-16 24-17" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/></svg>`;

/* ---------- twine + bow ---------- */
const twineStroke = (d) => `<path d="${d}" fill="none" stroke="#A98157" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#7E5C38" stroke-width="7" stroke-dasharray="1.6 4.2" stroke-linecap="butt" opacity=".75"/><path d="${d}" fill="none" stroke="#D9BC8F" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`;
const bow = `<svg viewBox="-60 -50 120 110" class="env-bow-svg" aria-hidden="true">${twineStroke('M0 0C-30-28-52-8-42 9-34 22-12 9 0 0')}${twineStroke('M0 0C30-28 52-8 42 9 34 22 12 9 0 0')}${twineStroke('M0 2C-6 20-16 34-26 52')}${twineStroke('M0 2C7 18 18 30 30 46')}<ellipse cx="0" cy="1" rx="7" ry="6" fill="#9A7249" stroke="#6E4F2E" stroke-width="1.5"/></svg>`;

/* ---------- envelope paper ---------- */
const starPath = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return d + 'Z'; };
const POCKET_STARS = [[40, 300], [92, 352], [150, 384], [520, 120], [560, 200], [40, 200], [70, 120], [210, 330], [585, 380], [470, 70], [130, 70]];
const FLAP_STARS = [[120, 40], [200, 90], [300, 60], [400, 100], [480, 40], [250, 160], [350, 170], [60, 18], [540, 16]];
const stars = (list) => `<g class="env-stars">${list.map(([x, y], i) => `<path d="${starPath(x, y, 5 + (i % 3))}"/>`).join('')}</g>`;
const paper = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>`;

/* ---------- styles ---------- */
const css = `
.env-overlay{position:fixed;inset:0;z-index:999;overflow:hidden;--env:#EADBBE;--env2:#D8C49F;--env-in:#5C3B2B;--env-in2:#47291D;--star:#6B4A3A;--spark:#C9A04E;
 background-color:var(--butter,#FFFAE8);background-image:radial-gradient(ellipse at 50% 70%,transparent 40%,rgba(75,42,30,.08)),linear-gradient(var(--grid,#DDE2F6) 1px,transparent 1px),linear-gradient(90deg,var(--grid,#DDE2F6) 1px,transparent 1px);background-size:auto,30px 30px,30px 30px}
@media (prefers-color-scheme: dark){.env-overlay{--env:#4A2E22;--env2:#3A2219;--env-in:#C9A56A;--env-in2:#A7844E;--star:#D8B062;--spark:#E2BE6E;background-image:radial-gradient(ellipse at 50% 70%,transparent 40%,rgba(0,0,0,.35)),linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px)}}
.env-stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:6vh}
.env{position:relative;width:min(86vw,540px);aspect-ratio:3/2;will-change:transform}
.env-shadow{position:absolute;left:5%;right:5%;top:12%;bottom:-6%;border-radius:20px;background:rgba(40,20,10,.22);filter:blur(18px);z-index:-1}
.env>*{position:absolute}
.env svg{display:block;width:100%;height:100%}
.env-back{inset:0;z-index:0}
.env-cardclip{left:0;right:0;bottom:0;height:400%;overflow:hidden;z-index:2;pointer-events:none}
.env-card{position:absolute;left:11%;width:78%;top:76.5%;will-change:transform}
.env-card>*{transform:none!important;box-shadow:3px 3px 0 rgba(75,42,30,.35)!important}
.env-pocket{inset:0;z-index:3}
.env-stamp{z-index:4;left:71%;top:47%;width:23%;transform:rotate(4deg)}
.env-stamp svg{width:100%;height:auto}
.env-flap{left:0;top:0;width:100%;height:60%;z-index:5;transform-origin:50% 0;transform-style:preserve-3d;will-change:transform}
.env-flap>svg{position:absolute;inset:0;backface-visibility:hidden}
.env-flap>.in{transform:rotateX(180deg)}
.env-twine{inset:0;z-index:6;overflow:visible;pointer-events:none;will-change:transform,opacity}
.env-bow{will-change:transform,opacity;z-index:7;left:25%;top:72%;width:30%;transform:translate(-50%,-46%);pointer-events:none}
.env-seal{z-index:8;left:50%;top:60%;width:18%;aspect-ratio:1;transform:translate(-50%,-50%);border:0;padding:0;background:none;cursor:pointer;will-change:transform,opacity}
.env-seal:focus-visible{outline:3px solid var(--spark);outline-offset:4px;border-radius:50%}
.env-stars path{fill:var(--star)}
.env-hint{margin-top:22px;font:600 24px Caveat,cursive;color:var(--choc,#4B2A1E);text-align:center}
.env-skip{position:absolute;top:max(14px,env(safe-area-inset-top));right:16px;min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--choc,#4B2A1E);background:var(--cream,#FFFEF8);color:var(--choc,#4B2A1E);font:600 14px Fraunces,Georgia,serif;cursor:pointer;z-index:2}
.env-spark{position:absolute;width:26px;height:26px;color:var(--spark)}
@media (prefers-reduced-motion:no-preference){.env-overlay.idle .env-seal{animation:envpulse 1.6s ease-in-out infinite}.env-overlay.idle .env-spark{animation:envtw 2.4s ease-in-out infinite}}
@keyframes envpulse{50%{transform:translate(-50%,-50%) scale(1.07)}}
@keyframes envtw{50%{opacity:.35;transform:scale(.7)}}
`;
const sparkle = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 1c1.6 11 6 16.4 18 19-12 2.6-16.4 8-18 19-1.6-11-6-16.4-18-19 12-2.6 16.4-8 18-19z" fill="currentColor"/></svg>`;
const fmt = d => { const t = new Date(String(d) + 'T12:00:00'); return isNaN(t) ? '' : t.toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}).toUpperCase(); };
const VALUE = e => e.type === 'book' && e.status === 'reading' && Number(e.pages) ? Math.round(Math.min(100, Number(e.currentPage || 0) / Number(e.pages) * 100)) + '%' : e.type === 'book' && e.status === 'bought' ? 'new' : e.type === 'music' ? '45' : (e.rating != null && e.rating !== '' ? String(e.rating) : ({coffee: '25', book: '15', watched: '25', photo: '20', outfit: '30'}[e.type] || '10'));
const STAMP_TYPE = {coffee: 'coffee', book: 'book', watched: 'watched', music: 'music', outfit: 'outfit', photo: 'photo'};

function markup(e, cardHTML) {
  const pocket = `<svg class="env-pocket" viewBox="0 0 600 400"><defs>${paper('pp')}</defs>
   <path d="M0 0L300 236 600 0V400H0Z" fill="var(--env)"/><path d="M0 0L300 236 600 0V400H0Z" fill="url(#pp)"/>
   <path d="M0 400L262 214M600 400L338 214" stroke="var(--env2)" stroke-width="3" fill="none"/>
   <path d="M0 0L300 236 600 0" stroke="var(--env2)" stroke-width="2" fill="none"/>
   ${stars(POCKET_STARS)}
   <g font-family="Caveat, cursive" font-weight="600" fill="var(--star)"><text x="208" y="338" font-size="30">to: you</text><text x="226" y="376" font-size="30">from: Mai ✉</text></g>
   <g transform="translate(420 322) rotate(-12)" fill="none" stroke="var(--star)" stroke-width="2.2" opacity=".75"><circle r="34"/><circle r="27" stroke-width="1"/>
    <text text-anchor="middle" y="-9" font-family="Fraunces, serif" font-weight="700" font-size="8.5" letter-spacing="1.4" fill="var(--star)" stroke="none">POSTCARD</text>
    <text text-anchor="middle" y="6" font-family="Fraunces, serif" font-weight="650" font-size="12" fill="var(--star)" stroke="none">${fmt(e.date)}</text>
    <text text-anchor="middle" y="19" font-family="Fraunces, serif" font-weight="700" font-size="7.5" letter-spacing="1.2" fill="var(--star)" stroke="none">FROM MAI</text></g></svg>`;
  const back = `<svg class="env-back" viewBox="0 0 600 400"><rect width="600" height="400" rx="6" fill="var(--env2)"/><path d="M14 8H586L300 226Z" fill="var(--env-in)"/><path d="M14 8H586L300 226Z" fill="none" stroke="var(--env-in2)" stroke-width="10" opacity=".5"/></svg>`;
  const flapPath = 'M0 0H600L312 232Q300 242 288 232Z';
  const flap = `<div class="env-flap"><svg class="out" viewBox="0 0 600 240" preserveAspectRatio="none"><defs>${paper('fp')}</defs><path d="${flapPath}" fill="var(--env)"/><path d="${flapPath}" fill="url(#fp)"/><path d="${flapPath}" fill="none" stroke="var(--env2)" stroke-width="2.5"/>${stars(FLAP_STARS)}</svg><svg class="in" viewBox="0 0 600 240" preserveAspectRatio="none"><path d="${flapPath}" fill="var(--env-in)"/><path d="${flapPath}" fill="none" stroke="var(--env-in2)" stroke-width="8" opacity=".6"/></svg></div>`;
  const twine = [['tw-hl', 'M-14 290H150'], ['tw-hr', 'M150 290H614'], ['tw-vt', 'M150 -14V290'], ['tw-vb', 'M150 290V414']].map(([c, d]) => `<svg class="env-twine ${c}" viewBox="0 0 600 400">${twineStroke(d)}</svg>`).join('');
  const sparks = [[8, 18, 0], [84, 12, .6], [90, 58, 1.2], [4, 66, 1.8]].map(([x, y, d]) => `<div class="env-spark" style="left:${x}%;top:${y}%;animation-delay:${d}s">${sparkle}</div>`).join('');
  return `<button class="env-skip" type="button">skip</button><div class="env-stage">${sparks}
   <div class="env"><div class="env-shadow"></div>${back}<div class="env-cardclip"><div class="env-card">${cardHTML}</div></div>${pocket}<div class="env-stamp">${stamp(STAMP_TYPE[e.type] || 'coffee', VALUE(e))}</div>${flap}${twine}<div class="env-bow">${bow}</div>
    <button class="env-seal" type="button" aria-label="Open the envelope">${seal}</button></div>
   <div class="env-hint" aria-hidden="true">tap the seal to open ✉</div></div>`;
}

const clamp01 = x => Math.max(0, Math.min(1, x));
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
const out = x => 1 - Math.pow(1 - x, 3);
const END = 3.0;

function parts(ov) {
  if (ov._p) return ov._p;
  const q = sel => ov.querySelector(sel);
  const p = {hl: q('.tw-hl'), hr: q('.tw-hr'), vt: q('.tw-vt'), vb: q('.tw-vb'), bow: q('.env-bow'), seal: q('.env-seal'), flap: q('.env-flap'), card: q('.env-card'), env: q('.env'), stage: q('.env-stage'), hint: q('.env-hint'), z: 5};
  p.rise = p.card.offsetHeight * .96 + p.env.offsetHeight * .1;
  return (ov._p = p);
}
function seekOn(ov, t) {
  const p = parts(ov);
  const u = out(seg(t, 0, .5)), o = 1 - u;
  p.hl.style.transform = `translate3d(${-90 * u}px,0,0)`; p.hl.style.opacity = o;
  p.hr.style.transform = `translate3d(${90 * u}px,0,0)`; p.hr.style.opacity = o;
  p.vt.style.transform = `translate3d(0,${-70 * u}px,0)`; p.vt.style.opacity = o;
  p.vb.style.transform = `translate3d(0,${70 * u}px,0)`; p.vb.style.opacity = o;
  const b = seg(t, 0, .42);
  p.bow.style.transform = `translate(-50%,-46%) scale(${1 - .55 * b}) rotate(${-40 * b}deg)`; p.bow.style.opacity = 1 - b;
  const s = seg(t, .4, .78);
  p.seal.style.transform = `translate(-50%,-50%) translateY(${-46 * out(s)}px) rotate(${30 * s}deg) scale(${1 + .18 * Math.sin(Math.PI * Math.min(1, s * 1.4))})`; p.seal.style.opacity = 1 - Math.pow(s, 1.6);
  const f = ease(seg(t, .72, 1.2));
  p.flap.style.transform = `perspective(1500px) rotateX(${180 * f}deg)`;
  const z = f > .5 ? 1 : 5; if (z !== p.z) { p.flap.style.zIndex = z; p.z = z; }
  const c = ease(seg(t, 1.12, 1.9));
  p.card.style.transform = `translate3d(0,${-p.rise * c}px,0) rotate(${-2 * c}deg)`;
  p.env.style.transform = `translate3d(0,${p.rise * .5 * c}px,0)`;
  const e2 = seg(t, 2.45, END);
  p.stage.style.transform = e2 ? `translate3d(0,${30 * ease(e2)}px,0)` : '';
  ov.style.opacity = 1 - ease(e2);
  p.hint.style.opacity = 1 - seg(t, 0, .25);
}

let active = null;
function open(e, cardHTML, opts = {}) {
  if (active) active.remove();
  if (!document.getElementById('env-css')) { const st = document.createElement('style'); st.id = 'env-css'; st.textContent = css; document.head.appendChild(st); }
  const ov = document.createElement('div');
  ov.className = 'env-overlay idle'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'A postcard from Mai, sealed in an envelope');
  ov.innerHTML = markup(e, cardHTML);
  ov.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
  document.body.appendChild(ov); active = ov;
  document.documentElement.style.overflow = 'hidden';
  seekOn(ov, 0);
  let started = false, raf, t0, timer;
  const finish = () => { cancelAnimationFrame(raf); clearTimeout(timer); ov.remove(); if (active === ov) active = null; document.documentElement.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  const run = () => {
    if (started) return; started = true; ov.classList.remove('idle'); clearTimeout(timer);
    const imgs = [...ov.querySelectorAll('.env-card img')];
    Promise.race([Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : 0)), new Promise(r => setTimeout(r, 400))]).then(() => { ov._p = null; parts(ov); raf = requestAnimationFrame(step); });
    const step = now => { if (!t0) t0 = now; const t = (now - t0) / 1000; seekOn(ov, t); if (t < END) raf = requestAnimationFrame(step); else finish(); };
  };
  const onKey = ev => { if (ev.key === 'Escape') finish(); else if ((ev.key === 'Enter' || ev.key === ' ') && !started) { ev.preventDefault(); run(); } };
  ov.querySelector('.env-seal').addEventListener('click', run);
  ov.querySelector('.env').addEventListener('click', run);
  ov.querySelector('.env-skip').addEventListener('click', finish);
  document.addEventListener('keydown', onKey);
  if (opts.manual) return {seek: t => seekOn(ov, t), close: finish};
  timer = setTimeout(run, opts.auto ? 350 : 3200);
  ov.querySelector('.env-seal').focus({preventScroll: true});
  return {close: finish};
}

window.PFM_ENVELOPE = { open, stamp, seal, bow, END };
})();
