import React from 'react';
import Portrait from '../components/Portrait.jsx';
import '../styles/studio.css';

const ME = { id: 'zuwera', name: 'Zuwera Mahama', c: ['#C84F28', '#16132E', '#E8A93A'], skin: '#6B3E26', hat: 'wrap', bg: '#2C2753' };
function cover(p, c) {
  const a = c[0], b = c[1], d = c[2];
  if (p === 'smock') return `repeating-linear-gradient(90deg, ${a} 0 10px, ${b} 10px 13px, ${a} 13px 20px, ${d} 20px 22px)`;
  if (p === 'sun') return `radial-gradient(circle at 70% 32%, ${d} 0 18%, transparent 18.5%), repeating-linear-gradient(0deg, ${a} 0 14px, ${b} 14px 28px)`;
  if (p === 'dots') return `radial-gradient(${d} 2.5px, transparent 3px) 0 0/16px 16px, ${a}`;
  if (p === 'basket') return `repeating-radial-gradient(circle at 50% 50%, ${a} 0 10px, ${b} 10px 18px, ${d} 18px 22px)`;
  return `repeating-linear-gradient(45deg, transparent 0 8px, ${d} 8px 10px, transparent 10px 18px), repeating-linear-gradient(-45deg, ${a} 0 9px, ${b} 9px 18px)`;
}
const C1 = ['#C84F28', '#16132E', '#E8A93A'];
const SONGS = [
  { id: 's1', meta: 'Dry Season (EP) · track 1 · Simpa', title: 'Harmattan Love', status: 'live', date: '6 Dec 2026', streams: 18240, previews: 61200, saves: 2104, p: 'sun' },
  { id: 's2', meta: 'Dry Season (EP) · track 2 · Simpa', title: 'Tamale Nights', status: 'live', date: '14 Mar 2025', streams: 12030, previews: 40880, saves: 1630, p: 'smock' },
  { id: 's3', meta: 'Dry Season (EP) · track 3 · Simpa', title: 'Shea Season', status: 'live', date: '2 Aug 2025', streams: 6420, previews: 22110, saves: 744, p: 'dots' },
  { id: 's4', title: 'Outdooring Song', status: 'review', date: 'Planned 9 Jan 2027', streams: 0, previews: 0, saves: 0, p: 'basket', note: '' },
  { id: 's5', title: 'Zuwera (Remix)', status: 'changes', date: 'Planned 23 Jan 2027', streams: 0, previews: 0, saves: 0, p: 'weave', note: 'Please add the original producer as a rights-holder or upload their written permission.' }
];
const STATUS = { live: ['Live', 'rgba(94,140,97,0.2)', '#9DCC9F'], review: ['In review', 'rgba(232,169,58,0.15)', '#E8A93A'], changes: ['Changes requested', 'rgba(200,79,40,0.18)', '#FFB59C'], draft: ['Draft', 'rgba(244,233,216,0.1)', '#CFC9E6'] };
function n(x) { return Math.round(x).toLocaleString('en-GB'); }
function series(days) {
  const out = []; let s = 7;
  for (let i = 0; i < days; i++) { s = (s * 9301 + 49297) % 233280; const r = s / 233280; const trend = 900 + i * 6 + (i > days - 16 ? 700 : 0); const wk = [1, 0.92, 0.95, 1.02, 1.18, 1.32, 1.12][i % 7]; out.push(Math.round(trend * wk * (0.85 + r * 0.3))); }
  return out;
}
const DAILY = series(90);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHLY = [4200, 5100, 7900, 9400, 10800, 12100, 14600, 17900, 24980, 31067, 38412, 36880];
function dayLabel(offset) { const d = new Date(2026, 11, 21); d.setDate(d.getDate() - offset); return d.getDate() + ' ' + MONTHS[d.getMonth()]; }

let TRACK_SEQ = 0;
function newTrack(i) { TRACK_SEQ++; return { key: 'k' + TRACK_SEQ, title: '', audio: 'idle', pct: 0, dur: 170 + ((TRACK_SEQ * 37) % 130), master: 'me', writers: [{ name: 'Zuwera Mahama', role: 'Lyrics and music', share: '100' }] }; }
function mmss(x) { return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }

