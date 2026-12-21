import React from 'react';
import Portrait from '../components/Portrait.jsx';
import '../styles/admin.css';

function cover(p, c) {
  const a = c[0], b = c[1], d = c[2];
  if (p === 'smock') return `repeating-linear-gradient(90deg, ${a} 0 10px, ${b} 10px 13px, ${a} 13px 20px, ${d} 20px 22px)`;
  if (p === 'sun') return `radial-gradient(circle at 70% 32%, ${d} 0 18%, transparent 18.5%), repeating-linear-gradient(0deg, ${a} 0 14px, ${b} 14px 28px)`;
  if (p === 'dots') return `radial-gradient(${d} 2.5px, transparent 3px) 0 0/16px 16px, ${a}`;
  if (p === 'basket') return `repeating-radial-gradient(circle at 50% 50%, ${a} 0 10px, ${b} 10px 18px, ${d} 18px 22px)`;
  if (p === 'mosque') return `radial-gradient(circle at 50% 108%, ${d} 0 34%, transparent 34.5%), repeating-linear-gradient(90deg, ${a} 0 22px, ${b} 22px 27px)`;
  if (p === 'sirigu') return `linear-gradient(135deg, ${a} 25%, transparent 25%) -14px 0/28px 28px, linear-gradient(225deg, ${a} 25%, transparent 25%) -14px 0/28px 28px, linear-gradient(315deg, ${a} 25%, transparent 25%) 0 0/28px 28px, linear-gradient(45deg, ${a} 25%, ${b} 25%) 0 0/28px 28px`;
  return `repeating-linear-gradient(45deg, transparent 0 8px, ${d} 8px 10px, transparent 10px 18px), repeating-linear-gradient(-45deg, ${a} 0 9px, ${b} 9px 18px)`;
}
const ARTISTS = [
  ['zuwera', 'Zuwera Mahama', 'Simpa', 'Tamale', 3, '48,200', ['#C84F28', '#16132E', '#E8A93A'], '#6B3E26', 'wrap', '#2C2753'],
  ['bayor', 'Bayor Dery', 'Gyil', 'Lawra', 8, '31,750', ['#8A4B2A', '#16132E', '#F4E9D8'], '#4E2C1C', 'cap', '#3A2A22'],
  ['akolgo', 'Akolgo Ayine', 'Kologo', 'Bolgatanga', 7, '27,300', ['#2E6F6A', '#16132E', '#E8A93A'], '#5A3420', 'cap', '#1E3B3A'],
  ['wumpini', 'Wumpini Voices', 'Northern Gospel', 'Tamale', 2, '22,900', ['#3A3470', '#16132E', '#E8A93A'], '#6B3E26', 'wrap', '#2C2753'],
  ['nadaa', 'Nadaa Yakubu', 'Northern Hip-hop', 'Tamale', 3, '54,100', ['#1F1B3A', '#C84F28', '#E8A93A'], '#5A3420', 'none', '#3B1F24'],
  ['sangbana', 'Sangbana Drum Collective', 'Damba & Lunsi', 'Yendi', 2, '15,600', ['#16132E', '#C84F28', '#F4E9D8'], '#4E2C1C', 'cap', '#3A1E1A'],
  ['asibi', 'Asibi Atinga', 'Afro-Sahel Fusion', 'Bawku', 3, '39,800', ['#B8432A', '#2C2753', '#E8A93A'], '#6B3E26', 'wrap', '#26304A'],
  ['issah', 'Issah Bandoh', 'Northern Highlife', 'Nalerigu', 2, '18,250', ['#E8A93A', '#5A2E1E', '#F4E9D8'], '#4E2C1C', 'cap', '#3A2E1A']
].map(r => ({ id: r[0], name: r[1], genre: r[2], town: r[3], songs: r[4], listeners: r[5], raw: { id: r[0], name: r[1], c: r[6], skin: r[7], hat: r[8], bg: r[9] } }));
const AP = [
  { id: 'app1', name: 'Salamatu Iddrisu', meta: 'Simpa · Savelugu · applied 2 days ago', idState: 'Checked', rights: 'Self-owned masters', raw: { id: 'app1', name: 'Salamatu Iddrisu', c: ['#4E7A52', '#16132E', '#E8A93A'], skin: '#5A3420', hat: 'wrap', bg: '#22362A' } },
  { id: 'app2', name: 'Kuubeterzie Band', meta: 'Bawa · Jirapa · applied 4 days ago', idState: 'Checked', rights: 'Label letter attached', raw: { id: 'app2', name: 'Kuubeterzie Band', c: ['#8A4B2A', '#16132E', '#E8A93A'], skin: '#4E2C1C', hat: 'cap', bg: '#3A2A22' } },
  { id: 'app3', name: 'Ayamga Peter', meta: 'Kologo · Navrongo · applied 6 days ago', idState: 'Pending', rights: 'Missing', raw: { id: 'app3', name: 'Ayamga Peter', c: ['#2E6F6A', '#16132E', '#F4E9D8'], skin: '#6B3E26', hat: 'cap', bg: '#1E3B3A' } }
];
const QUEUE = [
  { id: 'q0', type: 'Album', title: 'Sahel Sessions', artist: 'Asibi Atinga', genre: 'Afro-Sahel Fusion', lang: 'Kusaal', dur: '7 tracks · 28:44', age: '5 hours ago', p: 'sun', c: ['#B8432A', '#2C2753', '#E8A93A'], flag: 'Check rights', master: 'Artist (tracks 1 to 4, 6, 7), Demo Beats Bawku (track 5)', writers: 'Set per track, see tracklist', docs: 'Beat licence for track 5 (unsigned)', warn: 'Track 5 uses a producer-owned beat. The licence is attached but not signed.',
    tracks: [['Morning in Bawku', '3:52', 'ok'], ['Sahel Sun (Live)', '4:21', 'ok'], ['Kusaal Lullaby', '3:10', 'ok'], ['Market Bells', '4:05', 'ok'], ['Desert Drive', '3:48', 'warn'], ['Harmattan Haze', '4:36', 'ok'], ['Homecoming', '4:52', 'ok']] },
  { id: 'q1', type: 'Single', title: 'Outdooring Song', artist: 'Zuwera Mahama', genre: 'Simpa', lang: 'Dagbani', dur: '3:48', age: '2 hours ago', p: 'basket', c: ['#C84F28', '#16132E', '#E8A93A'], flag: 'Ready', master: 'Artist (self-owned)', writers: 'Zuwera Mahama (100%)', docs: 'None needed', warn: '' },
  { id: 'q2', type: 'Single', title: 'Wa Market Gyil', artist: 'Bayor Dery', genre: 'Gyil', lang: 'Instrumental', dur: '5:02', age: '1 day ago', p: 'mosque', c: ['#8A4B2A', '#C98A4B', '#F4E9D8'], flag: 'Ready', master: 'Artist (self-owned)', writers: 'Traditional, arranged by Bayor Dery (100%)', docs: 'Arrangement note', warn: '' },
  { id: 'q3', type: 'Single', title: 'City Lights (feat. Asibi Atinga)', artist: 'Nadaa Yakubu', genre: 'Northern Hip-hop', lang: 'Dagbani · Kusaal', dur: '3:12', age: '2 days ago', p: 'weave', c: ['#1F1B3A', '#C84F28', '#E8A93A'], flag: 'Check rights', master: 'Demo Beats Kalpohin (producer)', writers: 'N. Yakubu (50%), A. Atinga (30%), producer (20%)', docs: 'Split sheet (unsigned)', warn: 'Split sheet is not signed by the producer. Featured artist consent not attached.' },
  { id: 'q4', type: 'Single', title: 'Harvest Praise', artist: 'Wumpini Voices', genre: 'Northern Gospel', lang: 'Dagbani', dur: '4:30', age: '3 days ago', p: 'dots', c: ['#3A3470', '#E8A93A', '#F4E9D8'], flag: 'Audio issue', master: 'Choir association', writers: 'Choir (100%)', docs: 'Association letter', warn: 'Automated check: audio clips (distortion) at 2:14 to 2:20.' }
];
const USERS = [
  ['Abdul-Rahim M.', 'LST-20418', '024 ••• ••67', 'Premium', '12 Mar 2026', 'Active'],
  ['Fatima S.', 'LST-20512', 'f•••@gmail.com', 'Free', '2 Apr 2026', 'Active'],
  ['Mary K.', 'LST-21007', '020 ••• ••14', 'Premium', '18 May 2026', 'Grace period'],
  ['Fuseini A.', 'LST-21388', '055 ••• ••02', 'Premium', '30 Jun 2026', 'Payment failed'],
  ['Comfort A.', 'LST-22019', '024 ••• ••88', 'Free', '4 Aug 2026', 'Active'],
  ['Ibrahim S.', 'LST-22540', 'i•••@yahoo.com', 'Premium', '9 Sep 2026', 'Active'],
  ['Unknown device', 'LST-23101', '059 ••• ••40', 'Free', '19 Dec 2026', 'Flagged'],
  ['Rahinatu Y.', 'LST-23177', '024 ••• ••21', 'Free', '20 Dec 2026', 'Active']
];
const TXS = [
  ['21 Dec, 08:14', 'NM-DEMO-50812', 'Rahinatu Y.', 'MTN MoMo', '10.00', 'confirmed', 'Verified signature'],
  ['21 Dec, 07:52', 'NM-DEMO-50809', 'Comfort A.', 'Telecel Cash', '100.00', 'pending', 'Waiting for approval'],
  ['21 Dec, 07:31', 'NM-DEMO-50801', 'Fuseini A.', 'MTN MoMo', '10.00', 'failed', 'Insufficient balance'],
  ['20 Dec, 22:05', 'NM-DEMO-50766', 'Ibrahim S.', 'Card', '100.00', 'confirmed', 'Verified signature'],
  ['20 Dec, 19:40', 'NM-DEMO-50731', 'Unknown device', 'Card', '10.00', 'flagged', '6 cards tried in 10 min'],
  ['20 Dec, 16:12', 'NM-DEMO-50702', 'Fatima S.', 'AirtelTigo Money', '10.00', 'refunded', 'Refund confirmed'],
  ['20 Dec, 11:03', 'NM-DEMO-50655', 'Mary K.', 'MTN MoMo', '10.00', 'confirmed', 'Verified signature'],
  ['19 Dec, 21:48', 'NM-DEMO-50610', 'Abdul-Rahim M.', 'MTN MoMo', '10.00', 'confirmed', 'Verified signature']
];
const TXS_STYLE = { confirmed: ['Confirmed', 'rgba(94,140,97,0.2)', '#9DCC9F'], pending: ['Pending', 'rgba(232,169,58,0.15)', '#E8A93A'], failed: ['Failed', 'rgba(200,79,40,0.18)', '#FFB59C'], refunded: ['Refunded', 'rgba(244,233,216,0.1)', '#CFC9E6'], flagged: ['Flagged', 'rgba(200,79,40,0.28)', '#FFB59C'] };
const SUBS = [96, 112, 104, 131, 148, 139, 162, 188, 205, 236, 251, 310];
const ROLES = {
  super: { label: 'Super admin', scope: 'Full access. Sensitive actions are logged.', nav: ['overview', 'review', 'artists', 'users', 'catalogue', 'subs', 'payments', 'reports', 'roles'] },
  mod: { label: 'Content moderator', scope: 'Music, artists and catalogue. No payment data.', nav: ['overview', 'review', 'artists', 'catalogue', 'reports'] },
  fin: { label: 'Finance', scope: 'Subscriptions and payments. Cannot publish music.', nav: ['overview', 'subs', 'payments'] }
};

