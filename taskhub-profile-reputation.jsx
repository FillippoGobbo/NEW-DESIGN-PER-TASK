import { useState } from "react";

const C = {
  bg:"#FAF8F4", surface:"#FFFFFF", surfaceAlt:"#F2EFE9",
  border:"#E8E2D9", green:"#1A3A2A", greenMid:"#2D6A4F",
  greenLight:"#D8F3DC", coral:"#E05C3A", coralLight:"#FDE8E2",
  amber:"#C9873A", amberLight:"#FDF3E2", blue:"#2B5EA7",
  blueLight:"#E6EEF9", text:"#1A1A1A", textMid:"#5C5C5C", textLight:"#9A9A9A",
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:${C.bg};}
.app{font-family:'Plus Jakarta Sans',sans-serif;background:${C.bg};max-width:430px;margin:0 auto;min-height:100vh;}

/* ── TOPBAR ── */
.topbar{background:${C.green};padding:14px 20px;display:flex;align-items:center;justify-content:space-between;}
.tb-back{background:none;border:none;color:rgba(255,255,255,.6);font-size:20px;cursor:pointer;}
.tb-title{font-family:'Fraunces',serif;font-size:17px;font-weight:700;color:#fff;}
.tb-edit{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:8px;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:700;padding:7px 14px;cursor:pointer;}

/* ── HERO ── */
.profile-hero{background:${C.green};padding:4px 20px 28px;position:relative;overflow:hidden;}
.profile-hero::after{content:'';position:absolute;right:-40px;bottom:-50px;width:160px;height:160px;border-radius:50%;background:rgba(224,92,58,0.15);}
.hero-row{display:flex;align-items:flex-end;gap:16px;position:relative;z-index:1;}
.p-avatar{width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.15);border:2.5px solid rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-size:32px;font-weight:900;color:#fff;flex-shrink:0;position:relative;}
.p-avatar-badge{position:absolute;bottom:0;right:0;background:${C.coral};border:2px solid ${C.green};border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:10px;}
.hero-info{flex:1;padding-bottom:2px;}
.p-name{font-family:'Fraunces',serif;font-size:24px;font-weight:900;color:#fff;line-height:1.1;margin-bottom:3px;}
.p-username{font-size:13px;color:rgba(255,255,255,.5);font-weight:500;margin-bottom:8px;}
.p-since{font-size:11px;color:rgba(255,255,255,.4);font-weight:500;}

/* DUAL SCORE PILLS */
.dual-scores{display:flex;gap:8px;margin-top:16px;position:relative;z-index:1;}
.score-pill{flex:1;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:10px 12px;text-align:center;cursor:pointer;transition:all .15s;}
.score-pill.active-worker{background:rgba(45,106,79,.4);border-color:rgba(216,243,220,.4);}
.score-pill.active-client{background:rgba(224,92,58,.2);border-color:rgba(224,92,58,.3);}
.sp-label{font-size:10px;font-weight:700;color:rgba(255,255,255,.45);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px;}
.sp-score{font-family:'Fraunces',serif;font-size:22px;font-weight:900;color:#fff;line-height:1;}
.sp-sub{font-size:10px;color:rgba(255,255,255,.4);margin-top:3px;}

/* ── STATS ROW ── */
.stats-row{display:flex;padding:16px 20px;gap:12px;}
.stat{flex:1;background:${C.surface};border:1px solid ${C.border};border-radius:12px;padding:12px;text-align:center;}
.stat-v{font-family:'Fraunces',serif;font-size:22px;font-weight:900;color:${C.text};}
.stat-l{font-size:10px;color:${C.textLight};font-weight:600;text-transform:uppercase;letter-spacing:.4px;margin-top:2px;}

/* ── REPUTATION TABS ── */
.rep-tabs{margin:0 20px 16px;display:flex;background:${C.surfaceAlt};border-radius:12px;padding:4px;}
.rep-tab{flex:1;padding:10px;text-align:center;font-size:13px;font-weight:700;color:${C.textMid};cursor:pointer;border-radius:9px;border:none;background:none;font-family:'Plus Jakarta Sans',sans-serif;transition:all .15s;display:flex;align-items:center;justify-content:center;gap:6px;}
.rep-tab.worker.active{background:${C.surface};color:${C.greenMid};box-shadow:0 1px 4px rgba(0,0,0,.08);}
.rep-tab.client.active{background:${C.surface};color:${C.coral};box-shadow:0 1px 4px rgba(0,0,0,.08);}
.tab-count{font-size:10px;font-weight:700;padding:2px 7px;border-radius:10px;}
.worker.active .tab-count{background:${C.greenLight};color:${C.greenMid};}
.client.active .tab-count{background:${C.coralLight};color:${C.coral};}

/* ── REP HEADER ── */
.rep-header{margin:0 20px 16px;background:${C.surface};border:1px solid ${C.border};border-radius:16px;overflow:hidden;}
.rh-top{padding:16px 18px 14px;display:flex;align-items:center;gap:14px;}
.rh-score-big{font-family:'Fraunces',serif;font-size:44px;font-weight:900;line-height:1;}
.rh-score-big.worker{color:${C.greenMid};}
.rh-score-big.client{color:${C.coral};}
.rh-right{flex:1;}
.rh-stars{font-size:18px;margin-bottom:4px;letter-spacing:1px;}
.rh-count{font-size:13px;color:${C.textMid};font-weight:500;}
.rh-role-badge{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;padding:4px 10px;border-radius:20px;margin-top:6px;}
.rh-role-badge.worker{background:${C.greenLight};color:${C.greenMid};}
.rh-role-badge.client{background:${C.coralLight};color:${C.coral};}

/* ATTRIBUTE BARS */
.attr-section{padding:0 18px 16px;border-top:1px solid ${C.border};}
.attr-label{font-size:10px;font-weight:700;color:${C.textLight};text-transform:uppercase;letter-spacing:.6px;padding:12px 0 10px;}
.attr-row{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
.attr-name{font-size:13px;color:${C.text};font-weight:500;width:110px;flex-shrink:0;}
.attr-bar-wrap{flex:1;height:6px;background:${C.border};border-radius:3px;overflow:hidden;}
.attr-bar-fill{height:100%;border-radius:3px;transition:width .5s ease;}
.attr-fill-worker{background:${C.greenMid};}
.attr-fill-client{background:${C.coral};}
.attr-pct{font-size:12px;font-weight:700;width:32px;text-align:right;flex-shrink:0;}
.attr-pct.worker{color:${C.greenMid};}
.attr-pct.client{color:${C.coral};}

/* ── REVIEW CARDS ── */
.reviews-section{padding:0 20px;}
.rev-section-label{font-size:11px;font-weight:700;color:${C.textLight};text-transform:uppercase;letter-spacing:.6px;margin-bottom:12px;}
.rev-card{background:${C.surface};border:1px solid ${C.border};border-radius:14px;padding:16px 18px;margin-bottom:10px;}
.rev-top{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
.rev-avatar{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Fraunces',serif;font-size:15px;font-weight:700;color:#fff;flex-shrink:0;}
.rev-avatar.worker{background:${C.green};}
.rev-avatar.client{background:${C.coral};}
.rev-meta{flex:1;}
.rev-name{font-size:14px;font-weight:700;color:${C.text};}
.rev-job{font-size:11px;color:${C.textLight};margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.rev-stars-small{font-size:11px;color:${C.amber};margin-left:auto;flex-shrink:0;}
.rev-text{font-size:13px;color:${C.textMid};line-height:1.6;margin-bottom:10px;font-style:italic;}
.rev-chips{display:flex;gap:6px;flex-wrap:wrap;}
.rev-chip{font-size:11px;font-weight:600;padding:3px 10px;border-radius:20px;}
.rev-chip.worker{background:${C.greenLight};color:${C.greenMid};}
.rev-chip.client{background:${C.coralLight};color:${C.coral};}
.rev-date{font-size:11px;color:${C.textLight};margin-top:8px;}

/* EMPTY STATE */
.empty-rep{padding:32px 20px;text-align:center;}
.empty-icon{font-size:40px;margin-bottom:12px;opacity:.5;}
.empty-title{font-family:'Fraunces',serif;font-size:18px;font-weight:700;color:${C.textMid};margin-bottom:6px;}
.empty-sub{font-size:13px;color:${C.textLight};line-height:1.6;max-width:260px;margin:0 auto;}

/* PENDING REVIEW BANNER */
.pending-banner{margin:0 20px 16px;background:${C.amberLight};border:1px solid #F0D08C;border-radius:14px;padding:14px 16px;display:flex;align-items:center;gap:12px;}
.pb-icon{font-size:22px;flex-shrink:0;}
.pb-text{flex:1;}
.pb-title{font-size:13px;font-weight:700;color:${C.amber};margin-bottom:2px;}
.pb-sub{font-size:12px;color:${C.amber};opacity:.7;line-height:1.4;}
.pb-btn{background:${C.amber};color:#fff;border:none;border-radius:8px;padding:8px 14px;font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;}

/* BOTTOM NAV */
.bottom-nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:${C.surface};border-top:1px solid ${C.border};display:flex;z-index:200;padding:0 8px 8px;}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 4px 4px;cursor:pointer;border:none;background:none;color:${C.textLight};font-family:'Plus Jakarta Sans',sans-serif;font-size:10px;font-weight:600;letter-spacing:.3px;gap:3px;text-transform:uppercase;}
.nav-item.active{color:${C.green};}
.nav-icon{font-size:20px;line-height:1;}
.nav-dot{width:4px;height:4px;background:${C.coral};border-radius:50%;}
`;

// ── DATA ──
const WORKER_ATTRS = [
  { name:"Puntualità",      pct: 97 },
  { name:"Qualità lavoro",  pct: 94 },
  { name:"Comunicazione",   pct: 100 },
  { name:"Rispetto accordi",pct: 91 },
  { name:"Professionalità", pct: 96 },
];

const CLIENT_ATTRS = [
  { name:"Istruzioni chiare", pct: 88 },
  { name:"Disponibilità",     pct: 100 },
  { name:"Rispetto orari",    pct: 75 },
  { name:"Chiarezza budget",  pct: 88 },
  { name:"Cordialità",        pct: 100 },
];

const WORKER_REVIEWS = [
  {
    initial:"M", name:"Marco V.", job:"Dog sitter per weekend",
    stars:5, date:"10 apr 2026",
    text:"Filippo è stato fantastico con il mio cane. Puntuale, affidabile e ha mandato aggiornamenti durante tutto il weekend.",
    chips:["Puntuale","Affidabile","Comunicativo"],
  },
  {
    initial:"A", name:"Anna R.", job:"Lezioni di matematica",
    stars:5, date:"2 apr 2026",
    text:"Mia figlia ha migliorato molto. Spiega con pazienza e si adatta al ritmo dello studente. Consigliato.",
    chips:["Paziente","Competente","Preciso"],
  },
  {
    initial:"G", name:"Giulia M.", job:"Aiuto trasloco",
    stars:4, date:"28 mar 2026",
    text:"Lavoro fatto bene e in tempo. Solo piccolo ritardo iniziale ma ha avvisato in anticipo.",
    chips:["Preciso","Disponibile"],
  },
];

const CLIENT_REVIEWS = [
  {
    initial:"S", name:"Sara B.", job:"Supporto evento",
    stars:5, date:"5 apr 2026",
    text:"Committente chiarissimo sulle aspettative. Ha risposto sempre in tempi rapidissimi e pagato subito a fine lavoro.",
    chips:["Chiaro","Paga puntuale","Disponibile"],
  },
  {
    initial:"L", name:"Luca F.", job:"Configurazione NAS",
    stars:4, date:"20 mar 2026",
    text:"Buona comunicazione, istruzioni precise. Qualche modifica in corso d'opera ma sempre con rispetto.",
    chips:["Comunicativo","Rispettoso"],
  },
];

function StarDisplay({ rating, size = 16 }) {
  return (
    <span style={{ fontSize: size, letterSpacing: 1 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? C.amber : C.border }}>★</span>
      ))}
    </span>
  );
}

function AttributeBars({ attrs, role }) {
  return (
    <div className="attr-section">
      <div className="attr-label">Valutazioni per attributo</div>
      {attrs.map(a => (
        <div key={a.name} className="attr-row">
          <div className="attr-name">{a.name}</div>
          <div className="attr-bar-wrap">
            <div
              className={`attr-bar-fill attr-fill-${role}`}
              style={{ width: `${a.pct}%` }}
            />
          </div>
          <div className={`attr-pct ${role}`}>{a.pct}%</div>
        </div>
      ))}
    </div>
  );
}

function ReviewCard({ r, role }) {
  return (
    <div className="rev-card">
      <div className="rev-top">
        <div className={`rev-avatar ${role}`}>{r.initial}</div>
        <div className="rev-meta">
          <div className="rev-name">{r.name}</div>
          <div className="rev-job">{r.job}</div>
        </div>
        <div className="rev-stars-small">{"★".repeat(r.stars)}</div>
      </div>
      <div className="rev-text">"{r.text}"</div>
      <div className="rev-chips">
        {r.chips.map(c => (
          <span key={c} className={`rev-chip ${role}`}>{c}</span>
        ))}
      </div>
      <div className="rev-date">{r.date}</div>
    </div>
  );
}

export default function App() {
  const [repTab, setRepTab] = useState("worker");
  const [nav, setNav] = useState("profile");

  const isWorker = repTab === "worker";

  const workerScore = 4.9;
  const clientScore = 4.6;

  return (
    <>
      <style>{css}</style>
      <div className="app" style={{ paddingBottom: 80 }}>

        {/* TOPBAR */}
        <div className="topbar">
          <button className="tb-back">←</button>
          <div className="tb-title">Profilo</div>
          <button className="tb-edit">Modifica</button>
        </div>

        {/* HERO */}
        <div className="profile-hero">
          <div className="hero-row">
            <div className="p-avatar">
              F
              <div className="p-avatar-badge">⭐</div>
            </div>
            <div className="hero-info">
              <div className="p-name">Filippo G.</div>
              <div className="p-username">@fill.gobbo_bf99</div>
              <div className="p-since">Membro da aprile 2026</div>
            </div>
          </div>

          {/* DUAL SCORE PILLS */}
          <div className="dual-scores">
            <div
              className={`score-pill${isWorker ? " active-worker" : ""}`}
              onClick={() => setRepTab("worker")}
            >
              <div className="sp-label">🔨 Lavoratore</div>
              <div className="sp-score">{workerScore}</div>
              <div className="sp-sub">23 task · 21 rec.</div>
            </div>
            <div
              className={`score-pill${!isWorker ? " active-client" : ""}`}
              onClick={() => setRepTab("client")}
            >
              <div className="sp-label">📋 Committente</div>
              <div className="sp-score">{clientScore}</div>
              <div className="sp-sub">8 lavori · 8 rec.</div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-row">
          <div className="stat">
            <div className="stat-v">23</div>
            <div className="stat-l">Task completati</div>
          </div>
          <div className="stat">
            <div className="stat-v">8</div>
            <div className="stat-l">Lavori pubblicati</div>
          </div>
          <div className="stat">
            <div className="stat-v">29</div>
            <div className="stat-l">Recensioni tot.</div>
          </div>
        </div>

        {/* PENDING REVIEW BANNER */}
        <div className="pending-banner">
          <div className="pb-icon">⏳</div>
          <div className="pb-text">
            <div className="pb-title">Recensione in sospeso</div>
            <div className="pb-sub">Hai completato "Dog sitter a Milano" — lascia la tua valutazione.</div>
          </div>
          <button className="pb-btn">Recensisci</button>
        </div>

        {/* REP TABS */}
        <div className="rep-tabs">
          <button
            className={`rep-tab worker${isWorker ? " active" : ""}`}
            onClick={() => setRepTab("worker")}
          >
            🔨 Lavoratore
            <span className="tab-count">21</span>
          </button>
          <button
            className={`rep-tab client${!isWorker ? " active" : ""}`}
            onClick={() => setRepTab("client")}
          >
            📋 Committente
            <span className="tab-count">8</span>
          </button>
        </div>

        {/* REP HEADER — score + bars */}
        <div className="rep-header">
          <div className="rh-top">
            <div className={`rh-score-big ${repTab}`}>
              {isWorker ? workerScore : clientScore}
            </div>
            <div className="rh-right">
              <div className="rh-stars">
                <StarDisplay rating={isWorker ? workerScore : clientScore} size={18} />
              </div>
              <div className="rh-count">
                {isWorker ? "Basato su 21 recensioni" : "Basato su 8 recensioni"}
              </div>
              <div className={`rh-role-badge ${repTab}`}>
                {isWorker ? "🔨 Come lavoratore" : "📋 Come committente"}
              </div>
            </div>
          </div>
          <AttributeBars
            attrs={isWorker ? WORKER_ATTRS : CLIENT_ATTRS}
            role={repTab}
          />
        </div>

        {/* REVIEWS */}
        <div className="reviews-section">
          <div className="rev-section-label">
            {isWorker ? "Cosa dicono di lui come lavoratore" : "Cosa dicono di lui come committente"}
          </div>
          {(isWorker ? WORKER_REVIEWS : CLIENT_REVIEWS).map((r, i) => (
            <ReviewCard key={i} r={r} role={repTab} />
          ))}
        </div>

      </div>

      {/* BOTTOM NAV */}
      <div className="bottom-nav">
        {[
          { id:"home",    icon:"🏠", label:"Home" },
          { id:"cand",    icon:"📋", label:"Candidature" },
          { id:"new",     icon:"＋", label:"Pubblica" },
          { id:"profile", icon:"👤", label:"Profilo" },
        ].map(item => (
          <button key={item.id}
            className={`nav-item${nav === item.id ? " active" : ""}`}
            onClick={() => setNav(item.id)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            {nav === item.id && <div className="nav-dot" />}
          </button>
        ))}
      </div>
    </>
  );
}