class ArtistStudio extends React.Component {
  render() {
    const V = this.renderVals();
    return (
      <>
<div className="st" style={{ minHeight: "100vh", background: "#16132E", color: "#F4E9D8", fontFamily: "Inter, system-ui, sans-serif", display: "flex", flexDirection: "column" }}>

<div className="demo-bar" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px", padding: "8px 20px", background: "#0E0C20", borderBottom: "1px solid rgba(244,233,216,0.08)", fontSize: "12px" }}>
<span style={{ fontWeight: "700", letterSpacing: "0.08em", color: "#16132E", background: "#E8A93A", padding: "3px 8px", borderRadius: "4px" }}>PROTOTYPE</span>
<span className="demo-note" style={{ color: "#A59FC4", flex: "1", minWidth: "200px" }}>Artist, songs, statistics and money are fictional demonstration content.</span>
<span style={{ color: "#A59FC4" }}>View as</span>
<div style={{ display: "flex", gap: "4px", background: "#1C1939", padding: "3px", borderRadius: "8px" }}>
<button onClick={V.asVerified} aria-pressed={V.demo.verified.on} style={{ border: "0", cursor: "pointer", padding: "6px 10px", borderRadius: "6px", font: "inherit", fontSize: "12px", fontWeight: "600", background: V.demo.verified.bg, color: V.demo.verified.fg }}>Verified artist</button>
<button onClick={V.asApplicant} aria-pressed={V.demo.applicant.on} style={{ border: "0", cursor: "pointer", padding: "6px 10px", borderRadius: "6px", font: "inherit", fontSize: "12px", fontWeight: "600", background: V.demo.applicant.bg, color: V.demo.applicant.fg }}>New applicant</button>
</div>
<a href="#/" style={{ color: "#F4E9D8", textDecoration: "none", padding: "6px 10px", border: "1px solid rgba(244,233,216,0.2)", borderRadius: "6px", fontWeight: "600" }}>Listener app</a>
<a href="#/admin" style={{ color: "#F4E9D8", textDecoration: "none", padding: "6px 10px", border: "1px solid rgba(244,233,216,0.2)", borderRadius: "6px", fontWeight: "600" }}>Admin Console</a>
</div>

<div style={{ display: "flex", flexWrap: "wrap", flex: "1" }}>
<aside className="st-side" style={{ width: "252px", flexShrink: "0", padding: "22px 16px", borderRight: "1px solid rgba(244,233,216,0.07)", background: "#120F27", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 6px" }}>
<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#C84F28"></rect><circle cx="29" cy="11" r="4" fill="#E8A93A"></circle><rect x="8" y="17" width="3.2" height="15" rx="1.6" fill="#F4E9D8"></rect><rect x="13.6" y="13" width="3.2" height="19" rx="1.6" fill="#F4E9D8"></rect><rect x="19.2" y="19" width="3.2" height="13" rx="1.6" fill="#F4E9D8"></rect><rect x="24.8" y="22" width="3.2" height="10" rx="1.6" fill="#F4E9D8"></rect><rect x="30.4" y="25" width="3.2" height="7" rx="1.6" fill="#F4E9D8"></rect></svg>
<div><div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "800", fontSize: "15px", letterSpacing: "0.02em" }}>NORTHERN MUSIC</div><div style={{ fontSize: "12px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.1em" }}>ARTIST STUDIO</div></div>
</div>
<div className="side-profile" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", borderRadius: "16px", background: "#1C1939" }}>
<Portrait artist={V.me} size="48" />
<div style={{ minWidth: "0" }}><div style={{ fontWeight: "700", fontSize: "14px" }}>{V.meName}</div><div style={{ fontSize: "12px", color: V.statusColor }}>{V.statusLabel}</div></div>
</div>
{V.verified && (<>
<nav className="side-nav" aria-label="Studio" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
{(V.navItems || []).map((n, $index) => (<React.Fragment key={$index}>
<button className="st-nav" onClick={n.go} aria-current={n.current} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "11px 12px", border: "0", borderRadius: "10px", cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", textAlign: "left", background: n.bg, color: n.fg }}><span>{n.label}</span>{n.hasBadge && (<><span style={{ fontSize: "11px", fontWeight: "700", padding: "2px 7px", borderRadius: "999px", background: "#E8A93A", color: "#16132E" }}>{n.badge}</span></>)}</button>
</React.Fragment>))}
</nav>
<button className="side-cta" onClick={V.goUpload} style={{ height: "46px", borderRadius: "23px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Submit a release</button>
</>)}
<p className="side-note" style={{ margin: "auto 0 0", fontSize: "12px", color: "#A59FC4", lineHeight: "1.6" }}>Listener data is shown only as grouped, anonymous statistics. Groups under 50 listeners are hidden.</p>
</aside>

<main className="st-main" style={{ flex: "999 1 560px", minWidth: "0", padding: "26px 36px 48px" }}>

{/* APPLICANT */}
{V.applicant && (<>
<div style={{ maxWidth: "860px", display: "flex", flexDirection: "column", gap: "24px" }}>
<div>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.06em" }}>ARTIST APPLICATION</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "40px", margin: "6px 0 8px" }}>Your application is being reviewed</h1>
<p style={{ margin: "0", color: "#CFC9E6", lineHeight: "1.6" }}>Every artist is checked before their music goes live, so listeners can trust what they hear and rights-holders get paid correctly.</p>
</div>
<ol style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
{(V.appSteps || []).map((s, $index) => (<React.Fragment key={$index}>
<li style={{ padding: "18px", borderRadius: "16px", background: "#1C1939", border: `1px solid ${s.border}` }}>
<div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: "700", color: s.color }}><span style={{ width: "22px", height: "22px", borderRadius: "11px", background: s.dot, color: "#16132E", display: "flex", alignItems: "center", justifyContent: "center" }}>{s.n}</span>{s.state}</div>
<div style={{ fontWeight: "700", margin: "10px 0 4px" }}>{s.title}</div>
<div style={{ fontSize: "13px", color: "#A59FC4", lineHeight: "1.5" }}>{s.text}</div>
</li>
</React.Fragment>))}
</ol>
<section style={{ padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>What we asked for</h2>
<ul style={{ margin: "0", paddingLeft: "20px", color: "#CFC9E6", lineHeight: "1.9", fontSize: "14px" }}>
<li>Stage name, hometown, genre and languages</li>
<li>A government-issued ID (seen only by the verification team)</li>
<li>Proof you control the rights to the songs you'll submit, or the contact of your label or publisher</li>
<li>A mobile money number or bank account for future payouts</li>
</ul>
<p style={{ margin: "14px 0 0", fontSize: "13px", color: "#A59FC4" }}>Review times and exact verification requirements are still to be decided.</p>
</section>
<button onClick={V.asVerified} style={{ alignSelf: "flex-start", height: "46px", padding: "0 22px", borderRadius: "23px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Prototype: skip to approved account</button>
</div>
</>)}

{V.verified && (<>
<div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", marginBottom: "24px" }}>
<div>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.06em" }}>{V.pageKicker}</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "38px", margin: "4px 0 0", letterSpacing: "-0.01em" }}>{V.pageTitle}</h1>
</div>
{V.showRange && (<>
<div role="radiogroup" aria-label="Date range" style={{ display: "flex", gap: "4px", maxWidth: "100%", overflowX: "auto", padding: "4px", borderRadius: "12px", background: "#1C1939" }}>
{(V.ranges || []).map((r, $index) => (<React.Fragment key={$index}>
<button role="radio" aria-checked={r.on} onClick={r.pick} style={{ height: "36px", whiteSpace: "nowrap", padding: "0 14px", border: "0", borderRadius: "9px", background: r.bg, color: r.fg, font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{r.label}</button>
</React.Fragment>))}
</div>
</>)}
</div>

{/* OVERVIEW */}
{V.v.overview && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
{(V.tiles || []).map((k, $index) => (<React.Fragment key={$index}>
<div style={{ padding: "20px", borderRadius: "18px", background: "#1C1939" }}>
<div style={{ fontSize: "13px", color: "#A59FC4", fontWeight: "600" }}>{k.label}</div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "34px", fontWeight: "700", margin: "6px 0 4px", fontVariantNumeric: "tabular-nums" }}>{k.value}</div>
<div style={{ fontSize: "13px", color: k.deltaColor, fontWeight: "600" }}>{k.delta}</div>
</div>
</React.Fragment>))}
</div>
<section style={{ padding: "22px", borderRadius: "20px", background: "#1C1939" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", flexWrap: "wrap", marginBottom: "6px" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0" }}>Eligible streams over time</h2>
<button onClick={V.toggleTable} aria-pressed={V.showTable} style={{ height: "36px", padding: "0 14px", borderRadius: "18px", border: "1px solid rgba(244,233,216,0.2)", background: "transparent", color: "#F4E9D8", font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{V.tableLabel}</button>
</div>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "16px" }}>Full plays by Premium listeners and 30-second previews are counted separately. Only full plays will be eligible for royalties (definition to be agreed).</div>
{V.showChart && (<>
<div style={{ position: "relative", height: "240px", display: "flex", gap: "10px" }}>
<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", fontSize: "11px", color: "#A59FC4", textAlign: "right", width: "42px", paddingBottom: "22px", fontVariantNumeric: "tabular-nums" }}><span>{V.chart.max}</span><span>{V.chart.mid}</span><span>0</span></div>
<div style={{ position: "relative", flex: "1", minWidth: "0", display: "flex", flexDirection: "column" }}>
<div style={{ position: "relative", flex: "1", borderBottom: "1px solid rgba(244,233,216,0.25)" }}>
<div style={{ position: "absolute", left: "0", right: "0", top: "0", borderTop: "1px dashed rgba(244,233,216,0.08)" }}></div>
<div style={{ position: "absolute", left: "0", right: "0", top: "50%", borderTop: "1px dashed rgba(244,233,216,0.08)" }}></div>
<div style={{ position: "absolute", top: "0", right: "0", bottom: "0", left: "0", display: "flex", alignItems: "flex-end", gap: "2px" }}>
{(V.chart.bars || []).map((b, $index) => (<React.Fragment key={$index}>
<button className="st-bar" onMouseEnter={b.hover} onFocus={b.hover} onMouseLeave={V.clearHover} aria-label={b.aria} style={{ flex: "1", minWidth: "0", height: "100%", border: "0", padding: "0", background: "transparent", cursor: "default", display: "flex", alignItems: "flex-end" }}>
<span style={{ display: "block", width: "100%", height: `${b.h}%`, borderRadius: "4px 4px 0 0", background: b.color }}></span>
</button>
</React.Fragment>))}
</div>
{V.chart.hasTip && (<>
<div role="status" style={{ position: "absolute", top: "-6px", left: `${V.chart.tipLeft}%`, transform: "translateX(-50%)", padding: "8px 12px", borderRadius: "10px", background: "#F4E9D8", color: "#16132E", fontSize: "12px", whiteSpace: "nowrap", pointerEvents: "none", boxShadow: "0 8px 20px rgba(0,0,0,0.35)" }}><strong style={{ fontSize: "14px" }}>{V.chart.tipValue}</strong> streams · {V.chart.tipLabel}</div>
</>)}
</div>
<div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#A59FC4", paddingTop: "8px" }}><span>{V.chart.first}</span><span>{V.chart.middle}</span><span>{V.chart.last}</span></div>
</div>
</div>
</>)}
{V.showTable && (<>
<div style={{ maxHeight: "260px", overflow: "auto", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.08)" }}>
<table className="st-t" style={{ fontSize: "13px" }}>
<thead><tr><th scope="col" style={{ width: "50%", textAlign: "left", padding: "8px 12px", color: "#A59FC4", borderBottom: "1px solid rgba(244,233,216,0.12)", position: "sticky", top: "0", background: "#1C1939" }}>Period</th><th scope="col" style={{ width: "50%", textAlign: "right", padding: "8px 12px", color: "#A59FC4", borderBottom: "1px solid rgba(244,233,216,0.12)", position: "sticky", top: "0", background: "#1C1939" }}>Eligible streams</th></tr></thead>
<tbody>
{(V.chart.bars || []).map((b, $index) => (<React.Fragment key={$index}>
<tr><td style={{ padding: "7px 12px", borderBottom: "1px solid rgba(244,233,216,0.06)" }}>{b.label}</td><td style={{ padding: "7px 12px", textAlign: "right", borderBottom: "1px solid rgba(244,233,216,0.06)", fontVariantNumeric: "tabular-nums" }}>{b.valueFmt}</td></tr>
</React.Fragment>))}
</tbody>
</table>
</div>
</>)}
</section>
<div className="st-stack" style={{ display: "flex", gap: "22px", alignItems: "flex-start" }}>
<section style={{ flex: "3 1 420px", minWidth: "0", padding: "22px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 16px" }}>Top-performing songs</h2>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
{(V.topSongs || []).map((s, $index) => (<React.Fragment key={$index}>
<div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "10px", fontSize: "14px", marginBottom: "6px" }}><span style={{ fontWeight: "600" }}>{s.title}</span><span style={{ color: "#CFC9E6", fontVariantNumeric: "tabular-nums" }}>{s.valueFmt}</span></div>
<div style={{ height: "10px", borderRadius: "5px", background: "rgba(244,233,216,0.06)" }}><div style={{ height: "100%", width: `${s.pct}%`, borderRadius: "5px", background: "#E8673E" }}></div></div>
</div>
</React.Fragment>))}
</div>
</section>
<section style={{ flex: "2 1 300px", minWidth: "0", padding: "22px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 14px" }}>Submissions</h2>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
{(V.pending || []).map((p, $index) => (<React.Fragment key={$index}>
<button onClick={V.goMusic} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px", borderRadius: "12px", border: "0", background: "#16132E", color: "#F4E9D8", font: "inherit", textAlign: "left", cursor: "pointer" }}>
<span style={{ width: "44px", height: "44px", borderRadius: "8px", flexShrink: "0", background: p.cover }}></span>
<span style={{ flex: "1", minWidth: "0" }}><span style={{ display: "block", fontWeight: "600", fontSize: "14px" }}>{p.title}</span><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>{p.note}</span></span>
<span style={{ fontSize: "11px", fontWeight: "700", padding: "3px 8px", borderRadius: "999px", whiteSpace: "nowrap", background: p.statusBg, color: p.statusFg }}>{p.status}</span>
</button>
</React.Fragment>))}
</div>
</section>
</div>
</div>
</>)}

{/* MY MUSIC */}
{V.v.music && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<div role="tablist" aria-label="Filter songs" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
{(V.musicTabs || []).map((t, $index) => (<React.Fragment key={$index}>
<button role="tab" aria-selected={t.on} onClick={t.pick} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: "0", background: t.bg, color: t.fg, font: "inherit", fontWeight: "600", cursor: "pointer" }}>{t.label} · {t.count}</button>
</React.Fragment>))}
</div>
{V.hasSongs && (<>
<div style={{ overflowX: "auto", borderRadius: "18px", background: "#1C1939" }}>
<table className="st-t" style={{ minWidth: "760px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "34%", textAlign: "left", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Song</th>
<th scope="col" style={{ width: "18%", textAlign: "left", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Status</th>
<th scope="col" style={{ width: "14%", textAlign: "left", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Released</th>
<th scope="col" style={{ width: "14%", textAlign: "right", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Eligible streams</th>
<th scope="col" style={{ width: "10%", textAlign: "right", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Previews</th>
<th scope="col" style={{ width: "10%", textAlign: "right", padding: "14px 16px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Saves</th>
</tr></thead>
<tbody>
{(V.songs || []).map((s, $index) => (<React.Fragment key={$index}>
<tr>
<th scope="row" style={{ textAlign: "left", padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontWeight: "600" }}><span style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ width: "40px", height: "40px", borderRadius: "8px", flexShrink: "0", background: s.cover }}></span><span><span style={{ display: "block" }}>{s.title}</span><span style={{ display: "block", fontSize: "12px", color: "#A59FC4", fontWeight: "400" }}>{s.meta}</span></span></span></th>
<td style={{ padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}><span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: s.statusBg, color: s.statusFg }}>{s.status}</span>{s.hasNote && (<><span style={{ display: "block", fontSize: "12px", color: "#CFC9E6", marginTop: "6px", lineHeight: "1.4" }}>{s.note}</span></>)}</td>
<td style={{ padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{s.date}</td>
<td style={{ padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{s.streams}</td>
<td style={{ padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#CFC9E6" }}>{s.previews}</td>
<td style={{ padding: "12px 16px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#CFC9E6" }}>{s.saves}</td>
</tr>
</React.Fragment>))}
</tbody>
</table>
</div>
</>)}
{V.noSongs && (<>
<div style={{ textAlign: "center", padding: "48px 24px", borderRadius: "22px", border: "1px dashed rgba(244,233,216,0.22)" }}>
<div style={{ width: "88px", height: "88px", margin: "0 auto 14px", borderRadius: "18px", background: "repeating-linear-gradient(90deg, #2C2753 0 10px, #16132E 10px 13px)" }} aria-hidden="true"></div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 8px" }}>Nothing here</h2>
<p style={{ margin: "0 0 18px", color: "#CFC9E6" }}>{V.emptySongsText}</p>
<button onClick={V.goUpload} style={{ height: "44px", padding: "0 22px", borderRadius: "22px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Submit a song</button>
</div>
</>)}
</div>
</>)}

{/* UPLOAD */}
{V.v.upload && (<>
<div style={{ maxWidth: "920px", display: "flex", flexDirection: "column", gap: "20px" }}>
<ol aria-label="Steps" style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "8px" }}>
{(V.upSteps || []).map((s, $index) => (<React.Fragment key={$index}>
<li aria-current={s.current} style={{ paddingTop: "10px", borderTop: `4px solid ${s.bar}`, fontSize: "13px", fontWeight: "600", color: s.fg }}>{s.n}. {s.label}</li>
</React.Fragment>))}
</ol>
<section style={{ padding: "28px", borderRadius: "22px", background: "#1C1939" }}>

{V.up.s1 && (<>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 6px" }}>What are you releasing?</h2>
<p style={{ margin: "0 0 16px", color: "#CFC9E6", fontSize: "14px" }}>A single is one song. An EP or album groups several songs under one title and one cover.</p>
<div role="radiogroup" aria-label="Release type" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px", marginBottom: "22px" }}>
{(V.typeOpts || []).map((o, $index) => (<React.Fragment key={$index}>
<button role="radio" aria-checked={o.on} onClick={o.pick} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "14px", border: `2px solid ${o.border}`, background: "#16132E", color: "#F4E9D8", font: "inherit", textAlign: "left", cursor: "pointer" }}>
<span style={{ width: "48px", height: "48px", borderRadius: "10px", flexShrink: "0", background: o.cover }}></span>
<span><span style={{ display: "block", fontWeight: "700", fontSize: "15px" }}>{o.label}</span><span style={{ display: "block", fontSize: "12px", color: "#A59FC4", marginTop: "2px", lineHeight: "1.4" }}>{o.sub}</span></span>
</button>
</React.Fragment>))}
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>{V.up.titleLabel}<input value={V.up.title} onChange={V.upTitle} placeholder={V.up.titlePlaceholder} style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /></label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Main genre<select value={V.up.genre} onChange={V.upGenre} style={{ height: "48px", padding: "0 12px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }}><option value="">Choose a genre</option><option>Simpa</option><option>Gyil</option><option>Kologo</option><option>Bawa</option><option>Damba &amp; Lunsi</option><option>Northern Gospel</option><option>Northern Hip-hop</option><option>Afro-Sahel Fusion</option><option>Northern Highlife</option></select></label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Main language<select value={V.up.lang} onChange={V.upLang} style={{ height: "48px", padding: "0 12px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }}><option>Dagbani</option><option>Dagaare</option><option>Gurune</option><option>Kusaal</option><option>Mampruli</option><option>Gonja</option><option>Sisaala</option><option>Waali</option><option>Likpakpaanl</option><option>Instrumental</option></select></label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Planned release date<input type="date" value={V.up.date} onChange={V.upDate} style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400", colorScheme: "dark" }} /></label>
</div>
<div style={{ marginTop: "16px", padding: "18px", borderRadius: "16px", border: `2px dashed ${V.up.artBorder}`, background: "#16132E", display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
<div style={{ flex: "1 1 260px" }}><div style={{ fontWeight: "700", marginBottom: "4px" }}>{V.up.artLabel}</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>Square, at least 3000 × 3000 px, JPG or PNG. Every track in the release uses this cover.</div></div>
{V.up.artIdle && (<><button onClick={V.pickArt} style={{ height: "44px", padding: "0 18px", borderRadius: "22px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Choose image</button></>)}
{V.up.artDone && (<><div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "14px" }}><span style={{ width: "56px", height: "56px", borderRadius: "10px", background: "radial-gradient(circle at 70% 32%, #E8A93A 0 18%, transparent 18.5%), repeating-linear-gradient(0deg, #C84F28 0 14px, #16132E 14px 28px)" }}></span>cover-final.jpg</div></>)}
</div>
</>)}

{V.up.s2 && (<>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", flexWrap: "wrap", marginBottom: "6px" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0" }}>{V.up.tracksTitle}</h2>
<span style={{ fontSize: "14px", color: "#CFC9E6", fontVariantNumeric: "tabular-nums" }}>{V.up.trackSummary}</span>
</div>
<p style={{ margin: "0 0 18px", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>{V.up.tracksHelp}</p>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
{(V.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", borderRadius: "14px", background: "#16132E", border: `1px solid ${t.border}`, flexWrap: "wrap" }}>
<span style={{ width: "30px", height: "30px", borderRadius: "15px", background: "#2C2753", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "13px", flexShrink: "0" }}>{t.n}</span>
{t.multi && (<>
<input value={t.title} onChange={t.setTitle} aria-label={t.titleAria} placeholder="Track title" style={{ flex: "2 1 200px", minWidth: "0", height: "44px", padding: "0 12px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "#1C1939", color: "#F4E9D8", font: "inherit" }} />
</>)}
{t.single && (<><span style={{ flex: "2 1 200px", fontWeight: "600" }}>{t.title}</span></>)}
<div style={{ flex: "1 1 200px", display: "flex", alignItems: "center", gap: "8px", minWidth: "0" }}>
{t.audioIdle && (<><button onClick={t.upload} style={{ height: "40px", padding: "0 14px", borderRadius: "20px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap" }}>Upload audio</button></>)}
{t.audioBusy && (<><div style={{ flex: "1" }}><div style={{ fontSize: "12px", color: "#CFC9E6", marginBottom: "4px" }}>Uploading {t.pct}%</div><div role="progressbar" aria-valuenow={t.pct} aria-valuemin="0" aria-valuemax="100" aria-label={t.progressAria} style={{ height: "6px", borderRadius: "3px", background: "rgba(244,233,216,0.1)" }}><div style={{ height: "100%", width: `${t.pct}%`, borderRadius: "3px", background: "#E8A93A" }}></div></div></div></>)}
{t.audioDone && (<><span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#9DCC9F", fontWeight: "600" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9DCC9F" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>{t.file} · {t.dur}</span></>)}
</div>
{t.multi && (<>
<div style={{ display: "flex", gap: "4px" }}>
<button onClick={t.up} aria-label={t.upAria} disabled={t.isFirst} style={{ width: "40px", height: "40px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "transparent", color: "#F4E9D8", cursor: "pointer", opacity: t.upOpacity }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 15l6-6 6 6"></path></svg></button>
<button onClick={t.down} aria-label={t.downAria} disabled={t.isLast} style={{ width: "40px", height: "40px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "transparent", color: "#F4E9D8", cursor: "pointer", opacity: t.downOpacity }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></button>
<button onClick={t.remove} aria-label={t.removeAria} style={{ width: "40px", height: "40px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "transparent", color: "#F4E9D8", cursor: "pointer", fontSize: "18px" }}>×</button>
</div>
</>)}
</div>
</React.Fragment>))}
</div>
{V.up.multi && (<>
<button onClick={V.addTrack} style={{ marginTop: "12px", height: "44px", padding: "0 18px", borderRadius: "22px", border: "1px dashed rgba(244,233,216,0.35)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Add a track</button>
</>)}
</>)}

{V.up.s3 && (<>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 6px" }}>Rights and ownership</h2>
<p style={{ margin: "0 0 16px", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>{V.up.rightsHelp}</p>
{V.up.multi && (<>
<div role="tablist" aria-label="Choose a track" style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
{(V.rightsTabs || []).map((r, $index) => (<React.Fragment key={$index}>
<button role="tab" aria-selected={r.on} onClick={r.pick} style={{ display: "flex", alignItems: "center", gap: "8px", height: "40px", padding: "0 14px", borderRadius: "20px", border: `1px solid ${r.border}`, background: r.bg, color: r.fg, font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}><span style={{ width: "18px", height: "18px", borderRadius: "9px", background: r.dot, color: "#16132E", fontSize: "11px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center" }}>{r.mark}</span>{r.label}</button>
</React.Fragment>))}
</div>
</>)}
<div style={{ padding: "18px", borderRadius: "16px", background: "#16132E", marginBottom: "16px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.06em", color: "#E8A93A", marginBottom: "12px" }}>{V.rt.heading}</div>
<fieldset style={{ border: "0", padding: "0", margin: "0 0 16px" }}>
<legend style={{ fontWeight: "700", marginBottom: "10px" }}>Who owns this recording (master)?</legend>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
{(V.masterOpts || []).map((o, $index) => (<React.Fragment key={$index}>
<label style={{ display: "flex", gap: "10px", alignItems: "center", padding: "11px 14px", borderRadius: "12px", background: "#1C1939", border: `1px solid ${o.border}`, cursor: "pointer", fontSize: "14px" }}><input type="radio" name={o.group} checked={o.on} onChange={o.pick} style={{ width: "18px", height: "18px", accentColor: "#C84F28" }} />{o.label}</label>
</React.Fragment>))}
</div>
</fieldset>
<div style={{ fontWeight: "700", marginBottom: "10px" }}>Songwriters and composers</div>
<div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "8px" }}>
{(V.writers || []).map((w, $index) => (<React.Fragment key={$index}>
<div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
<input value={w.name} onChange={w.setName} aria-label="Writer name" placeholder="Full legal name" style={{ flex: "2 1 200px", height: "44px", padding: "0 12px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "#1C1939", color: "#F4E9D8", font: "inherit" }} />
<input value={w.role} onChange={w.setRole} aria-label="Writer role" placeholder="Lyrics, music, or both" style={{ flex: "1 1 140px", height: "44px", padding: "0 12px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "#1C1939", color: "#F4E9D8", font: "inherit" }} />
<input value={w.share} onChange={w.setShare} aria-label="Agreed share in percent" placeholder="Share %" inputMode="decimal" style={{ flex: "0 1 100px", height: "44px", padding: "0 12px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "#1C1939", color: "#F4E9D8", font: "inherit" }} />
<button onClick={w.remove} aria-label="Remove writer" style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.18)", background: "transparent", color: "#F4E9D8", cursor: "pointer", fontSize: "18px" }}>×</button>
</div>
</React.Fragment>))}
</div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
<div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
<button onClick={V.addWriter} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: "1px dashed rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Add a writer</button>
{V.up.multi && (<><button onClick={V.copyRights} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: "1px solid rgba(232,169,58,0.5)", background: "transparent", color: "#E8A93A", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Use these rights for every track</button></>)}
</div>
<span style={{ fontSize: "13px", color: V.rt.splitColor, fontWeight: "600" }}>{V.rt.splitText}</span>
</div>
</div>
<div style={{ padding: "16px", borderRadius: "14px", background: "#16132E", marginBottom: "16px" }}>
<div style={{ fontWeight: "700", marginBottom: "4px" }}>Supporting documents</div>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "12px" }}>Licences, label agreements or signed split sheets for this release. Seen only by our rights team. Required when someone else owns a recording.</div>
{V.up.docIdle && (<><button onClick={V.pickDoc} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Attach document</button></>)}
{V.up.docDone && (<><span style={{ fontSize: "14px" }}>split-sheets-signed.pdf · attached</span></>)}
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
<label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#CFC9E6", lineHeight: "1.5", cursor: "pointer" }}><input type="checkbox" checked={V.up.c1} onChange={V.upC1} style={{ width: "20px", height: "20px", accentColor: "#C84F28", flexShrink: "0" }} />{V.up.confirm1}</label>
<label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#CFC9E6", lineHeight: "1.5", cursor: "pointer" }}><input type="checkbox" checked={V.up.c2} onChange={V.upC2} style={{ width: "20px", height: "20px", accentColor: "#C84F28", flexShrink: "0" }} />No track contains samples or recordings from other artists that I haven't cleared.</label>
</div>
</>)}

{V.up.s4 && (<>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 16px" }}>Review and submit</h2>
<div className="st-stack" style={{ display: "flex", gap: "20px", alignItems: "flex-start", marginBottom: "18px" }}>
<div style={{ width: "140px", height: "140px", borderRadius: "14px", flexShrink: "0", background: "radial-gradient(circle at 70% 32%, #E8A93A 0 18%, transparent 18.5%), repeating-linear-gradient(0deg, #C84F28 0 14px, #16132E 14px 28px)" }}></div>
<dl style={{ flex: "1", margin: "0", display: "grid", gridTemplateColumns: "150px 1fr", gap: "8px 16px", fontSize: "14px" }}>
<dt style={{ color: "#A59FC4" }}>Release</dt><dd style={{ margin: "0", fontWeight: "600" }}>{V.up.title} · {V.up.typeName}</dd>
<dt style={{ color: "#A59FC4" }}>Genre · language</dt><dd style={{ margin: "0" }}>{V.up.genre} · {V.up.lang}</dd>
<dt style={{ color: "#A59FC4" }}>Release date</dt><dd style={{ margin: "0" }}>{V.up.dateLabel}</dd>
<dt style={{ color: "#A59FC4" }}>Tracks</dt><dd style={{ margin: "0" }}>{V.up.trackSummary}</dd>
</dl>
</div>
<div style={{ overflowX: "auto", borderRadius: "14px", background: "#16132E", marginBottom: "16px" }}>
<table className="st-t" style={{ minWidth: "600px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "8%", textAlign: "left", padding: "10px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>No.</th>
<th scope="col" style={{ width: "36%", textAlign: "left", padding: "10px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Track</th>
<th scope="col" style={{ width: "12%", textAlign: "right", padding: "10px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Length</th>
<th scope="col" style={{ width: "22%", textAlign: "left", padding: "10px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Master owner</th>
<th scope="col" style={{ width: "22%", textAlign: "left", padding: "10px 14px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Writers</th>
</tr></thead>
<tbody>
{(V.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<tr><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>{t.n}</td><th scope="row" style={{ textAlign: "left", padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontWeight: "600" }}>{t.title}</th><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{t.dur}</td><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{t.masterShort}</td><td style={{ padding: "10px 14px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>{t.writersShort}</td></tr>
</React.Fragment>))}
</tbody>
</table>
</div>
<p style={{ margin: "0", padding: "14px 16px", borderRadius: "12px", background: "#16132E", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>Our team checks every track's audio, the artwork, the details and the rights documents. The release goes live in one piece once every track is approved. You'll get an SMS and an email when it's approved, or if anything needs changing.</p>
</>)}

{V.up.s5 && (<>
<div role="status" style={{ textAlign: "center", padding: "20px 10px" }}>
<div style={{ width: "84px", height: "84px", margin: "0 auto", borderRadius: "42px", background: "#4E7A52", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F4E9D8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "28px", margin: "18px 0 8px" }}>“{V.up.title}” is submitted</h2>
<p style={{ margin: "0 auto 20px", maxWidth: "460px", color: "#CFC9E6", lineHeight: "1.6" }}>Your {V.up.typeLower} is now in the review queue. You can follow its status in My Music.</p>
<div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
<button onClick={V.goMusic} style={{ height: "46px", padding: "0 22px", borderRadius: "23px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Go to My Music</button>
<a href="#/admin" style={{ display: "inline-flex", alignItems: "center", height: "46px", padding: "0 22px", borderRadius: "23px", border: "1px solid rgba(244,233,216,0.3)", color: "#F4E9D8", fontWeight: "600", textDecoration: "none" }}>See it in the admin queue</a>
</div>
</div>
</>)}
{V.up.hasErr && (<><div role="alert" style={{ marginTop: "16px", padding: "10px 14px", borderRadius: "10px", background: "rgba(200,79,40,0.15)", border: "1px solid rgba(200,79,40,0.5)", color: "#FFB59C", fontSize: "14px" }}>{V.up.err}</div></>)}
{V.up.showNav && (<>
<div style={{ display: "flex", justifyContent: "space-between", gap: "10px", marginTop: "24px", paddingTop: "18px", borderTop: "1px solid rgba(244,233,216,0.08)" }}>
<button onClick={V.upBack} disabled={V.up.first} style={{ height: "46px", padding: "0 20px", borderRadius: "23px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer", opacity: V.up.backOpacity }}>Back</button>
<button onClick={V.upNext} style={{ height: "46px", padding: "0 24px", borderRadius: "23px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>{V.up.nextLabel}</button>
</div>
</>)}
</section>
</div>
</>)}

{/* AUDIENCE */}
{V.v.audience && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ padding: "14px 18px", borderRadius: "14px", background: "rgba(94,140,97,0.12)", border: "1px solid rgba(125,176,127,0.35)", fontSize: "14px", color: "#CFC9E6", lineHeight: "1.6" }}>Privacy first: these are grouped statistics. You'll never see who your listeners are, and any group smaller than 50 people is hidden.</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
{(V.audTiles || []).map((k, $index) => (<React.Fragment key={$index}>
<div style={{ padding: "20px", borderRadius: "18px", background: "#1C1939" }}><div style={{ fontSize: "13px", color: "#A59FC4", fontWeight: "600" }}>{k.label}</div><div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "32px", fontWeight: "700", marginTop: "6px" }}>{k.value}</div><div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "2px" }}>{k.sub}</div></div>
</React.Fragment>))}
</div>
<div className="st-stack" style={{ display: "flex", gap: "22px", alignItems: "flex-start" }}>
<section style={{ flex: "1 1 320px", minWidth: "0", padding: "22px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 4px" }}>Listeners by region</h2>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "16px" }}>Share of monthly listeners</div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
{(V.regions || []).map((r, $index) => (<React.Fragment key={$index}>
<div><div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "5px" }}><span>{r.label}</span><span style={{ color: "#CFC9E6", fontVariantNumeric: "tabular-nums" }}>{r.value}</span></div><div style={{ height: "10px", borderRadius: "5px", background: "rgba(244,233,216,0.06)" }}><div style={{ height: "100%", width: `${r.pct}%`, borderRadius: "5px", background: "#E8673E" }}></div></div></div>
</React.Fragment>))}
</div>
</section>
<section style={{ flex: "1 1 320px", minWidth: "0", padding: "22px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 4px" }}>Top towns and cities</h2>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "16px" }}>Monthly listeners</div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
{(V.towns || []).map((r, $index) => (<React.Fragment key={$index}>
<div><div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "5px" }}><span>{r.label}</span><span style={{ color: "#CFC9E6", fontVariantNumeric: "tabular-nums" }}>{r.value}</span></div><div style={{ height: "10px", borderRadius: "5px", background: "rgba(244,233,216,0.06)" }}><div style={{ height: "100%", width: `${r.pct}%`, borderRadius: "5px", background: "#E8673E" }}></div></div></div>
</React.Fragment>))}
<div style={{ fontSize: "13px", color: "#A59FC4" }}>Other towns: groups under 50 listeners hidden</div>
</div>
</section>
<section style={{ flex: "1 1 280px", minWidth: "0", padding: "22px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 4px" }}>Age groups</h2>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "16px" }}>Where listeners chose to share it</div>
<div style={{ display: "flex", alignItems: "flex-end", gap: "8px", height: "170px", borderBottom: "1px solid rgba(244,233,216,0.25)" }}>
{(V.ages || []).map((a, $index) => (<React.Fragment key={$index}>
<div style={{ flex: "1", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: "4px" }}><span style={{ fontSize: "12px", color: "#CFC9E6" }}>{a.value}</span><span style={{ display: "block", width: "100%", height: `${a.pct}%`, borderRadius: "4px 4px 0 0", background: "#E8673E" }}></span></div>
</React.Fragment>))}
</div>
<div style={{ display: "flex", gap: "8px", paddingTop: "6px" }}>
{(V.ages || []).map((a, $index) => (<React.Fragment key={$index}><span style={{ flex: "1", textAlign: "center", fontSize: "12px", color: "#A59FC4" }}>{a.label}</span></React.Fragment>))}
</div>
</section>
</div>
</div>
</>)}

{/* EARNINGS */}
{V.v.earnings && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "22px", maxWidth: "1080px" }}>
<div className="st-stack" style={{ display: "flex", gap: "16px", alignItems: "center", padding: "18px 22px", borderRadius: "18px", background: "#2A2340", border: "1px solid rgba(232,169,58,0.45)" }}>
<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8A93A" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0" }}><circle cx="12" cy="12" r="9.5"></circle><path d="M12 7v6M12 17h.01"></path></svg>
<div style={{ fontSize: "14px", color: "#CFC9E6", lineHeight: "1.6" }}><strong style={{ color: "#F4E9D8" }}>The royalty model is not finalised.</strong> This screen shows how statements will work. The artist pool size, split, payout threshold and eligible-stream rules will be filled in once they are agreed with artists and rights-holders.</div>
</div>
<section style={{ padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 14px" }}>How your share would be calculated (proposed)</h2>
<div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", fontSize: "15px" }}>
<span style={{ padding: "12px 16px", borderRadius: "12px", background: "#16132E" }}><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>Your eligible streams</span><strong style={{ fontSize: "20px", fontVariantNumeric: "tabular-nums" }}>{V.earn.mine}</strong></span>
<span style={{ fontSize: "22px", color: "#A59FC4" }}>÷</span>
<span style={{ padding: "12px 16px", borderRadius: "12px", background: "#16132E" }}><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>All eligible streams</span><strong style={{ fontSize: "20px", fontVariantNumeric: "tabular-nums" }}>{V.earn.all}</strong></span>
<span style={{ fontSize: "22px", color: "#A59FC4" }}>×</span>
<span style={{ padding: "12px 16px", borderRadius: "12px", background: "#16132E", border: "1px dashed rgba(232,169,58,0.6)" }}><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>Artist pool for the period</span><strong style={{ fontSize: "20px", color: "#E8A93A" }}>To be agreed</strong></span>
<span style={{ fontSize: "22px", color: "#A59FC4" }}>=</span>
<span style={{ padding: "12px 16px", borderRadius: "12px", background: "#16132E" }}><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>Your share of streams</span><strong style={{ fontSize: "20px", fontVariantNumeric: "tabular-nums" }}>{V.earn.share}</strong></span>
</div>
<p style={{ margin: "14px 0 0", fontSize: "13px", color: "#A59FC4" }}>Where a song has several rights-holders, the song's amount is divided by their agreed splits.</p>
</section>
<section style={{ padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "14px" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0" }}>Monthly statements</h2>
<button onClick={V.downloadCsv} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Download CSV</button>
</div>
<div style={{ overflowX: "auto" }}>
<table className="st-t" style={{ minWidth: "760px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "16%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Period</th>
<th scope="col" style={{ width: "17%", textAlign: "right", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Your eligible streams</th>
<th scope="col" style={{ width: "17%", textAlign: "right", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Platform eligible streams</th>
<th scope="col" style={{ width: "14%", textAlign: "right", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Your share</th>
<th scope="col" style={{ width: "16%", textAlign: "right", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Amount</th>
<th scope="col" style={{ width: "20%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Status</th>
</tr></thead>
<tbody>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>November 2026</th><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>38,412</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>1,204,880</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>3.19%</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>Not calculated</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}><span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: "rgba(232,169,58,0.15)", color: "#E8A93A" }}>Awaiting model</span></td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>October 2026</th><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>31,067</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>1,018,350</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>3.05%</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>Not calculated</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}><span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: "rgba(232,169,58,0.15)", color: "#E8A93A" }}>Awaiting model</span></td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "12px", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>September 2026</th><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>24,980</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>862,105</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", fontVariantNumeric: "tabular-nums" }}>2.90%</td><td style={{ textAlign: "right", padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>Not calculated</td><td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.07)" }}><span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: "rgba(232,169,58,0.15)", color: "#E8A93A" }}>Awaiting model</span></td></tr>
</tbody>
</table>
</div>
</section>
<div className="st-stack" style={{ display: "flex", gap: "22px", alignItems: "stretch" }}>
<section style={{ flex: "1 1 320px", padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Payout method</h2>
<div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px", borderRadius: "12px", background: "#16132E", marginBottom: "12px" }}><span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#E8C33A", color: "#16132E", fontSize: "11px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center" }}>MTN</span><span><span style={{ display: "block", fontWeight: "600" }}>MTN MoMo · 024 ••• ••91</span><span style={{ display: "block", fontSize: "13px", color: "#A59FC4" }}>Name check passed (demo)</span></span></div>
<button onClick={V.changePayout} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Change payout method</button>
</section>
<section style={{ flex: "1 1 320px", padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Payout rules</h2>
<dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 18px", fontSize: "14px" }}>
<dt style={{ color: "#A59FC4" }}>Reporting period</dt><dd style={{ margin: "0", color: "#E8A93A" }}>To be agreed</dd>
<dt style={{ color: "#A59FC4" }}>Minimum payout</dt><dd style={{ margin: "0", color: "#E8A93A" }}>To be agreed</dd>
<dt style={{ color: "#A59FC4" }}>Payment timing</dt><dd style={{ margin: "0", color: "#E8A93A" }}>To be agreed</dd>
<dt style={{ color: "#A59FC4" }}>Payout history</dt><dd style={{ margin: "0" }}>No payouts yet</dd>
</dl>
</section>
</div>
</div>
</>)}

{/* PROFILE */}
{V.v.profile && (<>
<div className="st-stack" style={{ display: "flex", gap: "24px", alignItems: "flex-start", maxWidth: "1100px" }}>
<section style={{ flex: "3 1 460px", minWidth: "0", padding: "26px", borderRadius: "22px", background: "#1C1939", display: "flex", flexDirection: "column", gap: "16px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Stage name<input value={V.pf.name} onChange={V.pfName} style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /><span style={{ fontSize: "12px", color: "#A59FC4", fontWeight: "400" }}>Name changes are reviewed by our team before they appear.</span></label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Biography<textarea value={V.pf.bio} onChange={V.pfBio} rows="5" style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400", lineHeight: "1.6", resize: "vertical" }} /><span style={{ fontSize: "12px", color: V.pf.countColor, fontWeight: "400", textAlign: "right" }}>{V.pf.count} / 600</span></label>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Hometown<input value={V.pf.town} onChange={V.pfTown} style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /></label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Main genre<select style={{ height: "48px", padding: "0 12px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }}><option>Simpa</option><option>Northern Hip-hop</option><option>Afro-Sahel Fusion</option></select></label>
</div>
<fieldset style={{ border: "0", padding: "0", margin: "0" }}>
<legend style={{ fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>Languages you sing in</legend>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
{(V.pfLangs || []).map((l, $index) => (<React.Fragment key={$index}>
<button onClick={l.toggle} aria-pressed={l.on} style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: `1px solid ${l.border}`, background: l.bg, color: l.fg, font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{l.label}</button>
</React.Fragment>))}
</div>
</fieldset>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Official links<input value={V.pf.links} onChange={V.pfLinks} placeholder="Instagram, YouTube, website" style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /></label>
<div style={{ display: "flex", gap: "10px" }}>
<button onClick={V.saveProfile} style={{ height: "48px", padding: "0 26px", borderRadius: "24px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Save changes</button>
</div>
</section>
<section style={{ flex: "2 1 300px", minWidth: "0", borderRadius: "22px", overflow: "hidden", background: "#1C1939" }}>
<div style={{ height: "110px", background: V.pf.banner }}></div>
<div style={{ padding: "0 22px 22px", marginTop: "-48px" }}>
<div style={{ display: "inline-block", borderRadius: "50%", border: "5px solid #1C1939" }}><Portrait artist={V.me} size="96" /></div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "700", fontSize: "22px", marginTop: "6px" }}>{V.pf.name}</div>
<div style={{ fontSize: "13px", color: "#A59FC4", marginBottom: "10px" }}>{V.pf.town} · {V.pf.langsLabel}</div>
<p style={{ margin: "0 0 14px", fontSize: "14px", color: "#CFC9E6", lineHeight: "1.6" }}>{V.pf.bio}</p>
<div style={{ fontSize: "12px", color: "#A59FC4" }}>Preview of your public profile</div>
<div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
<button onClick={V.toastImg} style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Change photo</button>
<button onClick={V.cycleCover} style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Change cover pattern</button>
</div>
</div>
</section>
</div>
</>)}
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
      mode: 'verified', view: 'overview', range: '28', hover: null, table: false, musicTab: 'all', toast: null,
      up: { step: 1, type: 'single', title: '', genre: '', lang: 'Dagbani', date: '', art: false, doc: false, c1: false, c2: false, err: '', rtab: 0 },
      tracks: [newTrack(0)],
      songs: SONGS.slice(),
      pf: { name: 'Zuwera Mahama', bio: 'Zuwera sings simpa with a modern edge, mixing Dagbani wedding songs with crisp electronic drums. Fictional demo artist.', town: 'Tamale', links: 'instagram.com/zuwera.demo', langs: ['Dagbani', 'English'], coverIdx: 0 }
    };
  }
  componentWillUnmount() { clearInterval(this.upT); clearTimeout(this.tt); }
  toast(m) { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: null }), 2600); }
  setUp(patch) { this.setState({ up: Object.assign({}, this.state.up, patch) }); }
  setTracks(tracks, upPatch) { this.setState({ tracks, up: Object.assign({}, this.state.up, { err: '' }, upPatch || {}) }); }
  trackOk(t) { const total = t.writers.reduce((a, w) => a + (parseFloat(w.share) || 0), 0); return t.writers.every(w => w.name.trim()) && Math.abs(total - 100) < 0.01; }
  upNext() {
    const u = this.state.up; const tr = this.state.tracks; const multi = u.type !== 'single'; let err = '';
    const noun = u.type === 'single' ? 'song' : u.type === 'ep' ? 'EP' : 'album';
    if (u.step === 1) { if (!u.title.trim()) err = 'Add the ' + noun + ' title.'; else if (!u.genre) err = 'Choose a genre so listeners can find it.'; else if (!u.date) err = 'Choose a planned release date.'; else if (!u.art) err = 'Add the cover artwork.'; }
    if (u.step === 2) {
      if (multi && tr.length < 2) err = 'An ' + noun + ' needs at least 2 tracks. For one song, choose Single.';
      else if (multi && tr.some(t => !t.title.trim())) err = 'Give every track a title.';
      else { const i = tr.findIndex(t => t.audio !== 'done'); if (i >= 0) err = multi ? 'Upload the audio for track ' + (i + 1) + '.' : 'Upload the master audio file.'; }
    }
    if (u.step === 3) {
      const bad = tr.findIndex(t => !this.trackOk(t));
      if (bad >= 0) { err = (multi ? 'Track ' + (bad + 1) + ': ' : '') + 'name every writer and make the shares add up to 100%.'; this.setUp({ err, rtab: bad }); return; }
      if (tr.some(t => t.master !== 'me') && !u.doc) err = 'Attach the licence or agreement from the owner of any recording you don\'t own.';
      else if (!u.c1 || !u.c2) err = 'Please confirm both rights statements.';
    }
    if (err) { this.setUp({ err }); return; }
    if (u.step === 4) {
      const kind = u.type === 'single' ? 'Single' : (u.type === 'ep' ? 'EP' : 'Album') + ' · ' + tr.length + ' tracks';
      const row = { id: 's' + Date.now(), title: u.title, status: 'review', date: 'Planned ' + this.fmtDate(u.date), streams: 0, previews: 0, saves: 0, p: 'sun', note: '', meta: kind + ' · ' + u.genre };
      this.setState({ songs: [row].concat(this.state.songs) });
    }
    this.setUp({ step: u.step + 1, err: '' });
  }
  fmtDate(v) { if (!v) return ''; const d = new Date(v + 'T00:00:00'); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  uploadTrack(key) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.setTracks(this.state.tracks.map(t => t.key === key ? Object.assign({}, t, reduce ? { audio: 'done', pct: 100 } : { audio: 'busy', pct: 0 }) : t));
    if (reduce || this.upT) return;
    this.upT = setInterval(() => {
      let busy = false;
      const tracks = this.state.tracks.map(t => { if (t.audio !== 'busy') return t; const pct = t.pct + 12; if (pct >= 100) return Object.assign({}, t, { audio: 'done', pct: 100 }); busy = true; return Object.assign({}, t, { pct }); });
      this.setState({ tracks });
      if (!busy) { clearInterval(this.upT); this.upT = null; }
    }, 160);
  }
  renderVals() {
    const s = this.state; const verified = s.mode === 'verified';
    const navDefs = [['overview', 'Overview'], ['music', 'My Music'], ['upload', 'Upload'], ['audience', 'Audience'], ['earnings', 'Earnings'], ['profile', 'Profile']];
    const reviewCount = s.songs.filter(x => x.status !== 'live').length;
    const navItems = navDefs.map(([k, label]) => ({ label, current: s.view === k ? 'page' : 'false', bg: s.view === k ? '#2C2753' : 'transparent', fg: s.view === k ? '#F4E9D8' : '#CFC9E6', hasBadge: k === 'music' && reviewCount > 0, badge: reviewCount, go: () => this.setState({ view: k, hover: null }) }));
    const v = {}; navDefs.forEach(([k]) => { v[k] = verified && s.view === k; });
    const titles = { overview: ['WELCOME BACK, ZUWERA', 'Your music at a glance'], music: ['CATALOGUE', 'My Music'], upload: ['NEW SUBMISSION', 'Submit a release'], audience: ['LISTENERS', 'Audience insights'], earnings: ['ROYALTIES', 'Earnings and statements'], profile: ['PUBLIC PROFILE', 'Edit your profile'] };

    // chart data
    let vals, labels;
    if (s.range === '12m') { vals = MONTHLY; labels = MONTHS.map(m => m + ' 2026'); }
    else { const d = parseInt(s.range, 10); vals = DAILY.slice(90 - d); labels = vals.map((_, i) => dayLabel(d - 1 - i)); }
    const max = Math.max.apply(null, vals); const niceMax = Math.ceil(max / (s.range === '12m' ? 10000 : 500)) * (s.range === '12m' ? 10000 : 500);
    const bars = vals.map((x, i) => ({ h: ((x / niceMax) * 100).toFixed(1), color: s.hover === i ? '#F4936F' : '#E8673E', label: labels[i], valueFmt: n(x), aria: labels[i] + ': ' + n(x) + ' eligible streams', hover: () => this.setState({ hover: i }) }));
    const total = vals.reduce((a, b) => a + b, 0);
    const hv = s.hover != null && s.hover < vals.length ? s.hover : null;
    const chart = { bars, max: n(niceMax), mid: n(niceMax / 2), first: labels[0], middle: labels[Math.floor(labels.length / 2)], last: labels[labels.length - 1],
      hasTip: hv != null, tipLeft: hv != null ? Math.min(88, Math.max(12, ((hv + 0.5) / vals.length) * 100)).toFixed(1) : '0', tipValue: hv != null ? n(vals[hv]) : '', tipLabel: hv != null ? labels[hv] : '' };
    const rangeName = { '7': 'last 7 days', '28': 'last 28 days', '90': 'last 90 days', '12m': 'last 12 months' }[s.range];
    const scale = { '7': 0.26, '28': 1, '90': 2.9, '12m': 11.2 }[s.range];
    const tiles = [
      { label: 'Eligible streams', value: n(total), delta: '+12.4% vs previous ' + rangeName.replace('last ', ''), deltaColor: '#9DCC9F' },
      { label: 'Monthly listeners', value: '48,200', delta: '+3,140 this month', deltaColor: '#9DCC9F' },
      { label: 'Previews played', value: n(total * 3.4), delta: '8.1% became full plays', deltaColor: '#CFC9E6' },
      { label: 'Followers', value: '12,400', delta: '+410 in ' + rangeName, deltaColor: '#9DCC9F' }
    ];
    const live = s.songs.filter(x => x.status === 'live');
    const topMax = Math.max.apply(null, live.map(x => x.streams));
    const topSongs = live.map(x => ({ title: x.title, valueFmt: n(x.streams * scale), pct: ((x.streams / topMax) * 100).toFixed(1) }));
    const pending = s.songs.filter(x => x.status !== 'live').map(x => ({ title: x.title, note: x.status === 'changes' ? 'Action needed: see My Music' : 'Usually reviewed within a few days', cover: cover(x.p, C1), status: STATUS[x.status][0], statusBg: STATUS[x.status][1], statusFg: STATUS[x.status][2] }));

    // music
    const tabsDef = [['all', 'All'], ['live', 'Live'], ['review', 'In review'], ['changes', 'Changes requested'], ['draft', 'Drafts']];
    const musicTabs = tabsDef.map(([k, label]) => ({ label, count: k === 'all' ? s.songs.length : s.songs.filter(x => x.status === k).length, on: s.musicTab === k, bg: s.musicTab === k ? '#F4E9D8' : '#221E42', fg: s.musicTab === k ? '#16132E' : '#F4E9D8', pick: () => this.setState({ musicTab: k }) }));
    const filtered = s.songs.filter(x => s.musicTab === 'all' || x.status === s.musicTab);
    const songs = filtered.map(x => ({ title: x.title, meta: x.meta || 'Single · Simpa · Dagbani', cover: cover(x.p, C1), status: STATUS[x.status][0], statusBg: STATUS[x.status][1], statusFg: STATUS[x.status][2], hasNote: !!x.note, note: x.note || '', date: x.date, streams: x.status === 'live' ? n(x.streams) : '–', previews: x.status === 'live' ? n(x.previews) : '–', saves: x.status === 'live' ? n(x.saves) : '–' }));

    // upload
    const u = s.up; const tr = s.tracks; const multi = u.type !== 'single';
    const typeName = u.type === 'single' ? 'Single' : u.type === 'ep' ? 'EP' : 'Album';
    const stepNames = ['Release', multi ? 'Tracks' : 'Audio', 'Rights', 'Review'];
    const upSteps = stepNames.map((label, i) => ({ n: i + 1, label, current: u.step === i + 1 ? 'step' : 'false', bar: u.step > i + 1 || u.step === 5 ? '#4E7A52' : u.step === i + 1 ? '#E8A93A' : 'rgba(244,233,216,0.15)', fg: u.step === i + 1 ? '#F4E9D8' : '#A59FC4' }));
    const typeOpts = [['single', 'Single', 'One song', 'sun'], ['ep', 'EP', 'A short collection, usually 3 to 6 songs', 'dots'], ['album', 'Album', 'A full project, usually 7 songs or more', 'basket']].map(([k, label, sub, p]) => ({ label, sub, on: u.type === k, border: u.type === k ? '#E8A93A' : 'rgba(244,233,216,0.12)', cover: cover(p, C1),
      pick: () => { let t2 = tr; if (k === 'single') t2 = tr.slice(0, 1); else if (tr.length < 2) t2 = tr.concat([newTrack(1), newTrack(2)]); this.setTracks(t2, { type: k, rtab: 0 }); } }));
    const masterDefs = [['me', 'I own it (I paid for and control the recording)', 'Me'], ['label', 'A record label or distributor owns it', 'Label'], ['other', 'Someone else owns it (producer, studio, family estate)', 'Someone else']];
    const totalDur = tr.reduce((a, t) => a + (t.audio === 'done' ? t.dur : 0), 0);
    const tracks = tr.map((t, i) => {
      const title = multi ? t.title : (u.title || 'Your song');
      return { n: i + 1, title: title || 'Untitled track', multi, single: !multi, titleAria: 'Title of track ' + (i + 1), progressAria: 'Upload progress for track ' + (i + 1),
        audioIdle: t.audio === 'idle', audioBusy: t.audio === 'busy', audioDone: t.audio === 'done', pct: t.pct, dur: t.audio === 'done' ? mmss(t.dur) : '–', file: 'track-' + (i + 1) + '.wav',
        border: t.audio === 'done' ? 'rgba(125,176,127,0.35)' : 'rgba(244,233,216,0.08)', isFirst: i === 0, isLast: i === tr.length - 1, upOpacity: i === 0 ? 0.35 : 1, downOpacity: i === tr.length - 1 ? 0.35 : 1,
        upAria: 'Move track ' + (i + 1) + ' up', downAria: 'Move track ' + (i + 1) + ' down', removeAria: 'Remove track ' + (i + 1),
        masterShort: masterDefs.find(m => m[0] === t.master)[2], writersShort: t.writers.map(w => (w.name || 'Unnamed') + ' ' + (w.share || 0) + '%').join(', '),
        setTitle: (e) => this.setTracks(tr.map(x => x.key === t.key ? Object.assign({}, x, { title: e.target.value }) : x)),
        upload: () => this.uploadTrack(t.key),
        up: () => { if (i === 0) return; const c = tr.slice(); [c[i - 1], c[i]] = [c[i], c[i - 1]]; this.setTracks(c); },
        down: () => { if (i === tr.length - 1) return; const c = tr.slice(); [c[i + 1], c[i]] = [c[i], c[i + 1]]; this.setTracks(c); },
        remove: () => { if (tr.length <= 1) return; this.setTracks(tr.filter(x => x.key !== t.key), { rtab: 0 }); } };
    });
    const ri = Math.min(u.rtab, tr.length - 1); const cur = tr[ri];
    const setCur = (patch) => this.setTracks(tr.map((x, j) => j === ri ? Object.assign({}, x, patch) : x));
    const rightsTabs = tr.map((t, i) => { const ok = this.trackOk(t); const on = i === ri; return { label: (i + 1) + '. ' + (t.title || 'Untitled'), on, mark: ok ? '✓' : '!', dot: ok ? '#9DCC9F' : '#E8A93A', bg: on ? '#F4E9D8' : 'transparent', fg: on ? '#16132E' : '#F4E9D8', border: on ? '#F4E9D8' : 'rgba(244,233,216,0.25)', pick: () => this.setUp({ rtab: i, err: '' }) }; });
    const masterOpts = masterDefs.map(([k, label]) => ({ label, group: 'master-' + cur.key, on: cur.master === k, border: cur.master === k ? '#E8A93A' : 'rgba(244,233,216,0.1)', pick: () => setCur({ master: k }) }));
    const setW = (wi, k) => (e) => setCur({ writers: cur.writers.map((x, j) => j === wi ? Object.assign({}, x, { [k]: e.target.value }) : x) });
    const writers = cur.writers.map((w, wi) => ({ name: w.name, role: w.role, share: w.share, setName: setW(wi, 'name'), setRole: setW(wi, 'role'), setShare: setW(wi, 'share'), remove: () => { if (cur.writers.length > 1) setCur({ writers: cur.writers.filter((_, j) => j !== wi) }); } }));
    const splitTotal = cur.writers.reduce((a, w) => a + (parseFloat(w.share) || 0), 0);
    const splitOk = Math.abs(splitTotal - 100) < 0.01;
    const rt = { heading: multi ? 'TRACK ' + (ri + 1) + ': ' + (cur.title || 'UNTITLED').toUpperCase() : 'THIS SONG', splitText: 'Total shares: ' + splitTotal + '%' + (splitOk ? ' ✓' : ' (must be 100%)'), splitColor: splitOk ? '#9DCC9F' : '#E8A93A' };
    const noun = u.type === 'single' ? 'song' : u.type === 'ep' ? 'EP' : 'album';
    const up = {
      s1: u.step === 1, s2: u.step === 2, s3: u.step === 3, s4: u.step === 4, s5: u.step === 5, showNav: u.step < 5, first: u.step === 1, backOpacity: u.step === 1 ? 0.4 : 1, multi,
      nextLabel: u.step === 4 ? 'Submit ' + noun + ' for review' : 'Continue', title: u.title, genre: u.genre, lang: u.lang, date: u.date, dateLabel: this.fmtDate(u.date),
      typeName, typeLower: noun, titleLabel: u.type === 'single' ? 'Song title' : typeName + ' title', titlePlaceholder: u.type === 'single' ? 'e.g. Harmattan Love' : 'e.g. Dry Season',
      artIdle: !u.art, artDone: u.art, artBorder: u.art ? 'rgba(125,176,127,0.6)' : 'rgba(244,233,216,0.2)', artLabel: multi ? typeName + ' cover artwork' : 'Cover artwork',
      tracksTitle: multi ? 'Tracklist' : 'Master audio', trackSummary: tr.length + (tr.length === 1 ? ' track' : ' tracks') + (totalDur ? ' · ' + mmss(totalDur) + ' uploaded' : ''),
      tracksHelp: multi ? 'Add each song in the order listeners should hear it. Use the arrows to reorder. WAV or FLAC preferred, MP3 320 kbps accepted. We create the streaming versions and 30-second previews.' : 'Upload your best-quality master. WAV or FLAC preferred, MP3 320 kbps accepted. We create the streaming versions and the 30-second preview.',
      rightsHelp: multi ? 'Every track can have different owners and writers. Fill in each track; a tick shows when its splits are complete. If they are all the same, fill in one and copy it to the rest.' : 'Tell us who owns this song. A song can have several rights-holders, and we need permission from all of them before it goes live.',
      confirm1: multi ? 'I confirm every track is original, or I have written permission from every rights-holder to distribute it on Northern Music.' : 'I confirm this is original music, or I have written permission from every rights-holder to distribute it on Northern Music.',
      docIdle: !u.doc, docDone: u.doc, c1: u.c1, c2: u.c2, hasErr: !!u.err, err: u.err
    };
    const upField = (k) => (e) => this.setUp({ [k]: e.target.value, err: '' });

    // audience
    const audTiles = [{ label: 'Monthly listeners', value: '48,200', sub: 'Unique people this month' }, { label: 'Returning listeners', value: '61%', sub: 'Listened last month too' }, { label: 'Premium share', value: '22%', sub: 'Of listeners hearing full songs' }, { label: 'Listening on Android', value: '84%', sub: 'The rest on the website' }];
    const regData = [['Northern Region', 46], ['Upper East', 14], ['Greater Accra', 13], ['Savannah', 9], ['Upper West', 7], ['North East', 6], ['Ashanti', 5]];
    const regions = regData.map(([label, x]) => ({ label, value: x + '%', pct: (x / 46 * 100).toFixed(1) }));
    const townData = [['Tamale', 17800], ['Bolgatanga', 4100], ['Accra', 3900], ['Yendi', 2600], ['Damongo', 1900], ['Wa', 1650], ['Walewale', 1200]];
    const towns = townData.map(([label, x]) => ({ label, value: n(x), pct: (x / 17800 * 100).toFixed(1) }));
    const ageData = [['13–17', 9], ['18–24', 38], ['25–34', 31], ['35–44', 14], ['45+', 8]];
    const ages = ageData.map(([label, x]) => ({ label, value: x + '%', pct: (x / 38 * 100).toFixed(1) }));

    const pf = s.pf; const covers = ['sun', 'smock', 'dots', 'basket'];
    const allLangs = ['Dagbani', 'Dagaare', 'Gurune', 'Kusaal', 'Mampruli', 'Gonja', 'English'];

    return {
      verified, applicant: !verified, me: ME, meName: pf.name, statusLabel: verified ? 'Verified artist (demo)' : 'Application in review', statusColor: verified ? '#9DCC9F' : '#E8A93A',
      demo: { verified: { on: verified, bg: verified ? '#E8A93A' : 'transparent', fg: verified ? '#16132E' : '#CFC9E6' }, applicant: { on: !verified, bg: !verified ? '#E8A93A' : 'transparent', fg: !verified ? '#16132E' : '#CFC9E6' } },
      asVerified: () => this.setState({ mode: 'verified' }), asApplicant: () => this.setState({ mode: 'applicant' }),
      appSteps: [['Submitted', 'Done', '18 Dec 2026', '#9DCC9F', '#4E7A52'], ['Identity check', 'In progress', 'Our team is confirming your ID.', '#E8A93A', '#E8A93A'], ['Rights check', 'Waiting', 'We review proof of rights for your first songs.', '#A59FC4', 'rgba(244,233,216,0.3)'], ['Approved', 'Waiting', 'You can submit music and see your statistics.', '#A59FC4', 'rgba(244,233,216,0.3)']].map((x, i) => ({ n: i + 1, title: x[0], state: x[1], text: x[2], color: x[3], dot: x[4], border: i === 1 ? 'rgba(232,169,58,0.5)' : 'rgba(244,233,216,0.06)' })),
      navItems, v, pageKicker: titles[s.view][0], pageTitle: titles[s.view][1], showRange: s.view === 'overview',
      goUpload: () => this.setState({ view: 'upload', up: Object.assign({}, this.state.up, u.step === 5 ? { step: 1, type: 'single', title: '', genre: '', date: '', art: false, doc: false, c1: false, c2: false, rtab: 0 } : {}), tracks: u.step === 5 ? [newTrack(0)] : this.state.tracks }),
      goMusic: () => this.setState({ view: 'music', musicTab: 'all' }),
      ranges: [['7', '7 days'], ['28', '28 days'], ['90', '90 days'], ['12m', '12 months']].map(([k, label]) => ({ label, on: s.range === k, bg: s.range === k ? '#F4E9D8' : 'transparent', fg: s.range === k ? '#16132E' : '#CFC9E6', pick: () => this.setState({ range: k, hover: null }) })),
      tiles, chart, clearHover: () => this.setState({ hover: null }), showTable: s.table, showChart: !s.table, tableLabel: s.table ? 'Show chart' : 'Show as table', toggleTable: () => this.setState({ table: !s.table }),
      topSongs, pending, musicTabs, songs, hasSongs: songs.length > 0, noSongs: songs.length === 0, emptySongsText: s.musicTab === 'draft' ? 'You have no drafts. Unfinished submissions are saved here.' : 'No songs with this status.',
      upSteps, up, typeOpts, tracks, rightsTabs, rt, masterOpts, writers,
      addWriter: () => setCur({ writers: cur.writers.concat([{ name: '', role: '', share: '' }]) }),
      copyRights: () => { this.setTracks(tr.map(x => Object.assign({}, x, { master: cur.master, writers: cur.writers.map(w => Object.assign({}, w)) }))); this.toast('Copied track ' + (ri + 1) + '\'s rights to all ' + tr.length + ' tracks'); },
      addTrack: () => this.setTracks(tr.concat([newTrack(tr.length)])),
      upTitle: upField('title'), upGenre: upField('genre'), upLang: upField('lang'), upDate: upField('date'),
      upC1: (e) => this.setUp({ c1: e.target.checked, err: '' }), upC2: (e) => this.setUp({ c2: e.target.checked, err: '' }),
      pickArt: () => this.setUp({ art: true, err: '' }), pickDoc: () => this.setUp({ doc: true, err: '' }),
      upNext: () => this.upNext(), upBack: () => this.setUp({ step: Math.max(1, u.step - 1), err: '' }),
      audTiles, regions, towns, ages,
      earn: { mine: '38,412', all: '1,204,880', share: '3.19%' },
      downloadCsv: () => this.toast('Statement CSV downloaded (demo)'), changePayout: () => this.toast('Payout changes need a confirmation code by SMS (demo)'),
      pf: { name: pf.name, bio: pf.bio, town: pf.town, links: pf.links, count: pf.bio.length, countColor: pf.bio.length > 600 ? '#FFB59C' : '#A59FC4', banner: cover(covers[pf.coverIdx], C1), langsLabel: pf.langs.join(', ') },
      pfName: (e) => this.setState({ pf: Object.assign({}, pf, { name: e.target.value }) }), pfBio: (e) => this.setState({ pf: Object.assign({}, pf, { bio: e.target.value }) }),
      pfTown: (e) => this.setState({ pf: Object.assign({}, pf, { town: e.target.value }) }), pfLinks: (e) => this.setState({ pf: Object.assign({}, pf, { links: e.target.value }) }),
      pfLangs: allLangs.map(l => { const on = pf.langs.includes(l); return { label: l, on, bg: on ? '#F4E9D8' : 'transparent', fg: on ? '#16132E' : '#F4E9D8', border: on ? '#F4E9D8' : 'rgba(244,233,216,0.25)', toggle: () => this.setState({ pf: Object.assign({}, pf, { langs: on ? pf.langs.filter(x => x !== l) : pf.langs.concat([l]) }) }) }; }),
      saveProfile: () => this.toast(pf.bio.length > 600 ? 'Your biography is too long. Keep it under 600 characters.' : 'Profile saved. Name changes go to review.'),
      toastImg: () => this.toast('Photo upload opens your gallery (demo)'), cycleCover: () => this.setState({ pf: Object.assign({}, pf, { coverIdx: (pf.coverIdx + 1) % covers.length }) }),
      toast: s.toast || '', hasToast: !!s.toast
    };
  }
}

export default ArtistStudio;