class AdminConsole extends React.Component {
  render() {
    const V = this.renderVals();
    return (
      <>
<div className="ad" style={{ minHeight: "100vh", background: "#121026", color: "#F4E9D8", fontFamily: "Inter, system-ui, sans-serif", display: "flex", flexDirection: "column" }}>

<div className="demo-bar" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px", padding: "8px 20px", background: "#0A0918", borderBottom: "1px solid rgba(244,233,216,0.08)", fontSize: "12px" }}>
<span style={{ fontWeight: "700", letterSpacing: "0.08em", color: "#16132E", background: "#E8A93A", padding: "3px 8px", borderRadius: "4px" }}>PROTOTYPE</span>
<span className="demo-note" style={{ color: "#A59FC4", flex: "1", minWidth: "200px" }}>Users, payments and statistics are fictional demonstration data.</span>
<span style={{ color: "#A59FC4" }}>Signed in as</span>
<div style={{ display: "flex", gap: "4px", background: "#1C1939", padding: "3px", borderRadius: "8px" }}>
{(V.roleBtns || []).map((r, $index) => (<React.Fragment key={$index}>
<button onClick={r.pick} aria-pressed={r.on} style={{ border: "0", cursor: "pointer", padding: "6px 10px", borderRadius: "6px", font: "inherit", fontSize: "12px", fontWeight: "600", background: r.bg, color: r.fg }}>{r.label}</button>
</React.Fragment>))}
</div>
<a href="#/" style={{ color: "#F4E9D8", textDecoration: "none", padding: "6px 10px", border: "1px solid rgba(244,233,216,0.2)", borderRadius: "6px", fontWeight: "600" }}>Listener app</a>
<a href="#/studio" style={{ color: "#F4E9D8", textDecoration: "none", padding: "6px 10px", border: "1px solid rgba(244,233,216,0.2)", borderRadius: "6px", fontWeight: "600" }}>Artist Studio</a>
</div>

<div style={{ display: "flex", flexWrap: "wrap", flex: "1" }}>
<aside className="ad-side" style={{ width: "248px", flexShrink: "0", padding: "22px 14px", borderRight: "1px solid rgba(244,233,216,0.07)", background: "#0E0C20", display: "flex", flexDirection: "column", gap: "18px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px" }}>
<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#C84F28"></rect><circle cx="29" cy="11" r="4" fill="#E8A93A"></circle><rect x="8" y="17" width="3.2" height="15" rx="1.6" fill="#F4E9D8"></rect><rect x="13.6" y="13" width="3.2" height="19" rx="1.6" fill="#F4E9D8"></rect><rect x="19.2" y="19" width="3.2" height="13" rx="1.6" fill="#F4E9D8"></rect><rect x="24.8" y="22" width="3.2" height="10" rx="1.6" fill="#F4E9D8"></rect><rect x="30.4" y="25" width="3.2" height="7" rx="1.6" fill="#F4E9D8"></rect></svg>
<div><div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "800", fontSize: "15px" }}>NORTHERN MUSIC</div><div style={{ fontSize: "12px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.1em" }}>ADMIN CONSOLE</div></div>
</div>
<nav className="side-nav" aria-label="Admin" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
{(V.navItems || []).map((n, $index) => (<React.Fragment key={$index}>
<button className="ad-nav" onClick={n.go} aria-current={n.current} disabled={n.locked} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "10px 12px", border: "0", borderRadius: "10px", cursor: "pointer", font: "inherit", fontSize: "14px", fontWeight: "600", textAlign: "left", background: n.bg, color: n.fg, opacity: n.opacity }}><span>{n.label}</span>{n.hasBadge && (<><span style={{ fontSize: "11px", fontWeight: "700", padding: "2px 7px", borderRadius: "999px", background: n.badgeBg, color: "#16132E" }}>{n.badge}</span></>)}{n.locked && (<><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-label="No access"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg></>)}</button>
</React.Fragment>))}
</nav>
<div className="side-note" style={{ marginTop: "auto", padding: "12px", borderRadius: "12px", background: "#1C1939", fontSize: "12px", color: "#A59FC4", lineHeight: "1.6" }}>Role: <strong style={{ color: "#F4E9D8" }}>{V.roleName}</strong><br />{V.roleScope}</div>
</aside>

<main className="ad-main" style={{ flex: "999 1 560px", minWidth: "0", padding: "26px 34px 48px" }}>
<div style={{ marginBottom: "22px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.06em" }}>{V.kicker}</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "34px", margin: "4px 0 0" }}>{V.title}</h1>
</div>

{/* OVERVIEW */}
{V.v.overview && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "14px" }}>
{(V.kpis || []).map((k, $index) => (<React.Fragment key={$index}>
<div style={{ padding: "18px", borderRadius: "16px", background: "#1C1939" }}><div style={{ fontSize: "13px", color: "#A59FC4", fontWeight: "600" }}>{k.label}</div><div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "30px", fontWeight: "700", margin: "6px 0 2px", fontVariantNumeric: "tabular-nums" }}>{k.value}</div><div style={{ fontSize: "12px", color: k.subColor, fontWeight: "600" }}>{k.sub}</div></div>
</React.Fragment>))}
</div>
<div className="ad-stack" style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
<section style={{ flex: "3 1 460px", minWidth: "0", padding: "22px", borderRadius: "18px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "19px", margin: "0 0 4px" }}>New Premium subscriptions per week</h2>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "14px" }}>Counted only after the payment provider confirms payment</div>
<div style={{ display: "flex", gap: "10px", height: "220px" }}>
<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", fontSize: "11px", color: "#A59FC4", width: "34px", textAlign: "right", paddingBottom: "22px" }}><span>400</span><span>200</span><span>0</span></div>
<div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column" }}>
<div style={{ position: "relative", flex: "1", borderBottom: "1px solid rgba(244,233,216,0.25)" }}>
<div style={{ position: "absolute", left: "0", right: "0", top: "50%", borderTop: "1px dashed rgba(244,233,216,0.08)" }}></div>
<div style={{ position: "absolute", top: "0", right: "0", bottom: "0", left: "0", display: "flex", alignItems: "flex-end", gap: "6px" }}>
{(V.subBars || []).map((b, $index) => (<React.Fragment key={$index}>
<button className="ad-bar" onMouseEnter={b.hover} onFocus={b.hover} onMouseLeave={V.clearHover} aria-label={b.aria} style={{ flex: "1", minWidth: "0", height: "100%", border: "0", padding: "0", background: "transparent", cursor: "default", display: "flex", alignItems: "flex-end" }}><span style={{ display: "block", width: "100%", height: `${b.h}%`, borderRadius: "4px 4px 0 0", background: b.color }}></span></button>
</React.Fragment>))}
</div>
{V.subTip.on && (<><div role="status" style={{ position: "absolute", top: "-6px", left: `${V.subTip.left}%`, transform: "translateX(-50%)", padding: "8px 12px", borderRadius: "10px", background: "#F4E9D8", color: "#16132E", fontSize: "12px", whiteSpace: "nowrap", pointerEvents: "none" }}><strong style={{ fontSize: "14px" }}>{V.subTip.value}</strong> new subscribers · {V.subTip.label}</div></>)}
</div>
<div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#A59FC4", paddingTop: "8px" }}><span>Week of 5 Oct</span><span>Week of 14 Dec</span></div>
</div>
</div>
</section>
<section style={{ flex: "2 1 300px", minWidth: "0", padding: "22px", borderRadius: "18px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "19px", margin: "0 0 14px" }}>Needs attention</h2>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
{(V.alerts || []).map((a, $index) => (<React.Fragment key={$index}>
<button onClick={a.go} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "12px", borderRadius: "12px", border: "0", background: "#16132E", color: "#F4E9D8", font: "inherit", textAlign: "left", cursor: "pointer" }}>
<span style={{ fontSize: "11px", fontWeight: "700", padding: "3px 8px", borderRadius: "999px", whiteSpace: "nowrap", background: a.bg, color: a.fg }}>{a.level}</span>
<span style={{ fontSize: "14px", lineHeight: "1.45" }}>{a.text}</span>
</button>
</React.Fragment>))}
</div>
</section>
</div>
</div>
</>)}

{/* REVIEW QUEUE */}
{V.v.review && (<>
<div className="ad-stack" style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
<section style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
{V.queueEmpty && (<>
<div style={{ textAlign: "center", padding: "40px 20px", borderRadius: "18px", border: "1px dashed rgba(244,233,216,0.22)" }}><h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 6px" }}>Queue is clear</h2><p style={{ margin: "0", color: "#CFC9E6", fontSize: "14px" }}>New submissions from artists will appear here.</p></div>
</>)}
{(V.queue || []).map((q, $index) => (<React.Fragment key={$index}>
<button onClick={q.pick} aria-pressed={q.on} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", borderRadius: "14px", border: `1px solid ${q.border}`, background: "#1C1939", color: "#F4E9D8", font: "inherit", textAlign: "left", cursor: "pointer" }}>
<span style={{ width: "48px", height: "48px", borderRadius: "8px", flexShrink: "0", background: q.cover }}></span>
<span style={{ flex: "1", minWidth: "0" }}><span style={{ display: "block", fontWeight: "700", fontSize: "14px" }}>{q.title}</span><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>{q.type} · {q.artist} · {q.age}</span></span>
<span style={{ fontSize: "11px", fontWeight: "700", padding: "3px 8px", borderRadius: "999px", background: q.flagBg, color: q.flagFg, whiteSpace: "nowrap" }}>{q.flag}</span>
</button>
</React.Fragment>))}
</section>
{V.hasSel && (<>
<section style={{ flex: "2 1 460px", minWidth: "0", padding: "24px", borderRadius: "18px", background: "#1C1939" }}>
<div className="ad-stack" style={{ display: "flex", gap: "20px", alignItems: "flex-start", marginBottom: "18px" }}>
<div style={{ width: "140px", height: "140px", borderRadius: "14px", flexShrink: "0", background: V.sel.cover }}></div>
<div style={{ flex: "1", minWidth: "0" }}>
<div style={{ fontSize: "12px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.06em" }}>{V.sel.typeUpper} · SUBMITTED {V.sel.age}</div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "28px", margin: "4px 0 4px" }}>{V.sel.title}</h2>
<div style={{ color: "#CFC9E6", fontSize: "14px" }}>{V.sel.artist} · {V.sel.genre} · {V.sel.lang} · {V.sel.dur}</div>
<button onClick={V.listen} style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "8px", height: "40px", padding: "0 16px", borderRadius: "20px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#16132E"></path></svg>Listen to master</button>
</div>
</div>
{V.sel.isRelease && (<>
<h3 style={{ fontSize: "15px", margin: "0 0 10px" }}>Tracklist</h3>
<div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "8px" }}>
{(V.sel.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<div className="ad-tl" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px 12px", borderRadius: "10px", background: "#16132E", fontSize: "14px" }}>
<span style={{ width: "20px", color: "#A59FC4", textAlign: "right" }}>{t.n}</span>
<span style={{ flex: "1", minWidth: "0", fontWeight: "600" }}>{t.title}</span>
<span style={{ color: "#A59FC4", fontVariantNumeric: "tabular-nums" }}>{t.dur}</span>
<span style={{ fontSize: "11px", fontWeight: "700", padding: "3px 8px", borderRadius: "999px", background: t.bg, color: t.fg, whiteSpace: "nowrap" }}>{t.status}</span>
</div>
</React.Fragment>))}
</div>
<p style={{ margin: "0 0 18px", fontSize: "12px", color: "#A59FC4" }}>The release goes live in one piece, once every track passes review.</p>
</>)}
<h3 style={{ fontSize: "15px", margin: "0 0 10px" }}>Review checklist</h3>
<div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "18px" }}>
{(V.sel.checks || []).map((c, $index) => (<React.Fragment key={$index}>
<label style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 12px", borderRadius: "10px", background: "#16132E", fontSize: "14px", cursor: "pointer" }}><input type="checkbox" checked={c.on} onChange={c.toggle} style={{ width: "18px", height: "18px", accentColor: "#4E7A52" }} />{c.label}</label>
</React.Fragment>))}
</div>
<h3 style={{ fontSize: "15px", margin: "0 0 10px" }}>Rights declared</h3>
<div style={{ padding: "14px", borderRadius: "12px", background: "#16132E", fontSize: "14px", lineHeight: "1.7", marginBottom: "18px" }}>
<div><span style={{ color: "#A59FC4" }}>Master owner:</span> {V.sel.master}</div>
<div><span style={{ color: "#A59FC4" }}>Writers:</span> {V.sel.writers}</div>
<div><span style={{ color: "#A59FC4" }}>Documents:</span> {V.sel.docs}</div>
{V.sel.hasWarn && (<><div style={{ marginTop: "8px", color: "#FFB59C" }}>{V.sel.warn}</div></>)}
</div>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginBottom: "14px" }}>Note to the artist (required for changes or rejection)<textarea value={V.note} onChange={V.setNote} rows="3" placeholder="Explain what needs to change" style={{ padding: "10px 12px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400", resize: "vertical" }} /></label>
{V.hasRevErr && (<><div role="alert" style={{ padding: "10px 14px", marginBottom: "14px", borderRadius: "10px", background: "rgba(200,79,40,0.15)", border: "1px solid rgba(200,79,40,0.5)", color: "#FFB59C", fontSize: "14px" }}>{V.revErr}</div></>)}
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
<button onClick={V.approve} disabled={V.cantModerate} style={{ height: "46px", padding: "0 22px", borderRadius: "23px", border: "0", background: "#4E7A52", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer", opacity: V.modOpacity }}>Approve and publish</button>
<button onClick={V.requestChanges} disabled={V.cantModerate} style={{ height: "46px", padding: "0 20px", borderRadius: "23px", border: "1px solid rgba(232,169,58,0.6)", background: "transparent", color: "#E8A93A", font: "inherit", fontWeight: "700", cursor: "pointer", opacity: V.modOpacity }}>Request changes</button>
<button onClick={V.reject} disabled={V.cantModerate} style={{ height: "46px", padding: "0 20px", borderRadius: "23px", border: "1px solid rgba(240,122,82,0.6)", background: "transparent", color: "#F07A52", font: "inherit", fontWeight: "700", cursor: "pointer", opacity: V.modOpacity }}>Reject</button>
</div>
<p style={{ margin: "12px 0 0", fontSize: "12px", color: "#A59FC4" }}>Every decision is recorded in the audit log with your name and the time.</p>
</section>
</>)}
</div>
</>)}

{/* ARTISTS */}
{V.v.artists && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Applications</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}>
{(V.apps || []).map((a, $index) => (<React.Fragment key={$index}>
<div style={{ padding: "18px", borderRadius: "16px", background: "#1C1939", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px" }}><Portrait artist={a.raw} size="52" /><div><div style={{ fontWeight: "700" }}>{a.name}</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>{a.meta}</div></div></div>
<div style={{ fontSize: "13px", color: "#CFC9E6", lineHeight: "1.6" }}>ID: {a.id} · Rights proof: {a.rights}</div>
{a.pending && (<>
<div style={{ display: "flex", gap: "8px" }}><button onClick={a.verify} style={{ flex: "1", height: "40px", borderRadius: "20px", border: "0", background: "#4E7A52", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Verify</button><button onClick={a.ask} style={{ flex: "1", height: "40px", borderRadius: "20px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Ask for more</button></div>
</>)}
{a.done && (<><div style={{ fontSize: "13px", fontWeight: "700", color: a.doneColor }}>{a.doneLabel}</div></>)}
</div>
</React.Fragment>))}
</div>
</section>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Verified artists</h2>
<div style={{ overflowX: "auto", borderRadius: "16px", background: "#1C1939" }}>
<table className="ad-t" style={{ minWidth: "720px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "30%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Artist</th>
<th scope="col" style={{ width: "18%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Genre</th>
<th scope="col" style={{ width: "16%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Hometown</th>
<th scope="col" style={{ width: "12%", textAlign: "right", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Live songs</th>
<th scope="col" style={{ width: "14%", textAlign: "right", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Monthly listeners</th>
<th scope="col" style={{ width: "10%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Payout</th>
</tr></thead>
<tbody>
{(V.artists || []).map((a, $index) => (<React.Fragment key={$index}>
<tr className="ad-row"><th scope="row" style={{ textAlign: "left", padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontWeight: "600" }}><span style={{ display: "flex", alignItems: "center", gap: "10px" }}><Portrait artist={a.raw} size="34" />{a.name}</span></th><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{a.genre}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{a.town}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{a.songs}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{a.listeners}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}><span style={{ fontSize: "12px", fontWeight: "700", color: a.payColor }}>{a.pay}</span></td></tr>
</React.Fragment>))}
</tbody>
</table>
</div>
</section>
</div>
</>)}

{/* USERS */}
{V.v.users && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
<label style={{ flex: "1 1 280px", display: "flex", alignItems: "center", gap: "10px", height: "46px", padding: "0 14px", borderRadius: "12px", background: "#1C1939", border: "1px solid rgba(244,233,216,0.12)" }}><span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Search listeners</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A59FC4" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg><input value={V.uq} onChange={V.setUq} placeholder="Search by name, phone ending or account ID" style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", color: "#F4E9D8", font: "inherit", outline: "none" }} /></label>
<div role="radiogroup" aria-label="Plan filter" style={{ display: "flex", gap: "4px", padding: "4px", borderRadius: "12px", background: "#1C1939" }}>
{(V.planFilters || []).map((f, $index) => (<React.Fragment key={$index}><button role="radio" aria-checked={f.on} onClick={f.pick} style={{ height: "38px", padding: "0 14px", border: "0", borderRadius: "9px", background: f.bg, color: f.fg, font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{f.label}</button></React.Fragment>))}
</div>
</div>
{V.hasUsers && (<>
<div style={{ overflowX: "auto", borderRadius: "16px", background: "#1C1939" }}>
<table className="ad-t" style={{ minWidth: "820px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "22%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Listener</th>
<th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Account ID</th>
<th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Contact</th>
<th scope="col" style={{ width: "12%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Plan</th>
<th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Joined</th>
<th scope="col" style={{ width: "12%", textAlign: "left", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Status</th>
<th scope="col" style={{ width: "12%", textAlign: "right", padding: "12px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Action</th>
</tr></thead>
<tbody>
{(V.users || []).map((u, $index) => (<React.Fragment key={$index}>
<tr className="ad-row"><th scope="row" style={{ textAlign: "left", padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontWeight: "600" }}>{u.name}</th><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontFamily: "ui-monospace, monospace", fontSize: "13px", color: "#CFC9E6" }}>{u.id}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{u.contact}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}><span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 8px", borderRadius: "999px", background: u.planBg, color: u.planFg }}>{u.plan}</span></td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{u.joined}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: u.statusColor, fontWeight: "600" }}>{u.status}</td><td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right" }}><button onClick={u.act} style={{ height: "34px", padding: "0 12px", borderRadius: "17px", border: "1px solid rgba(244,233,216,0.25)", background: "transparent", color: "#F4E9D8", font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{u.actLabel}</button></td></tr>
</React.Fragment>))}
</tbody>
</table>
</div>
</>)}
{V.noUsers && (<><div style={{ textAlign: "center", padding: "40px 20px", borderRadius: "16px", border: "1px dashed rgba(244,233,216,0.22)", color: "#CFC9E6" }}>No listeners match “{V.uq}”.</div></>)}
<p style={{ margin: "0", fontSize: "12px", color: "#A59FC4" }}>Phone numbers and emails are masked. Viewing the full contact is logged and needs a support reason.</p>
</div>
</>)}

{/* CATALOGUE */}
{V.v.catalogue && (<>
<div className="ad-stack" style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
<section style={{ flex: "1 1 340px", minWidth: "0", padding: "22px", borderRadius: "18px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 14px" }}>Genres</h2>
<div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "14px" }}>
{(V.genres || []).map((g, $index) => (<React.Fragment key={$index}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px 10px", borderRadius: "10px", background: "#16132E" }}><span style={{ width: "34px", height: "34px", borderRadius: "8px", background: g.cover }}></span><span style={{ flex: "1", fontWeight: "600", fontSize: "14px" }}>{g.name}</span><span style={{ fontSize: "12px", color: "#A59FC4" }}>{g.count} songs</span></div>
</React.Fragment>))}
</div>
<form onSubmit={V.addGenre} style={{ display: "flex", gap: "8px" }}><label style={{ flex: "1" }}><span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>New genre name</span><input value={V.newGenre} onChange={V.setNewGenre} placeholder="Add a genre, e.g. Takai" style={{ width: "100%", height: "42px", padding: "0 12px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit" }} /></label><button type="submit" style={{ height: "42px", padding: "0 16px", borderRadius: "21px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Add</button></form>
</section>
<section style={{ flex: "1 1 340px", minWidth: "0", padding: "22px", borderRadius: "18px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 4px" }}>Curated playlists</h2>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "14px" }}>Featured playlists appear on the listener home page</div>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
{(V.pls || []).map((p, $index) => (<React.Fragment key={$index}>
<label style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px 10px", borderRadius: "10px", background: "#16132E", cursor: "pointer" }}><span style={{ width: "40px", height: "40px", borderRadius: "8px", background: p.cover }}></span><span style={{ flex: "1", minWidth: "0" }}><span style={{ display: "block", fontWeight: "600", fontSize: "14px" }}>{p.name}</span><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>{p.count} songs · updated {p.updated}</span></span><span style={{ fontSize: "12px", color: "#CFC9E6" }}>Featured</span><input type="checkbox" checked={p.featured} onChange={p.toggle} style={{ width: "20px", height: "20px", accentColor: "#E8A93A" }} /></label>
</React.Fragment>))}
</div>
</section>
</div>
</>)}

{/* SUBSCRIPTIONS */}
{V.v.subs && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" }}>
<div style={{ padding: "22px", borderRadius: "18px", background: "#1C1939", border: "1px solid rgba(244,233,216,0.08)" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontWeight: "700", fontSize: "17px" }}>Premium monthly</span><span style={{ fontSize: "12px", fontWeight: "700", color: "#E8A93A" }}>PROPOSED PRICE</span></div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "36px", fontWeight: "800", margin: "8px 0" }}>GH₵10</div>
<div style={{ fontSize: "14px", color: "#CFC9E6", lineHeight: "1.7" }}>2,318 active · 4.1% cancelled last month</div>
</div>
<div style={{ padding: "22px", borderRadius: "18px", background: "#1C1939", border: "1px solid rgba(244,233,216,0.08)" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontWeight: "700", fontSize: "17px" }}>Premium annual</span><span style={{ fontSize: "12px", fontWeight: "700", color: "#E8A93A" }}>PROPOSED PRICE</span></div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "36px", fontWeight: "800", margin: "8px 0" }}>GH₵100</div>
<div style={{ fontSize: "14px", color: "#CFC9E6", lineHeight: "1.7" }}>629 active · 38 renew in the next 30 days</div>
</div>
<div style={{ padding: "22px", borderRadius: "18px", background: "#2A2340", border: "1px solid rgba(232,169,58,0.4)" }}>
<div style={{ fontWeight: "700", fontSize: "17px", marginBottom: "8px" }}>Prices are configurable</div>
<div style={{ fontSize: "14px", color: "#CFC9E6", lineHeight: "1.6" }}>Plan prices live in settings, not code. Changing them needs Finance approval and only affects new subscriptions and the next renewal after notice.</div>
</div>
</div>
<section style={{ padding: "22px", borderRadius: "18px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Renewals that need attention</h2>
<div style={{ overflowX: "auto" }}>
<table className="ad-t" style={{ minWidth: "680px", fontSize: "14px" }}>
<thead><tr><th scope="col" style={{ width: "24%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Listener</th><th scope="col" style={{ width: "16%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Plan</th><th scope="col" style={{ width: "30%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Issue</th><th scope="col" style={{ width: "30%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>What happens next</th></tr></thead>
<tbody>
<tr className="ad-row"><th scope="row" style={{ textAlign: "left", padding: "12px", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Fuseini A. (demo)</th><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Monthly</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#FFB59C" }}>Renewal failed: insufficient balance</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>Retry in 24 hours, SMS reminder sent</td></tr>
<tr className="ad-row"><th scope="row" style={{ textAlign: "left", padding: "12px", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Mary K. (demo)</th><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Monthly</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#E8A93A" }}>Approval prompt not answered</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>Grace period ends 23 Dec, then back to Free</td></tr>
<tr className="ad-row"><th scope="row" style={{ textAlign: "left", padding: "12px", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Ibrahim S. (demo)</th><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Annual</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>Auto-renew turned off</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>Premium ends 2 Jan 2027</td></tr>
</tbody>
</table>
</div>
</section>
</div>
</>)}

{/* PAYMENTS */}
{V.v.payments && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
{(V.payKpis || []).map((k, $index) => (<React.Fragment key={$index}><div style={{ padding: "16px", borderRadius: "14px", background: "#1C1939" }}><div style={{ fontSize: "13px", color: "#A59FC4", fontWeight: "600" }}>{k.label}</div><div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", fontWeight: "700", marginTop: "4px" }}>{k.value}</div></div></React.Fragment>))}
</div>
<div role="radiogroup" aria-label="Payment status filter" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
{(V.payFilters || []).map((f, $index) => (<React.Fragment key={$index}><button role="radio" aria-checked={f.on} onClick={f.pick} style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: "0", background: f.bg, color: f.fg, font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{f.label}</button></React.Fragment>))}
</div>
<div style={{ overflowX: "auto", borderRadius: "16px", background: "#1C1939" }}>
<table className="ad-t" style={{ minWidth: "900px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "15%", textAlign: "left", padding: "12px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Time</th>
<th scope="col" style={{ width: "16%", textAlign: "left", padding: "12px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Reference</th>
<th scope="col" style={{ width: "15%", textAlign: "left", padding: "12px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Listener</th>
<th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Method</th>
<th scope="col" style={{ width: "10%", textAlign: "right", padding: "12px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Amount</th>
<th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Status</th>
<th scope="col" style={{ width: "16%", textAlign: "left", padding: "12px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Provider callback</th>
</tr></thead>
<tbody>
{(V.txs || []).map((t, $index) => (<React.Fragment key={$index}>
<tr className="ad-row"><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{t.time}</td><th scope="row" style={{ textAlign: "left", padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontFamily: "ui-monospace, monospace", fontSize: "13px", fontWeight: "500" }}>{t.ref}</th><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>{t.user}</td><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{t.method}</td><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>GH₵{t.amount}</td><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}><span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 8px", borderRadius: "999px", background: t.bg, color: t.fg }}>{t.status}</span></td><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontSize: "13px", color: t.cbColor }}>{t.cb}</td></tr>
</React.Fragment>))}
</tbody>
</table>
</div>
<p style={{ margin: "0", fontSize: "12px", color: "#A59FC4" }}>Premium is unlocked only by a signed provider callback that our server verifies, never by the app alone. No card numbers are stored.</p>
</div>
</>)}

{/* REPORTS */}
{V.v.reports && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<section style={{ padding: "22px", borderRadius: "18px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Copyright and takedown requests</h2>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
{(V.claims || []).map((c, $index) => (<React.Fragment key={$index}>
<div className="ad-stack" style={{ display: "flex", gap: "14px", alignItems: "center", padding: "14px", borderRadius: "12px", background: "#16132E" }}>
<div style={{ flex: "1", minWidth: "0" }}><div style={{ fontWeight: "700", fontSize: "14px" }}>{c.title}</div><div style={{ fontSize: "13px", color: "#CFC9E6", marginTop: "3px", lineHeight: "1.5" }}>{c.text}</div></div>
<span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: c.bg, color: c.fg, whiteSpace: "nowrap" }}>{c.status}</span>
{c.open && (<><button onClick={c.hide} style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: "1px solid rgba(240,122,82,0.6)", background: "transparent", color: "#F07A52", font: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap" }}>Hide song while reviewing</button></>)}
</div>
</React.Fragment>))}
</div>
</section>
<section style={{ padding: "22px", borderRadius: "18px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Audit log</h2>
<div style={{ overflowX: "auto" }}>
<table className="ad-t" style={{ minWidth: "680px", fontSize: "13px" }}>
<thead><tr><th scope="col" style={{ width: "18%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Time</th><th scope="col" style={{ width: "20%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Admin</th><th scope="col" style={{ width: "62%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Action</th></tr></thead>
<tbody>
{(V.audit || []).map((a, $index) => (<React.Fragment key={$index}><tr><td style={{ padding: "10px 12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6", whiteSpace: "nowrap" }}>{a.time}</td><td style={{ padding: "10px 12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>{a.who}</td><td style={{ padding: "10px 12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>{a.what}</td></tr></React.Fragment>))}
</tbody>
</table>
</div>
</section>
</div>
</>)}

{/* ROLES */}
{V.v.roles && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", color: "#CFC9E6", maxWidth: "720px", lineHeight: "1.6" }}>Each administrator gets only the access their job needs. Try switching role in the bar at the top to see the menu change.</p>
<div style={{ overflowX: "auto", borderRadius: "16px", background: "#1C1939" }}>
<table className="ad-t" style={{ minWidth: "720px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "28%", textAlign: "left", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Permission</th>
<th scope="col" style={{ width: "18%", textAlign: "center", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Super admin</th>
<th scope="col" style={{ width: "18%", textAlign: "center", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Content moderator</th>
<th scope="col" style={{ width: "18%", textAlign: "center", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Finance</th>
<th scope="col" style={{ width: "18%", textAlign: "center", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Support</th>
</tr></thead>
<tbody>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px 16px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Review and publish music</th><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px 16px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Verify artists</th><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px 16px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>View payments and refunds</th><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>Status only</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px 16px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Change plan prices</th><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>With Finance approval</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px 16px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Suspend listener accounts</th><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px 16px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Manage admin roles</th><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td><td style={{ textAlign: "center", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>No</td></tr>
</tbody>
</table>
</div>
</div>
</>)}
</main>
</div>
{V.hasToast && (<>
<div role="status" className="toast" style={{ position: "fixed", left: "50%", transform: "translateX(-50%)", bottom: "28px", zIndex: "60", padding: "12px 20px", borderRadius: "999px", background: "#F4E9D8", color: "#16132E", fontWeight: "600", fontSize: "14px", boxShadow: "0 12px 30px rgba(0,0,0,0.35)", maxWidth: "90%" }}>{V.toast}</div>
</>)}
</div>
      </>
    );
  }

  constructor(props) {
    super(props);
    this.state = {
      role: 'super', view: 'overview', hover: null, toast: null,
      queue: QUEUE.map(q => Object.assign({}, q, { checks: [false, false, false, false, false] })), sel: 'q0', note: '', revErr: '',
      apps: AP.map(a => Object.assign({}, a, { state: 'pending' })), uq: '', planF: 'all', users: USERS.map(u => ({ name: u[0], id: u[1], contact: u[2], plan: u[3], joined: u[4], status: u[5] })),
      genres: [['Simpa', 'smock', 3], ['Gyil', 'mosque', 2], ['Kologo', 'basket', 3], ['Bawa', 'sun', 1], ['Damba & Lunsi', 'sirigu', 2], ['Northern Gospel', 'dots', 2], ['Northern Hip-hop', 'weave', 3], ['Afro-Sahel Fusion', 'sun', 3], ['Northern Highlife', 'smock', 2]], newGenre: '',
      featured: { fresh: true, afterdark: true, market: true, festival: true, worship: false, strings: false }, payF: 'all',
      claims: [{ title: 'Kobine Steps by Bayor Dery', text: 'A festival committee says the recording includes their unreleased performance. Received 19 Dec.', status: 'open' }, { title: 'Sahel Sun by Asibi Atinga', text: 'Producer claims an unpaid beat licence. Artist uploaded the licence on 15 Dec.', status: 'resolved' }],
      audit: [['21 Dec, 08:02', 'Adwoa (moderator)', 'Approved “Naawuni Tuma” by Wumpini Voices'], ['20 Dec, 17:45', 'Kofi (finance)', 'Issued refund NM-DEMO-50702 (duplicate charge)'], ['20 Dec, 10:12', 'Adwoa (moderator)', 'Requested changes on “Zuwera (Remix)”: producer permission missing'], ['19 Dec, 15:30', 'Super admin', 'Viewed full contact for Fatima S. (reason: support ticket #1182)']]
    };
  }
  componentWillUnmount() { clearTimeout(this.tt); }
  toast(m) { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: null }), 2600); }
  log(what) { const who = ROLES[this.state.role].label; this.setState({ audit: [['21 Dec, now', who, what]].concat(this.state.audit) }); }
  decide(kind) {
    const s = this.state; const q = s.queue.find(x => x.id === s.sel); if (!q) return;
    if (kind !== 'approve' && s.note.trim().length < 10) { this.setState({ revErr: 'Write a short note so the artist knows what to fix (at least 10 characters).' }); return; }
    if (kind === 'approve' && q.checks.some(c => !c)) { this.setState({ revErr: 'Tick every item on the checklist before publishing.' }); return; }
    const rest = s.queue.filter(x => x.id !== q.id);
    this.setState({ queue: rest, sel: rest.length ? rest[0].id : null, note: '', revErr: '' });
    const verb = kind === 'approve' ? 'Approved and published' : kind === 'changes' ? 'Requested changes on' : 'Rejected';
    this.log(verb + ' “' + q.title + '” by ' + q.artist + (kind !== 'approve' ? ': ' + s.note.trim() : ''));
    this.toast(verb + ' “' + q.title + '”. The artist has been notified.');
  }
  renderVals() {
    const s = this.state; const role = ROLES[s.role];
    const navDefs = [['overview', 'Overview'], ['review', 'Review queue'], ['artists', 'Artists'], ['users', 'Listeners'], ['catalogue', 'Genres & playlists'], ['subs', 'Subscriptions'], ['payments', 'Payments'], ['reports', 'Reports & audit log'], ['roles', 'Roles & permissions']];
    const view = role.nav.includes(s.view) ? s.view : 'overview';
    const pendingApps = s.apps.filter(a => a.state === 'pending').length;
    const badges = { review: [s.queue.length, '#E8A93A'], artists: [pendingApps, '#E8A93A'], payments: [1, '#F07A52'], reports: [s.claims.filter(c => c.status === 'open').length, '#F07A52'] };
    const navItems = navDefs.map(([k, label]) => { const ok = role.nav.includes(k); const b = badges[k]; return { label, current: view === k ? 'page' : 'false', locked: !ok, opacity: ok ? 1 : 0.45, bg: view === k ? '#2C2753' : 'transparent', fg: view === k ? '#F4E9D8' : '#CFC9E6', hasBadge: ok && !!b && b[0] > 0, badge: b ? b[0] : 0, badgeBg: b ? b[1] : '#E8A93A', go: () => ok && this.setState({ view: k, revErr: '' }) }; });
    const v = {}; navDefs.forEach(([k]) => { v[k] = view === k; });
    const titles = { overview: ['PLATFORM', 'Platform overview'], review: ['MODERATION', 'Review queue'], artists: ['ARTISTS', 'Artists and applications'], users: ['LISTENERS', 'Listener accounts'], catalogue: ['CATALOGUE', 'Genres and playlists'], subs: ['REVENUE', 'Subscriptions'], payments: ['REVENUE', 'Payments'], reports: ['TRUST & SAFETY', 'Reports and audit log'], roles: ['ACCESS', 'Roles and permissions'] };

    const kpis = [
      { label: 'Registered listeners', value: '18,640', sub: '+1,204 this month', subColor: '#9DCC9F' },
      { label: 'Active Premium', value: '2,947', sub: '15.8% of listeners', subColor: '#CFC9E6' },
      { label: 'Eligible streams (Nov)', value: '1.20M', sub: '+18% vs October', subColor: '#9DCC9F' },
      { label: 'Live songs', value: '412', sub: 'from 96 verified artists', subColor: '#CFC9E6' },
      { label: 'Awaiting review', value: String(s.queue.length), sub: 'Oldest 3 days', subColor: '#E8A93A' }
    ];
    const subBars = SUBS.map((x, i) => ({ h: (x / 400 * 100).toFixed(1), color: s.hover === i ? '#F4936F' : '#E8673E', aria: 'Week ' + (i + 1) + ': ' + x + ' new subscribers', hover: () => this.setState({ hover: i }) }));
    const weekLabel = (i) => { const d = new Date(2026, 9, 5); d.setDate(d.getDate() + i * 7); return 'week of ' + d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]; };
    const subTip = s.hover != null ? { on: true, left: Math.min(86, Math.max(14, ((s.hover + 0.5) / SUBS.length) * 100)).toFixed(1), value: SUBS[s.hover], label: weekLabel(s.hover) } : { on: false, left: '0', value: '', label: '' };
    const can = (k) => role.nav.includes(k);
    const alerts = [
      { level: 'URGENT', bg: 'rgba(200,79,40,0.25)', fg: '#FFB59C', text: 'Possible card testing: 6 cards tried from one device in 10 minutes', k: 'payments' },
      { level: 'RIGHTS', bg: 'rgba(200,79,40,0.18)', fg: '#FFB59C', text: 'New takedown request for “Kobine Steps”', k: 'reports' },
      { level: 'QUEUE', bg: 'rgba(232,169,58,0.15)', fg: '#E8A93A', text: s.queue.length + ' releases waiting for review, including 1 album', k: 'review' },
      { level: 'ARTISTS', bg: 'rgba(232,169,58,0.15)', fg: '#E8A93A', text: pendingApps + ' artist applications to verify', k: 'artists' }
    ].filter(a => can(a.k)).map(a => Object.assign(a, { go: () => this.setState({ view: a.k }) }));

    const selQ = s.queue.find(x => x.id === s.sel);
    const checkLabels = [selQ && selQ.tracks ? 'Audio quality is acceptable on every track' : 'Audio quality is acceptable (no clipping or long silence)', 'Artwork meets the rules and matches the release', 'Title, artist and language are correct', 'Music is from Northern Ghana (catalogue rule)', selQ && selQ.tracks ? 'Rights-holders and documents are complete for every track' : 'Rights-holders and documents are complete'];
    const sel = selQ ? { type: selQ.type, typeUpper: selQ.type.toUpperCase(), isRelease: !!selQ.tracks, tracks: (selQ.tracks || []).map((t, i) => ({ n: i + 1, title: t[0], dur: t[1], status: t[2] === 'ok' ? 'Rights complete' : 'Licence not signed', bg: t[2] === 'ok' ? 'rgba(94,140,97,0.2)' : 'rgba(200,79,40,0.2)', fg: t[2] === 'ok' ? '#9DCC9F' : '#FFB59C' })), title: selQ.title, artist: selQ.artist, genre: selQ.genre, lang: selQ.lang, dur: selQ.dur, age: selQ.age.toUpperCase(), cover: cover(selQ.p, selQ.c), master: selQ.master, writers: selQ.writers, docs: selQ.docs, hasWarn: !!selQ.warn, warn: selQ.warn,
      checks: checkLabels.map((label, i) => ({ label, on: selQ.checks[i], toggle: () => this.setState({ revErr: '', queue: s.queue.map(x => x.id === selQ.id ? Object.assign({}, x, { checks: x.checks.map((c, j) => j === i ? !c : c) }) : x) }) })) } : {};
    const queue = s.queue.map(q => ({ type: q.type, title: q.title, artist: q.artist, age: q.age, cover: cover(q.p, q.c), flag: q.flag, flagBg: q.flag === 'Ready' ? 'rgba(94,140,97,0.2)' : 'rgba(200,79,40,0.2)', flagFg: q.flag === 'Ready' ? '#9DCC9F' : '#FFB59C', on: s.sel === q.id, border: s.sel === q.id ? '#E8A93A' : 'transparent', pick: () => this.setState({ sel: q.id, note: '', revErr: '' }) }));
    const canMod = s.role !== 'fin';

    const apps = s.apps.map(a => ({ name: a.name, meta: a.meta, id: a.idState, rights: a.rights, raw: a.raw, pending: a.state === 'pending', done: a.state !== 'pending', doneLabel: a.state === 'verified' ? 'Verified. Artist notified.' : 'More information requested', doneColor: a.state === 'verified' ? '#9DCC9F' : '#E8A93A',
      verify: () => { if (a.rights === 'Missing') { this.toast('Cannot verify: rights proof is missing. Ask for more information.'); return; } this.setState({ apps: s.apps.map(x => x.id === a.id ? Object.assign({}, x, { state: 'verified' }) : x) }); this.log('Verified artist ' + a.name); this.toast(a.name + ' verified'); },
      ask: () => { this.setState({ apps: s.apps.map(x => x.id === a.id ? Object.assign({}, x, { state: 'asked' }) : x) }); this.log('Asked ' + a.name + ' for more information'); } }));
    const artists = ARTISTS.map(a => ({ name: a.name + ' (demo)', genre: a.genre, town: a.town, songs: a.songs, listeners: a.listeners, raw: a.raw, pay: a.id === 'issah' ? 'Not set' : 'Set up', payColor: a.id === 'issah' ? '#E8A93A' : '#9DCC9F' }));

    const uq = s.uq.trim().toLowerCase();
    const users = s.users.filter(u => (s.planF === 'all' || u.plan.toLowerCase() === s.planF) && (!uq || (u.name + ' ' + u.id + ' ' + u.contact).toLowerCase().includes(uq))).map(u => {
      const suspended = u.status === 'Suspended';
      return { name: u.name, id: u.id, contact: u.contact, plan: u.plan, joined: u.joined, status: u.status, planBg: u.plan === 'Premium' ? '#E8A93A' : 'rgba(244,233,216,0.12)', planFg: u.plan === 'Premium' ? '#16132E' : '#F4E9D8',
        statusColor: u.status === 'Active' ? '#9DCC9F' : (u.status === 'Flagged' || u.status === 'Payment failed' || suspended) ? '#FFB59C' : '#E8A93A', actLabel: suspended ? 'Restore' : 'Suspend',
        act: () => { if (s.role === 'mod' || s.role === 'fin') { this.toast('Your role cannot suspend accounts'); return; } this.setState({ users: s.users.map(x => x.id === u.id ? Object.assign({}, x, { status: suspended ? 'Active' : 'Suspended' }) : x) }); this.log((suspended ? 'Restored ' : 'Suspended ') + u.id); this.toast((suspended ? 'Restored ' : 'Suspended ') + u.name); } };
    });
    const planFilters = [['all', 'All'], ['free', 'Free'], ['premium', 'Premium']].map(([k, label]) => ({ label, on: s.planF === k, bg: s.planF === k ? '#F4E9D8' : 'transparent', fg: s.planF === k ? '#16132E' : '#CFC9E6', pick: () => this.setState({ planF: k }) }));

    const plDefs = [['fresh', 'Fresh from the North', 7, 'smock', ['#C84F28', '#16132E', '#E8A93A']], ['afterdark', 'Tamale After Dark', 6, 'dots', ['#1F1B3A', '#C84F28', '#E8A93A']], ['market', 'Market Day Morning', 5, 'basket', ['#2E6F6A', '#E8A93A', '#16132E']], ['festival', 'Festival Season', 5, 'sirigu', ['#16132E', '#C84F28', '#F4E9D8']], ['worship', 'Sunday Worship', 2, 'dots', ['#3A3470', '#E8A93A', '#F4E9D8']], ['strings', 'Strings & Keys of the Savanna', 6, 'mosque', ['#8A4B2A', '#C98A4B', '#F4E9D8']]];
    const pls = plDefs.map(([k, name, count, p, c]) => ({ name, count, updated: k === 'fresh' ? 'today' : '5 days ago', cover: cover(p, c), featured: !!s.featured[k], toggle: () => { const f = Object.assign({}, s.featured, { [k]: !s.featured[k] }); this.setState({ featured: f }); this.toast((f[k] ? 'Featured ' : 'Unfeatured ') + name); } }));
    const genres = s.genres.map(([name, p, count]) => ({ name, count, cover: cover(p, ['#2C2753', '#16132E', '#E8A93A']) }));

    const txs = TXS.filter(t => s.payF === 'all' || t[5] === s.payF).map(t => ({ time: t[0], ref: t[1], user: t[2], method: t[3], amount: t[4], status: TXS_STYLE[t[5]][0], bg: TXS_STYLE[t[5]][1], fg: TXS_STYLE[t[5]][2], cb: t[6], cbColor: t[6] === 'Verified signature' ? '#9DCC9F' : '#CFC9E6' }));
    const payFilters = [['all', 'All'], ['confirmed', 'Confirmed'], ['pending', 'Pending'], ['failed', 'Failed'], ['flagged', 'Flagged'], ['refunded', 'Refunded']].map(([k, label]) => ({ label, on: s.payF === k, bg: s.payF === k ? '#F4E9D8' : '#1C1939', fg: s.payF === k ? '#16132E' : '#F4E9D8', pick: () => this.setState({ payF: k }) }));
    const payKpis = [{ label: 'Collected in December', value: 'GH₵31,480' }, { label: 'Success rate (7 days)', value: '91.6%' }, { label: 'Refunds (30 days)', value: 'GH₵240' }, { label: 'Flagged for fraud', value: '1' }];

    const claims = s.claims.map((c, i) => ({ title: c.title, text: c.text, open: c.status === 'open', status: c.status === 'open' ? 'Open' : c.status === 'hidden' ? 'Song hidden' : 'Resolved', bg: c.status === 'open' ? 'rgba(200,79,40,0.2)' : 'rgba(94,140,97,0.2)', fg: c.status === 'open' ? '#FFB59C' : '#9DCC9F',
      hide: () => { this.setState({ claims: s.claims.map((x, j) => j === i ? Object.assign({}, x, { status: 'hidden' }) : x) }); this.log('Hid “' + c.title + '” while a copyright claim is reviewed'); this.toast('Song hidden from listeners. Artist and claimant notified.'); } }));
    const audit = s.audit.map(a => ({ time: a[0], who: a[1], what: a[2] }));

    return {
      roleBtns: Object.keys(ROLES).map(k => ({ label: ROLES[k].label, on: s.role === k, bg: s.role === k ? '#E8A93A' : 'transparent', fg: s.role === k ? '#16132E' : '#CFC9E6', pick: () => this.setState({ role: k }) })),
      roleName: role.label, roleScope: role.scope, navItems, v, kicker: titles[view][0], title: titles[view][1],
      kpis, subBars, subTip, clearHover: () => this.setState({ hover: null }), alerts,
      queue, queueEmpty: s.queue.length === 0, hasSel: !!selQ, sel, note: s.note, setNote: (e) => this.setState({ note: e.target.value, revErr: '' }), hasRevErr: !!s.revErr, revErr: s.revErr,
      cantModerate: !canMod, modOpacity: canMod ? 1 : 0.4, listen: () => this.toast('Plays the full master for reviewers (demo)'),
      approve: () => this.decide('approve'), requestChanges: () => this.decide('changes'), reject: () => this.decide('reject'),
      apps, artists, users, hasUsers: users.length > 0, noUsers: users.length === 0, uq: s.uq, setUq: (e) => this.setState({ uq: e.target.value }), planFilters,
      genres, newGenre: s.newGenre, setNewGenre: (e) => this.setState({ newGenre: e.target.value }),
      addGenre: (e) => { if (e && e.preventDefault) e.preventDefault(); const g = s.newGenre.trim(); if (!g) return; if (s.genres.some(x => x[0].toLowerCase() === g.toLowerCase())) { this.toast(g + ' already exists'); return; } this.setState({ genres: s.genres.concat([[g, 'weave', 0]]), newGenre: '' }); this.log('Added genre “' + g + '”'); this.toast('Added ' + g); },
      pls, txs, payFilters, payKpis, claims, audit,
      toast: s.toast || '', hasToast: !!s.toast
    };
  }
}

export default AdminConsole;
