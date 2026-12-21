import React from 'react';
import Portrait from '../components/Portrait.jsx';
import TrackRow from '../components/TrackRow.jsx';
import '../styles/listener.css';

const PRICE = { monthly: 10, annual: 100 }; // proposed, not final. Keep configurable.
const PREVIEW_SEC = 30;

function cover(p, c) {
  const a = c[0], b = c[1], d = c[2];
  switch (p) {
    case 'smock': return `repeating-linear-gradient(90deg, ${a} 0 10px, ${b} 10px 13px, ${a} 13px 20px, ${d} 20px 22px)`;
    case 'basket': return `repeating-radial-gradient(circle at 50% 50%, ${a} 0 10px, ${b} 10px 18px, ${d} 18px 22px)`;
    case 'sun': return `radial-gradient(circle at 70% 32%, ${d} 0 18%, transparent 18.5%), repeating-linear-gradient(0deg, ${a} 0 14px, ${b} 14px 28px)`;
    case 'sirigu': return `linear-gradient(135deg, ${a} 25%, transparent 25%) -14px 0/28px 28px, linear-gradient(225deg, ${a} 25%, transparent 25%) -14px 0/28px 28px, linear-gradient(315deg, ${a} 25%, transparent 25%) 0 0/28px 28px, linear-gradient(45deg, ${a} 25%, ${b} 25%) 0 0/28px 28px`;
    case 'mosque': return `radial-gradient(circle at 50% 108%, ${d} 0 34%, transparent 34.5%), repeating-linear-gradient(90deg, ${a} 0 22px, ${b} 22px 27px)`;
    case 'dots': return `radial-gradient(${d} 2.5px, transparent 3px) 0 0/16px 16px, ${a}`;
    case 'weave': return `repeating-linear-gradient(45deg, transparent 0 8px, ${d} 8px 10px, transparent 10px 18px), repeating-linear-gradient(-45deg, ${a} 0 9px, ${b} 9px 18px)`;
    default: return a;
  }
}

const GENRES = [
  { id: 'simpa', name: 'Simpa', region: 'Dagbon · Tamale', blurb: 'Upbeat Dagbani pop built on Dagomba rhythms, made for weddings, outdoorings and late nights in Tamale.', p: 'smock', c: ['#C84F28', '#16132E', '#E8A93A'] },
  { id: 'gyil', name: 'Gyil', region: 'Upper West · Dagaaba', blurb: 'The wooden xylophone of the Upper West, with gourd resonators that buzz under every note.', p: 'mosque', c: ['#8A4B2A', '#C98A4B', '#F4E9D8'] },
  { id: 'kologo', name: 'Kologo', region: 'Upper East · Frafra', blurb: 'Two-string lute music from the Bolgatanga area: storytelling, proverbs and hypnotic grooves.', p: 'basket', c: ['#2E6F6A', '#E8A93A', '#16132E'] },
  { id: 'bawa', name: 'Bawa', region: 'Upper West · Dagaaba', blurb: 'Energetic Dagaaba dance music led by gyil and drums, played at festivals and harvest time.', p: 'sun', c: ['#4E7A52', '#16132E', '#E8A93A'] },
  { id: 'damba', name: 'Damba & Lunsi', region: 'Dagbon · Yendi', blurb: 'Festival music and the talking drums of the Lunsi, the drummer-historians of Dagbon.', p: 'sirigu', c: ['#16132E', '#C84F28', '#F4E9D8'] },
  { id: 'gospel', name: 'Northern Gospel', region: 'Across the North', blurb: 'Worship and praise songs in Dagbani, Dagaare, Gurune and more.', p: 'dots', c: ['#3A3470', '#E8A93A', '#F4E9D8'] },
  { id: 'hiphop', name: 'Northern Hip-hop', region: 'Tamale · Bolga · Wa', blurb: 'Rap and hiplife in local languages, telling city stories from the North.', p: 'weave', c: ['#1F1B3A', '#C84F28', '#E8A93A'] },
  { id: 'fusion', name: 'Afro-Sahel Fusion', region: 'Across the North', blurb: 'Traditional instruments meet modern production: gyil, kologo and talking drum over new beats.', p: 'sun', c: ['#B8432A', '#2C2753', '#F4E9D8'] },
  { id: 'highlife', name: 'Northern Highlife', region: 'Mamprugu · Gonja', blurb: 'Guitar-led highlife sung in Mampruli, Gonja and Dagbani.', p: 'smock', c: ['#E8A93A', '#5A2E1E', '#F4E9D8'] }
];
const ARTISTS = [
  { id: 'zuwera', name: 'Zuwera Mahama', genre: 'simpa', lang: 'Dagbani', town: 'Tamale', listeners: '48,200', followers: '12,400', c: ['#C84F28', '#16132E', '#E8A93A'], skin: '#6B3E26', hat: 'wrap', bg: '#2C2753', bio: 'Zuwera sings simpa with a modern edge, mixing Dagbani wedding songs with crisp electronic drums. Fictional demo artist.' },
  { id: 'bayor', name: 'Bayor Dery', genre: 'gyil', lang: 'Dagaare', town: 'Lawra', listeners: '31,750', followers: '8,900', c: ['#8A4B2A', '#16132E', '#F4E9D8'], skin: '#4E2C1C', hat: 'cap', bg: '#3A2A22', bio: 'A gyil player from a family of musicians, recording funeral, festival and dance pieces with a small ensemble. Fictional demo artist.' },
  { id: 'akolgo', name: 'Akolgo Ayine', genre: 'kologo', lang: 'Gurune', town: 'Bolgatanga', listeners: '27,300', followers: '7,150', c: ['#2E6F6A', '#16132E', '#E8A93A'], skin: '#5A3420', hat: 'cap', bg: '#1E3B3A', bio: 'Kologo storyteller whose songs follow market days, harvests and long roads. Fictional demo artist.' },
  { id: 'wumpini', name: 'Wumpini Voices', genre: 'gospel', lang: 'Dagbani', town: 'Tamale', listeners: '22,900', followers: '6,300', c: ['#3A3470', '#16132E', '#E8A93A'], skin: '#6B3E26', hat: 'wrap', bg: '#2C2753', bio: 'A gospel choir singing praise in Dagbani with call-and-response harmonies. Fictional demo artist.' },
  { id: 'nadaa', name: 'Nadaa Yakubu', genre: 'hiphop', lang: 'Dagbani · English', town: 'Tamale', listeners: '54,100', followers: '15,800', c: ['#1F1B3A', '#C84F28', '#E8A93A'], skin: '#5A3420', hat: 'none', bg: '#3B1F24', bio: 'Rapper who switches between Dagbani and English to tell stories about growing up in Tamale. Fictional demo artist.' },
  { id: 'sangbana', name: 'Sangbana Drum Collective', genre: 'damba', lang: 'Dagbani', town: 'Yendi', listeners: '15,600', followers: '4,200', c: ['#16132E', '#C84F28', '#F4E9D8'], skin: '#4E2C1C', hat: 'cap', bg: '#3A1E1A', bio: 'Drum ensemble recording festival rhythms and praise drumming. Fictional demo artist.' },
  { id: 'asibi', name: 'Asibi Atinga', genre: 'fusion', lang: 'Kusaal', town: 'Bawku', listeners: '39,800', followers: '10,100', c: ['#B8432A', '#2C2753', '#E8A93A'], skin: '#6B3E26', hat: 'wrap', bg: '#26304A', bio: 'Singer-producer blending Kusaal vocals, gyil samples and modern bass. Fictional demo artist.' },
  { id: 'issah', name: 'Issah Bandoh', genre: 'highlife', lang: 'Mampruli', town: 'Nalerigu', listeners: '18,250', followers: '5,050', c: ['#E8A93A', '#5A2E1E', '#F4E9D8'], skin: '#4E2C1C', hat: 'cap', bg: '#3A2E1A', bio: 'Highlife guitarist and singer writing in Mampruli about home and family. Fictional demo artist.' }
];
const TRACKS = [
  ['t1', 'Harmattan Love', 'zuwera', 'simpa', 242, '214K', '2026', 'sun'],
  ['t2', 'Tamale Nights', 'zuwera', 'simpa', 221, '182K', '2025', 'smock'],
  ['t3', 'Shea Season', 'zuwera', 'simpa', 198, '96K', '2025', 'dots'],
  ['t4', 'Gyil for Grandmother', 'bayor', 'gyil', 312, '141K', '2026', 'mosque'],
  ['t5', 'Lawra Sunrise', 'bayor', 'gyil', 260, '88K', '2025', 'sun'],
  ['t6', 'Kobine Steps', 'bayor', 'bawa', 235, '73K', '2024', 'sirigu'],
  ['t7', 'Bolga Market Day', 'akolgo', 'kologo', 245, '120K', '2026', 'basket'],
  ['t8', 'Red Earth Road', 'akolgo', 'kologo', 227, '64K', '2025', 'weave'],
  ['t9', 'Basket Weaver', 'akolgo', 'kologo', 270, '51K', '2024', 'basket'],
  ['t10', 'Naawuni Tuma', 'wumpini', 'gospel', 255, '110K', '2026', 'dots'],
  ['t11', 'Morning Grace', 'wumpini', 'gospel', 232, '67K', '2025', 'sun'],
  ['t12', 'Kalpohin Hustle', 'nadaa', 'hiphop', 201, '236K', '2026', 'weave'],
  ['t13', 'Smock & Sneakers', 'nadaa', 'hiphop', 185, '190K', '2025', 'smock'],
  ['t14', 'Sixteen Bars in Dagbani', 'nadaa', 'hiphop', 178, '102K', '2025', 'sirigu'],
  ['t15', 'Damba Moon', 'sangbana', 'damba', 370, '58K', '2025', 'sun'],
  ['t16', 'Talking Drum Letter', 'sangbana', 'damba', 288, '41K', '2024', 'sirigu'],
  ['t17', 'White Volta', 'asibi', 'fusion', 251, '158K', '2026', 'weave'],
  ['t18', 'Bawku Blue Hour', 'asibi', 'fusion', 216, '92K', '2025', 'dots'],
  ['t19', 'Sahel Sun', 'asibi', 'fusion', 209, '77K', '2024', 'sun'],
  ['t20', 'Nalerigu Highlife', 'issah', 'highlife', 262, '69K', '2026', 'smock'],
  ['t21', 'Gambaga Escarpment', 'issah', 'highlife', 280, '38K', '2025', 'mosque'],
  ['t22', 'Harvest Gyil', 'bayor', 'gyil', 274, '44K', '2026', 'sun'],
  ['t23', 'Black Volta Crossing', 'bayor', 'gyil', 301, '39K', '2026', 'weave'],
  ['t24', 'Kobine Night', 'bayor', 'bawa', 228, '35K', '2026', 'sirigu'],
  ['t25', 'Keys of the Elders', 'bayor', 'gyil', 336, '29K', '2026', 'mosque'],
  ['t26', 'Navrongo Bus', 'akolgo', 'kologo', 219, '33K', '2025', 'smock'],
  ['t27', 'Proverbs for My Son', 'akolgo', 'kologo', 262, '30K', '2025', 'dots'],
  ['t28', 'Rain Will Come', 'akolgo', 'kologo', 241, '27K', '2025', 'sun'],
  ['t29', 'Granary Song', 'akolgo', 'kologo', 255, '22K', '2025', 'basket']
].map((r, i) => ({ id: r[0], title: r[1], artist: r[2], genre: r[3], dur: r[4], plays: r[5], year: r[6], p: r[7], i }));
const PLAYLISTS = [
  { id: 'fresh', name: 'Fresh from the North', desc: 'New releases from Northern artists, refreshed every Friday.', tracks: ['t1', 't4', 't7', 't10', 't12', 't17', 't20'], p: 'smock', c: ['#C84F28', '#16132E', '#E8A93A'] },
  { id: 'afterdark', name: 'Tamale After Dark', desc: 'Simpa and hip-hop for late drives through the city.', tracks: ['t2', 't12', 't13', 't1', 't18', 't14'], p: 'dots', c: ['#1F1B3A', '#C84F28', '#E8A93A'] },
  { id: 'market', name: 'Market Day Morning', desc: 'Kologo and gyil to start the day.', tracks: ['t7', 't5', 't9', 't8', 't4'], p: 'basket', c: ['#2E6F6A', '#E8A93A', '#16132E'] },
  { id: 'festival', name: 'Festival Season', desc: 'Damba, Bawa and simpa energy for celebrations.', tracks: ['t15', 't6', 't16', 't3', 't20'], p: 'sirigu', c: ['#16132E', '#C84F28', '#F4E9D8'] },
  { id: 'worship', name: 'Sunday Worship', desc: 'Praise and worship from across the North.', tracks: ['t10', 't11'], p: 'dots', c: ['#3A3470', '#E8A93A', '#F4E9D8'] },
  { id: 'strings', name: 'Strings & Keys of the Savanna', desc: 'Gyil and kologo, nothing else.', tracks: ['t4', 't7', 't5', 't9', 't8', 't6'], p: 'mosque', c: ['#8A4B2A', '#C98A4B', '#F4E9D8'] }
];
const ALBUMS = [
  { id: 'dry', title: 'Dry Season', type: 'EP', artist: 'zuwera', year: '2026', tracks: ['t1', 't2', 't3'], p: 'sun', blurb: 'Three simpa songs about love and heat in the months of the Harmattan.' },
  { id: 'lawra', title: 'Songs from Lawra', type: 'Album', artist: 'bayor', year: '2026', tracks: ['t4', 't22', 't5', 't23', 't6', 't24', 't25'], p: 'mosque', blurb: 'Gyil pieces recorded with family, from quiet remembrance to festival dance.' },
  { id: 'redearth', title: 'Red Earth Road', type: 'Album', artist: 'akolgo', year: '2025', tracks: ['t7', 't26', 't8', 't27', 't28', 't9', 't29'], p: 'basket', blurb: 'Kologo stories from the road between Bolgatanga and the villages around it.' },
  { id: 'northside', title: 'North Side Tapes', type: 'EP', artist: 'nadaa', year: '2025', tracks: ['t12', 't13', 't14'], p: 'weave', blurb: 'Dagbani and English verses about hustle, family and the city.' },
  { id: 'volta', title: 'White Volta', type: 'EP', artist: 'asibi', year: '2026', tracks: ['t17', 't18', 't19'], p: 'dots', blurb: 'Kusaal vocals over gyil samples and deep bass, named for the river.' }
];
const LANGS = ['Dagbani', 'Dagaare', 'Gurune', 'Kusaal', 'Mampruli'];
const SOUND = {
  simpa: { bpm: 112, inst: 'pluck', mode: 'min', kick: 'four', bell: false },
  gyil: { bpm: 126, inst: 'gyil', mode: 'min', kick: 'sparse', bell: false },
  kologo: { bpm: 100, inst: 'kologo', mode: 'min', kick: 'sparse', bell: false },
  bawa: { bpm: 134, inst: 'gyil', mode: 'maj', kick: 'four', bell: true },
  damba: { bpm: 118, inst: 'drum', mode: 'min', kick: 'sparse', bell: true },
  gospel: { bpm: 94, inst: 'keys', mode: 'maj', kick: 'soft', bell: false },
  hiphop: { bpm: 88, inst: 'pluck', mode: 'min', kick: 'boom', bell: false },
  fusion: { bpm: 104, inst: 'gyil', mode: 'min', kick: 'four', bell: false },
  highlife: { bpm: 116, inst: 'guitar', mode: 'maj', kick: 'soft', bell: true }
};
const SCALES = { min: [1, 6 / 5, 4 / 3, 3 / 2, 9 / 5, 2, 12 / 5, 8 / 3], maj: [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2] };
const CREDITS = { zuwera: ['Z. Mahama', 'Demo Studio Tamale'], bayor: ['B. Dery (arr.)', 'Demo Studio Wa'], akolgo: ['A. Ayine', 'Demo Studio Bolga'], wumpini: ['Wumpini Voices', 'Demo Studio Tamale'], nadaa: ['N. Yakubu', 'Demo Beats Kalpohin'], sangbana: ['Traditional (arr. Sangbana)', 'Demo Field Recording'], asibi: ['A. Atinga', 'Demo Studio Bawku'], issah: ['I. Bandoh', 'Demo Studio Nalerigu'] };

const TR = {}; TRACKS.forEach(t => { TR[t.id] = t; });
const AR = {}; ARTISTS.forEach(a => { AR[a.id] = a; });
const GR = {}; GENRES.forEach(g => { GR[g.id] = g; });
const PL = {}; PLAYLISTS.forEach(p => { PL[p.id] = p; });
const AL = {}; const TR_AL = {}; ALBUMS.forEach(a => { AL[a.id] = a; a.tracks.forEach(t => { TR_AL[t] = a.id; }); });
function fmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function tcolors(t) { return t.i % 2 ? GR[t.genre].c : AR[t.artist].c; }
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const SAMPLE_PAYMENTS = [
  { date: '21 Nov 2026', desc: 'Premium monthly', method: 'MTN MoMo', ref: 'NM-DEMO-48213', amount: '10.00', status: 'Paid' },
  { date: '21 Oct 2026', desc: 'Premium monthly', method: 'MTN MoMo', ref: 'NM-DEMO-39077', amount: '10.00', status: 'Paid' }
];

class ListenerApp extends React.Component {
  render() {
    const V = this.renderVals();
    return (
      <>
<div className="nm" style={{ minHeight: "100vh", background: "#16132E", color: "#F4E9D8", fontFamily: "Inter, system-ui, sans-serif", display: "flex", flexDirection: "column" }}>

{/* Demo bar */}
<div className="demo-bar" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px", padding: "8px 20px", background: "#0E0C20", borderBottom: "1px solid rgba(244,233,216,0.08)", fontSize: "12px" }}>
<span style={{ fontWeight: "700", letterSpacing: "0.08em", color: "#16132E", background: "#E8A93A", padding: "3px 8px", borderRadius: "4px" }}>PROTOTYPE</span>
<span className="nm-demo-note" style={{ color: "#A59FC4", flex: "1", minWidth: "200px" }}>All artists, songs, numbers and payments are fictional demonstration content.</span>
<span style={{ color: "#A59FC4" }}>View as</span>
<div style={{ display: "flex", gap: "4px", background: "#1C1939", padding: "3px", borderRadius: "8px" }}>
<button onClick={V.asGuest} aria-pressed={V.demo.guest.on} style={{ border: "0", cursor: "pointer", padding: "6px 10px", borderRadius: "6px", font: "inherit", fontSize: "12px", fontWeight: "600", background: V.demo.guest.bg, color: V.demo.guest.fg }}>Guest</button>
<button onClick={V.asFree} aria-pressed={V.demo.free.on} style={{ border: "0", cursor: "pointer", padding: "6px 10px", borderRadius: "6px", font: "inherit", fontSize: "12px", fontWeight: "600", background: V.demo.free.bg, color: V.demo.free.fg }}>Free listener</button>
<button onClick={V.asPremium} aria-pressed={V.demo.premium.on} style={{ border: "0", cursor: "pointer", padding: "6px 10px", borderRadius: "6px", font: "inherit", fontSize: "12px", fontWeight: "600", background: V.demo.premium.bg, color: V.demo.premium.fg }}>Premium</button>
</div>
<a href="#/studio" style={{ color: "#F4E9D8", textDecoration: "none", padding: "6px 10px", border: "1px solid rgba(244,233,216,0.2)", borderRadius: "6px", fontWeight: "600" }}>Artist Studio</a>
<a href="#/admin" style={{ color: "#F4E9D8", textDecoration: "none", padding: "6px 10px", border: "1px solid rgba(244,233,216,0.2)", borderRadius: "6px", fontWeight: "600" }}>Admin Console</a>
<label style={{ display: "flex", alignItems: "center", gap: "6px", color: "#CFC9E6", cursor: "pointer" }}><input type="checkbox" checked={V.offline} onChange={V.toggleOffline} style={{ accentColor: "#C84F28", width: "16px", height: "16px" }} />Simulate offline</label>
</div>

<div style={{ display: "flex", flex: "1", minHeight: "0" }}>

{/* Sidebar */}
<aside className="nm-side" style={{ width: "248px", flexShrink: "0", padding: "22px 16px", borderRight: "1px solid rgba(244,233,216,0.07)", background: "#120F27", display: "flex", flexDirection: "column", gap: "22px" }}>
<button onClick={V.goHome} aria-label="Northern Music home" style={{ display: "flex", alignItems: "center", gap: "10px", background: "none", border: "0", padding: "4px 6px", cursor: "pointer", color: "#F4E9D8", textAlign: "left" }}>
<svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#C84F28"></rect><circle cx="29" cy="11" r="4" fill="#E8A93A"></circle><rect x="8" y="17" width="3.2" height="15" rx="1.6" fill="#F4E9D8"></rect><rect x="13.6" y="13" width="3.2" height="19" rx="1.6" fill="#F4E9D8"></rect><rect x="19.2" y="19" width="3.2" height="13" rx="1.6" fill="#F4E9D8"></rect><rect x="24.8" y="22" width="3.2" height="10" rx="1.6" fill="#F4E9D8"></rect><rect x="30.4" y="25" width="3.2" height="7" rx="1.6" fill="#F4E9D8"></rect></svg>
<span style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "800", fontSize: "17px", lineHeight: "1", letterSpacing: "0.02em" }}>NORTHERN<br /><span style={{ color: "#E8A93A" }}>MUSIC</span></span>
</button>
<nav aria-label="Main" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<button className="nm-nav" onClick={V.goHome} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 12px", border: "0", borderRadius: "10px", cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", textAlign: "left", background: V.nav.home.bg, color: V.nav.home.fg }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"></path></svg>Home</button>
<button className="nm-nav" onClick={V.goDiscover} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 12px", border: "0", borderRadius: "10px", cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", textAlign: "left", background: V.nav.discover.bg, color: V.nav.discover.fg }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z"></path></svg>Discover</button>
<button className="nm-nav" onClick={V.goSearch} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 12px", border: "0", borderRadius: "10px", cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", textAlign: "left", background: V.nav.search.bg, color: V.nav.search.fg }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>Search</button>
<button className="nm-nav" onClick={V.goLibrary} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 12px", border: "0", borderRadius: "10px", cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", textAlign: "left", background: V.nav.library.bg, color: V.nav.library.fg }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M4 4v16M9 4v16M14 5l5 15"></path></svg>Your Library</button>
<button className="nm-nav" onClick={V.goPremium} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 12px", border: "0", borderRadius: "10px", cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", textAlign: "left", background: V.nav.premium.bg, color: V.nav.premium.fg }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"></path></svg>Premium</button>
</nav>
<div>
<div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", color: "#A59FC4", padding: "0 12px 8px" }}>PLAYLISTS FOR YOU</div>
{(V.sidePlaylists || []).map((p, $index) => (<React.Fragment key={$index}>
<button className="nm-nav" onClick={p.open} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "7px 12px", border: "0", borderRadius: "10px", background: "transparent", cursor: "pointer", color: "#CFC9E6", font: "inherit", fontSize: "14px", textAlign: "left" }}>
<span style={{ width: "30px", height: "30px", borderRadius: "6px", flexShrink: "0", background: p.cover }}></span>
<span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</span>
</button>
</React.Fragment>))}
</div>
{V.showSideUpsell && (<>
<div style={{ marginTop: "auto", padding: "16px", borderRadius: "16px", background: "#221E42", border: "1px solid rgba(232,169,58,0.35)" }}>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "700", fontSize: "17px", lineHeight: "1.2" }}>Hear every song, start to finish</div>
<p style={{ margin: "8px 0 12px", fontSize: "13px", lineHeight: "1.5", color: "#CFC9E6" }}>Free listening is 30-second previews. Premium unlocks full songs.</p>
<button onClick={V.goPremium} style={{ width: "100%", padding: "10px", border: "0", borderRadius: "999px", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Go Premium</button>
</div>
</>)}
</aside>

{/* Main column */}
<main className="nm-main" style={{ flex: "999 1 560px", minWidth: "0", padding: "24px 36px 48px" }}>

{/* Top bar */}
<div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "26px", flexWrap: "wrap" }}>
<button onClick={V.back} aria-label="Go back" disabled={V.noBack} style={{ width: "44px", height: "44px", borderRadius: "22px", border: "0", background: "#221E42", color: "#F4E9D8", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: V.backOpacity }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>
<button className="nm-show-sm nm-mlogo" onClick={V.goHome} aria-label="Northern Music home" style={{ alignItems: "center", gap: "8px", background: "none", border: "0", padding: "0", cursor: "pointer", color: "#F4E9D8", textAlign: "left" }}><svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#C84F28"></rect><circle cx="29" cy="11" r="4" fill="#E8A93A"></circle><rect x="8" y="17" width="3.2" height="15" rx="1.6" fill="#F4E9D8"></rect><rect x="13.6" y="13" width="3.2" height="19" rx="1.6" fill="#F4E9D8"></rect><rect x="19.2" y="19" width="3.2" height="13" rx="1.6" fill="#F4E9D8"></rect><rect x="24.8" y="22" width="3.2" height="10" rx="1.6" fill="#F4E9D8"></rect><rect x="30.4" y="25" width="3.2" height="7" rx="1.6" fill="#F4E9D8"></rect></svg><span className="nm-mlogo-word" style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "800", fontSize: "14px", lineHeight: "1", letterSpacing: "0.02em" }}>NORTHERN<br /><span style={{ color: "#E8A93A" }}>MUSIC</span></span></button>
<button className="nm-hide-sm" onClick={V.goSearch} style={{ flex: "0 1 360px", display: "flex", alignItems: "center", gap: "10px", height: "44px", padding: "0 16px", borderRadius: "22px", border: "1px solid rgba(244,233,216,0.12)", background: "#1C1939", color: "#A59FC4", font: "inherit", fontSize: "14px", cursor: "pointer", textAlign: "left" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>Search songs, artists, genres</button>
<div style={{ flex: "1" }}></div>
{V.isGuest && (<>
<button className="nm-top-btn" onClick={V.goRegister} style={{ height: "44px", padding: "0 18px", borderRadius: "22px", border: "1px solid rgba(244,233,216,0.25)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Create account</button>
<button className="nm-top-btn" onClick={V.goLogin} style={{ height: "44px", padding: "0 22px", borderRadius: "22px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Sign in</button>
</>)}
{V.isFree && (<>
<button className="nm-top-btn" onClick={V.goPremium} style={{ height: "44px", padding: "0 18px", borderRadius: "22px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Go Premium</button>
</>)}
{V.signedIn && (<>
<button onClick={V.goProfile} aria-label="Your profile" style={{ display: "flex", alignItems: "center", gap: "10px", height: "44px", padding: "0 14px 0 4px", borderRadius: "22px", border: "0", background: "#221E42", color: "#F4E9D8", font: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
<span style={{ width: "36px", height: "36px", borderRadius: "18px", background: "#4E7A52", color: "#F4E9D8", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700" }}>{V.initials}</span>
<span className="nm-hide-sm">{V.userName}</span>
<span className="nm-plan-badge" style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.06em", padding: "3px 7px", borderRadius: "999px", background: V.planBadge.bg, color: V.planBadge.fg }}>{V.planBadge.label}</span>
</button>
</>)}
</div>

{/* Loading skeleton */}
{V.showLoading && (<>
<div aria-busy="true" aria-label="Loading" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
<div className="nm-sk" style={{ height: "220px", borderRadius: "24px" }}></div>
<div className="nm-sk" style={{ height: "22px", width: "240px", borderRadius: "6px" }}></div>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "18px" }}>
<div className="nm-sk" data-ar="1" style={{ aspectRatio: "1", borderRadius: "16px" }}></div><div className="nm-sk" data-ar="1" style={{ aspectRatio: "1", borderRadius: "16px" }}></div><div className="nm-sk" data-ar="1" style={{ aspectRatio: "1", borderRadius: "16px" }}></div><div className="nm-sk" data-ar="1" style={{ aspectRatio: "1", borderRadius: "16px" }}></div>
</div>
<div className="nm-sk" style={{ height: "58px", borderRadius: "12px" }}></div>
<div className="nm-sk" style={{ height: "58px", borderRadius: "12px" }}></div>
</div>
</>)}

{/* Offline / error state */}
{V.showOffline && (<>
<div role="alert" style={{ maxWidth: "520px", margin: "48px auto", textAlign: "center", padding: "40px 28px", borderRadius: "24px", background: "#1C1939", border: "1px solid rgba(244,233,216,0.08)" }}>
<div style={{ width: "96px", height: "96px", margin: "0 auto 18px", borderRadius: "48px", background: "repeating-linear-gradient(90deg, #2C2753 0 9px, #16132E 9px 12px, #2C2753 12px 18px, #C84F28 18px 20px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
<span style={{ width: "56px", height: "56px", borderRadius: "28px", background: "#16132E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F07A52" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0M12 19h.01M3 3l18 18"></path></svg></span>
</div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", margin: "0 0 8px" }}>You're offline</h2>
<p style={{ margin: "0 0 22px", color: "#CFC9E6", lineHeight: "1.6" }}>We can't reach Northern Music right now. Check your mobile data or Wi-Fi. What you were browsing will come back as soon as you reconnect.</p>
<button onClick={V.retry} style={{ height: "46px", padding: "0 26px", borderRadius: "23px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Try again</button>
</div>
</>)}

{/* HOME */}
{V.v.home && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
<section className="nm-stack" style={{ display: "flex", gap: "32px", alignItems: "center", padding: "32px", borderRadius: "28px", background: "#221E42", position: "relative", overflow: "hidden" }}>
<div className="nm-hide-sm" style={{ position: "absolute", right: "0", top: "0", bottom: "0", width: "38%", background: "repeating-linear-gradient(90deg, #2C2753 0 14px, #1C1939 14px 18px, #2C2753 18px 28px, #C84F28 28px 30px)", opacity: "0.55" }} aria-hidden="true"></div>
<div style={{ flex: "1 1 340px", position: "relative", minWidth: "0" }}>
<div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
<span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#16132E", background: "#E8A93A", padding: "4px 10px", borderRadius: "999px" }}>NEW RELEASE</span>
<span style={{ fontSize: "12px", fontWeight: "600", color: "#CFC9E6", border: "1px solid rgba(244,233,216,0.2)", padding: "3px 10px", borderRadius: "999px" }}>Demo content</span>
</div>
<p style={{ margin: "0 0 6px", color: "#CFC9E6", fontSize: "15px" }}>{V.greeting}</p>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "clamp(36px, 5.2vw, 64px)", lineHeight: "1", margin: "0 0 14px", letterSpacing: "-0.02em" }}>{V.hero.title}</h1>
<p style={{ margin: "0 0 22px", fontSize: "16px", lineHeight: "1.6", color: "#CFC9E6", maxWidth: "460px" }}>{V.hero.artistName} returns with a slow-burning simpa love song, sung in Dagbani over a dry-season groove.</p>
<div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
<button onClick={V.hero.play} style={{ display: "flex", alignItems: "center", gap: "10px", height: "50px", padding: "0 24px", borderRadius: "25px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#FFFFFF"></path></svg>{V.heroPlayLabel}</button>
<button onClick={V.hero.open} style={{ height: "50px", padding: "0 22px", borderRadius: "25px", border: "1px solid rgba(244,233,216,0.3)", background: "rgba(22,19,46,0.5)", color: "#F4E9D8", font: "inherit", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>View song</button>
</div>
</div>
<div className="nm-hero-art" style={{ position: "relative", flex: "0 0 auto", width: "270px", maxWidth: "100%", alignSelf: "center" }}>
<div data-ar="1" style={{ width: "100%", aspectRatio: "1", borderRadius: "20px", background: V.hero.cover, boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}></div>
<div style={{ position: "absolute", left: "-22px", bottom: "-14px", borderRadius: "50%", border: "5px solid #221E42" }}>
<Portrait artist={V.heroArtist} size="104" />
</div>
</div>
</section>

{V.notPremium && (<>
<div className="nm-stack" style={{ display: "flex", alignItems: "center", gap: "18px", padding: "18px 22px", borderRadius: "18px", background: "#2A2340", border: "1px solid rgba(232,169,58,0.4)" }}>
<div style={{ width: "46px", height: "46px", borderRadius: "23px", flexShrink: "0", background: "#E8A93A", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16132E" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v3M12 19v3M2 12h3M19 12h3"></path></svg></div>
<div style={{ flex: "1" }}>
<div style={{ fontWeight: "700", fontSize: "16px" }}>You're listening to 30-second previews</div>
<div style={{ fontSize: "14px", color: "#CFC9E6", marginTop: "3px" }}>Premium plays every song in full, with no audio ads. From GH₵{V.price.monthly} a month (proposed price).</div>
</div>
<button onClick={V.goPremium} style={{ height: "44px", padding: "0 20px", borderRadius: "22px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer", whiteSpace: "nowrap" }}>See Premium</button>
</div>
</>)}

<section>
<div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", margin: "0" }}>Trending in the North</h2>
<button onClick={V.goDiscover} style={{ background: "none", border: "0", color: "#F07A52", font: "inherit", fontWeight: "600", cursor: "pointer", padding: "8px" }}>See all</button>
</div>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.trending || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", margin: "0 0 14px" }}>New albums and EPs</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "18px" }}>
{(V.albums || []).map((al, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={al.open} style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span data-ar="1" style={{ position: "relative", width: "100%", aspectRatio: "1", borderRadius: "12px", background: al.cover }}><span style={{ position: "absolute", left: "8px", top: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: "0.06em", padding: "3px 8px", borderRadius: "999px", background: "rgba(22,19,46,0.88)", color: "#F4E9D8" }}>{al.typeUpper}</span></span>
<span style={{ fontWeight: "700", fontSize: "15px" }}>{al.title}</span>
<span style={{ fontSize: "13px", color: "#A59FC4" }}>{al.artistName} · {al.count} songs</span>
</button>
</React.Fragment>))}
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", margin: "0 0 14px" }}>Browse by genre</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "14px" }}>
{(V.genres || []).map((g, $index) => (<React.Fragment key={$index}>
<button onClick={g.open} style={{ position: "relative", height: "120px", borderRadius: "16px", border: "0", padding: "0", overflow: "hidden", cursor: "pointer", background: g.cover, textAlign: "left" }}>
<span style={{ position: "absolute", left: "10px", right: "10px", bottom: "10px", padding: "8px 10px", borderRadius: "10px", background: "rgba(22,19,46,0.88)", color: "#F4E9D8" }}>
<span style={{ display: "block", fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "700", fontSize: "16px" }}>{g.name}</span>
<span style={{ display: "block", fontSize: "12px", color: "#CFC9E6", marginTop: "2px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.region}</span>
</span>
</button>
</React.Fragment>))}
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", margin: "0 0 4px" }}>Artists to know</h2>
<p style={{ margin: "0 0 16px", color: "#A59FC4", fontSize: "14px" }}>Fictional demo artists, used to show how real profiles will look.</p>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "18px" }}>
{(V.artists || []).map((a, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={a.open} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "16px 10px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit" }}>
<Portrait artist={a.raw} size="120" />
<span style={{ fontWeight: "700", fontSize: "15px", textAlign: "center" }}>{a.name}</span>
<span style={{ fontSize: "12px", color: "#A59FC4" }}>{a.genreName} · {a.town}</span>
</button>
</React.Fragment>))}
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", margin: "0 0 14px" }}>Curated playlists</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "18px" }}>
{(V.playlists || []).map((p, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={p.open} style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "12px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span data-ar="1" style={{ width: "100%", aspectRatio: "1", borderRadius: "12px", background: p.cover }}></span>
<span style={{ fontWeight: "700", fontSize: "15px" }}>{p.name}</span>
<span style={{ fontSize: "13px", color: "#A59FC4", lineHeight: "1.45" }}>{p.desc}</span>
</button>
</React.Fragment>))}
</div>
</section>
</div>
</>)}

{/* DISCOVER */}
{V.v.discover && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "44px", margin: "0 0 6px", letterSpacing: "-0.02em" }}>Discover</h1>
<p style={{ margin: "0", color: "#CFC9E6", fontSize: "16px" }}>Sounds from Dagbon to the Upper West, in the languages they were sung in.</p>
</div>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Listen by language</h2>
<div role="group" aria-label="Filter by language" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
{(V.langChips || []).map((l, $index) => (<React.Fragment key={$index}>
<button onClick={l.pick} aria-pressed={l.on} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: `1px solid ${l.border}`, background: l.bg, color: l.fg, font: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>{l.label}</button>
</React.Fragment>))}
</div>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.langTracks || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</section>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Moods and moments</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "14px" }}>
{(V.moods || []).map((m, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={m.open} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px", borderRadius: "16px", border: "0", background: "#221E42", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span style={{ width: "64px", height: "64px", borderRadius: "12px", flexShrink: "0", background: m.cover }}></span>
<span><span style={{ display: "block", fontWeight: "700", fontSize: "16px" }}>{m.label}</span><span style={{ display: "block", fontSize: "13px", color: "#A59FC4", marginTop: "3px" }}>{m.sub}</span></span>
</button>
</React.Fragment>))}
</div>
</section>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>All genres</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "14px" }}>
{(V.genres || []).map((g, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={g.open} style={{ display: "flex", flexDirection: "column", borderRadius: "18px", border: "0", padding: "0", overflow: "hidden", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span style={{ height: "92px", background: g.cover }}></span>
<span style={{ padding: "14px 16px 16px" }}>
<span style={{ display: "block", fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "700", fontSize: "18px" }}>{g.name}</span>
<span style={{ display: "block", fontSize: "12px", color: "#E8A93A", margin: "3px 0 6px", fontWeight: "600" }}>{g.region}</span>
<span style={{ display: "block", fontSize: "13px", color: "#CFC9E6", lineHeight: "1.5" }}>{g.blurb}</span>
</span>
</button>
</React.Fragment>))}
</div>
</section>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>New releases</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "18px" }}>
{(V.newReleases || []).map((t, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={t.open} style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span data-ar="1" style={{ width: "100%", aspectRatio: "1", borderRadius: "12px", background: t.cover }}></span>
<span style={{ fontWeight: "700", fontSize: "15px" }}>{t.title}</span>
<span style={{ fontSize: "13px", color: "#A59FC4" }}>{t.artistName}</span>
</button>
</React.Fragment>))}
</div>
</section>
</div>
</>)}

{/* SEARCH */}
{V.v.search && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
<div>
<label htmlFor="nm-q" style={{ display: "block", fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "44px", fontWeight: "700", margin: "0 0 14px", letterSpacing: "-0.02em" }}>Search</label>
<div style={{ display: "flex", alignItems: "center", gap: "12px", height: "58px", padding: "0 20px", borderRadius: "29px", background: "#F4E9D8", color: "#16132E", maxWidth: "680px" }}>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16132E" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>
<input id="nm-q" type="search" value={V.q} onChange={V.onSearch} placeholder="Songs, artists, genres, languages or towns" autoComplete="off" style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", font: "inherit", fontSize: "17px", color: "#16132E", outline: "none" }} />
{V.hasQuery && (<><button onClick={V.clearSearch} aria-label="Clear search" style={{ width: "36px", height: "36px", border: "0", borderRadius: "18px", background: "rgba(22,19,46,0.1)", cursor: "pointer", color: "#16132E", fontSize: "18px" }}>×</button></>)}
</div>
</div>
{V.noQuery && (<>
<div>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.08em", color: "#A59FC4", marginBottom: "10px" }}>TRY SEARCHING FOR</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
{(V.suggestions || []).map((s, $index) => (<React.Fragment key={$index}>
<button onClick={s.pick} style={{ height: "40px", padding: "0 16px", borderRadius: "20px", border: "1px solid rgba(244,233,216,0.18)", background: "#1C1939", color: "#F4E9D8", font: "inherit", fontSize: "14px", cursor: "pointer" }}>{s.label}</button>
</React.Fragment>))}
</div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Browse all</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "14px" }}>
{(V.genres || []).map((g, $index) => (<React.Fragment key={$index}>
<button onClick={g.open} style={{ position: "relative", height: "110px", borderRadius: "16px", border: "0", padding: "0", overflow: "hidden", cursor: "pointer", background: g.cover, textAlign: "left" }}>
<span style={{ position: "absolute", left: "10px", bottom: "10px", padding: "6px 10px", borderRadius: "8px", background: "rgba(22,19,46,0.88)", color: "#F4E9D8", fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "700", fontSize: "15px" }}>{g.name}</span>
</button>
</React.Fragment>))}
</div>
</div>
</>)}
{V.hasResults && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
{V.sr.hasArtists && (<>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Artists</h2>
<div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
{(V.sr.artists || []).map((a, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={a.open} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 20px 12px 12px", borderRadius: "999px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit" }}>
<Portrait artist={a.raw} size="56" />
<span style={{ textAlign: "left" }}><span style={{ display: "block", fontWeight: "700" }}>{a.name}</span><span style={{ display: "block", fontSize: "13px", color: "#A59FC4" }}>Demo artist · {a.genreName}</span></span>
</button>
</React.Fragment>))}
</div>
</section>
</>)}
{V.sr.hasAlbums && (<>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Albums and EPs</h2>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
{(V.sr.albums || []).map((al, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={al.open} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px 18px 8px 8px", borderRadius: "14px", border: "0", background: "#1C1939", color: "#F4E9D8", font: "inherit", cursor: "pointer", textAlign: "left" }}><span style={{ width: "52px", height: "52px", borderRadius: "8px", background: al.cover }}></span><span><span style={{ display: "block", fontWeight: "700" }}>{al.title}</span><span style={{ display: "block", fontSize: "13px", color: "#A59FC4" }}>{al.type} · {al.artistName}</span></span></button>
</React.Fragment>))}
</div>
</section>
</>)}
{V.sr.hasTracks && (<>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Songs</h2>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.sr.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</section>
</>)}
{V.sr.hasGenres && (<>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Genres</h2>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
{(V.sr.genres || []).map((g, $index) => (<React.Fragment key={$index}>
<button onClick={g.open} style={{ display: "flex", alignItems: "center", gap: "10px", height: "52px", padding: "0 18px 0 6px", borderRadius: "26px", border: "0", background: "#221E42", color: "#F4E9D8", font: "inherit", fontWeight: "700", cursor: "pointer" }}><span style={{ width: "40px", height: "40px", borderRadius: "20px", background: g.cover }}></span>{g.name}</button>
</React.Fragment>))}
</div>
</section>
</>)}
</div>
</>)}
{V.noResults && (<>
<div style={{ maxWidth: "520px", margin: "20px auto", textAlign: "center", padding: "36px 24px" }}>
<div style={{ width: "110px", height: "110px", margin: "0 auto 18px", borderRadius: "55px", background: "repeating-radial-gradient(circle at 50% 50%, #2C2753 0 9px, #1C1939 9px 16px, #E8A93A 16px 18px)" }} aria-hidden="true"></div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 8px" }}>No matches for “{V.q}”</h2>
<p style={{ margin: "0", color: "#CFC9E6", lineHeight: "1.6" }}>Check the spelling, try the artist's stage name, or search by town or language. Our catalogue only includes music from Northern Ghana, so some artists may not be here yet.</p>
</div>
</>)}
</div>
</>)}

{/* GENRE */}
{V.v.genre && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
<div style={{ borderRadius: "26px", overflow: "hidden", background: "#1C1939" }}>
<div style={{ height: "150px", background: V.genre.cover }}></div>
<div style={{ padding: "22px 26px 26px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.06em" }}>GENRE · {V.genre.region}</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "48px", margin: "6px 0 8px", letterSpacing: "-0.02em" }}>{V.genre.name}</h1>
<p style={{ margin: "0 0 18px", color: "#CFC9E6", fontSize: "16px", lineHeight: "1.6", maxWidth: "640px" }}>{V.genre.blurb}</p>
<button onClick={V.genre.playAll} style={{ display: "flex", alignItems: "center", gap: "10px", height: "48px", padding: "0 22px", borderRadius: "24px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#FFFFFF"></path></svg>Play {V.genre.name}</button>
</div>
</div>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Popular {V.genre.name} songs</h2>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.genre.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</section>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Artists in {V.genre.name}</h2>
<div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
{(V.genre.artists || []).map((a, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={a.open} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 20px 12px 12px", borderRadius: "999px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit" }}>
<Portrait artist={a.raw} size="56" />
<span style={{ textAlign: "left" }}><span style={{ display: "block", fontWeight: "700" }}>{a.name}</span><span style={{ display: "block", fontSize: "13px", color: "#A59FC4" }}>{a.town} · {a.lang}</span></span>
</button>
</React.Fragment>))}
</div>
</section>
</div>
</>)}

{/* ARTIST */}
{V.v.artist && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
<div style={{ borderRadius: "28px", overflow: "hidden", background: "#1C1939" }}>
<div style={{ height: "170px", background: V.artist.banner }}></div>
<div className="nm-stack" style={{ display: "flex", gap: "24px", alignItems: "flex-end", padding: "0 28px 26px", marginTop: "-70px" }}>
<div style={{ borderRadius: "50%", border: "6px solid #1C1939", flexShrink: "0", alignSelf: "flex-start" }}>
<Portrait artist={V.artist.raw} size="168" />
</div>
<div style={{ flex: "1", minWidth: "0" }}>
<div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
<span style={{ fontSize: "12px", fontWeight: "700", color: "#7DB07F", border: "1px solid rgba(125,176,127,0.5)", padding: "3px 10px", borderRadius: "999px" }}>Verified profile (demo)</span>
<span style={{ fontSize: "12px", fontWeight: "600", color: "#CFC9E6", border: "1px solid rgba(244,233,216,0.2)", padding: "3px 10px", borderRadius: "999px" }}>Fictional demo artist</span>
</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "clamp(34px, 4.6vw, 56px)", lineHeight: "1.02", margin: "0 0 8px", letterSpacing: "-0.02em" }}>{V.artist.name}</h1>
<div style={{ color: "#CFC9E6", fontSize: "15px" }}>{V.artist.genreName} · {V.artist.town} · sings in {V.artist.lang}</div>
<div style={{ color: "#A59FC4", fontSize: "14px", marginTop: "4px" }}>{V.artist.listeners} monthly listeners</div>
</div>
<div style={{ display: "flex", gap: "10px" }}>
<button onClick={V.artist.playAll} aria-label="Play artist" style={{ width: "58px", height: "58px", borderRadius: "29px", border: "0", background: "#C84F28", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#FFFFFF"></path></svg></button>
<button onClick={V.artist.follow} aria-pressed={V.artist.following} style={{ height: "58px", padding: "0 24px", borderRadius: "29px", border: "1px solid rgba(244,233,216,0.3)", background: V.artist.followBg, color: V.artist.followFg, font: "inherit", fontWeight: "700", cursor: "pointer" }}>{V.artist.followLabel}</button>
</div>
</div>
</div>
<div className="nm-stack" style={{ display: "flex", gap: "28px", alignItems: "flex-start" }}>
<section style={{ flex: "2 1 480px", minWidth: "0" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Popular</h2>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.artist.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</section>
<section style={{ flex: "1 1 280px", minWidth: "0", padding: "22px", borderRadius: "20px", background: "#221E42" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 10px" }}>About</h2>
<p style={{ margin: "0 0 16px", color: "#CFC9E6", lineHeight: "1.65", fontSize: "15px" }}>{V.artist.bio}</p>
<dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 16px", fontSize: "14px" }}>
<dt style={{ color: "#A59FC4" }}>Hometown</dt><dd style={{ margin: "0" }}>{V.artist.town}</dd>
<dt style={{ color: "#A59FC4" }}>Language</dt><dd style={{ margin: "0" }}>{V.artist.lang}</dd>
<dt style={{ color: "#A59FC4" }}>Genre</dt><dd style={{ margin: "0" }}>{V.artist.genreName}</dd>
<dt style={{ color: "#A59FC4" }}>Followers</dt><dd style={{ margin: "0" }}>{V.artist.followers}</dd>
</dl>
</section>
</div>
{V.artist.hasReleases && (<>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Albums and EPs</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "18px" }}>
{(V.artist.releases || []).map((al, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={al.open} style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span data-ar="1" style={{ width: "100%", aspectRatio: "1", borderRadius: "12px", background: al.cover }}></span>
<span style={{ fontWeight: "700", fontSize: "15px" }}>{al.title}</span>
<span style={{ fontSize: "13px", color: "#A59FC4" }}>{al.type} · {al.year} · {al.count} songs</span>
</button>
</React.Fragment>))}
</div>
</section>
</>)}
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>Fans also listen to</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "18px" }}>
{(V.artist.related || []).map((a, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={a.open} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "16px 10px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit" }}>
<Portrait artist={a.raw} size="110" />
<span style={{ fontWeight: "700", fontSize: "15px", textAlign: "center" }}>{a.name}</span>
<span style={{ fontSize: "12px", color: "#A59FC4" }}>{a.genreName}</span>
</button>
</React.Fragment>))}
</div>
</section>
</div>
</>)}

{/* SONG */}
{V.v.song && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
<div className="nm-stack" style={{ display: "flex", gap: "32px", alignItems: "flex-end" }}>
<div data-ar="1" style={{ width: "300px", maxWidth: "100%", aspectRatio: "1", borderRadius: "22px", flexShrink: "0", background: V.song.cover, boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}></div>
<div style={{ flex: "1", minWidth: "0" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.06em" }}>SINGLE · {V.song.year}</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "clamp(34px, 4.8vw, 60px)", lineHeight: "1.02", margin: "8px 0 10px", letterSpacing: "-0.02em" }}>{V.song.title}</h1>
<div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", color: "#CFC9E6", fontSize: "15px" }}>
<button onClick={V.song.openArtist} style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "0", padding: "0", color: "#F4E9D8", font: "inherit", fontWeight: "700", cursor: "pointer" }}><Portrait artist={V.song.artistRaw} size="30" />{V.song.artistName}</button>
<span>· {V.song.genreName} · {V.song.lang} · {V.song.dur} · {V.song.plays} plays</span>
</div>
{V.song.hasAlbum && (<>
<button onClick={V.song.openAlbum} style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginTop: "12px", padding: "6px 14px 6px 6px", borderRadius: "999px", border: "1px solid rgba(244,233,216,0.18)", background: "rgba(22,19,46,0.5)", color: "#F4E9D8", font: "inherit", fontSize: "14px", cursor: "pointer" }}><span style={{ width: "30px", height: "30px", borderRadius: "6px", background: V.song.albumCover }}></span>{V.song.albumLabel}</button>
</>)}
<div style={{ display: "flex", gap: "10px", marginTop: "22px", flexWrap: "wrap" }}>
<button onClick={V.song.play} style={{ display: "flex", alignItems: "center", gap: "10px", height: "52px", padding: "0 26px", borderRadius: "26px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#FFFFFF"></path></svg>{V.song.playLabel}</button>
<button onClick={V.song.like} aria-pressed={V.song.liked} style={{ display: "flex", alignItems: "center", gap: "8px", height: "52px", padding: "0 20px", borderRadius: "26px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3C14.3 6.1 15.6 5 17.6 5 21 5 22.7 8.4 21.2 11.4 19 15.6 12 20 12 20z" fill={V.song.heartFill} stroke={V.song.heartStroke} strokeWidth="1.8"></path></svg>{V.song.likeText}</button>
<button onClick={V.song.addTo} style={{ height: "52px", padding: "0 20px", borderRadius: "26px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Add to playlist</button>
<button onClick={V.song.share} style={{ height: "52px", padding: "0 20px", borderRadius: "26px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Share</button>
</div>
</div>
</div>
<div className="nm-stack" style={{ display: "flex", gap: "22px", alignItems: "stretch" }}>
<section style={{ flex: "1 1 300px", padding: "22px", borderRadius: "20px", background: V.song.accessBg, border: `1px solid ${V.song.accessBorder}` }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.06em", color: "#E8A93A" }}>YOUR ACCESS</div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", fontWeight: "700", margin: "6px 0 6px" }}>{V.song.accessTitle}</div>
<p style={{ margin: "0 0 14px", color: "#CFC9E6", lineHeight: "1.6", fontSize: "14px" }}>{V.song.accessText}</p>
{V.notPremium && (<><button onClick={V.goPremium} style={{ height: "44px", padding: "0 20px", borderRadius: "22px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Unlock the full song</button></>)}
</section>
<section style={{ flex: "1 1 300px", padding: "22px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 12px" }}>Credits</h2>
<dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "9px 18px", fontSize: "14px" }}>
<dt style={{ color: "#A59FC4" }}>Performed by</dt><dd style={{ margin: "0" }}>{V.song.artistName}</dd>
<dt style={{ color: "#A59FC4" }}>Written by</dt><dd style={{ margin: "0" }}>{V.song.writer}</dd>
<dt style={{ color: "#A59FC4" }}>Produced by</dt><dd style={{ margin: "0" }}>{V.song.producer}</dd>
<dt style={{ color: "#A59FC4" }}>Rights</dt><dd style={{ margin: "0", color: "#7DB07F" }}>Rights-holder permission on file (demo)</dd>
<dt style={{ color: "#A59FC4" }}>Released</dt><dd style={{ margin: "0" }}>{V.song.year}</dd>
</dl>
<p style={{ margin: "14px 0 0", fontSize: "12px", color: "#A59FC4" }}>This is a fictional demonstration song and recording.</p>
</section>
</div>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>More from {V.song.artistName}</h2>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.song.more || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</section>
</div>
</>)}

{/* PLAYLIST */}
{V.v.playlist && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
<div className="nm-stack" style={{ display: "flex", gap: "28px", alignItems: "flex-end" }}>
<div data-ar="1" style={{ width: "230px", maxWidth: "100%", aspectRatio: "1", borderRadius: "20px", flexShrink: "0", background: V.pl.cover }}></div>
<div style={{ flex: "1", minWidth: "0" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.06em" }}>{V.pl.kind}</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "clamp(32px, 4.4vw, 54px)", lineHeight: "1.04", margin: "8px 0 8px", letterSpacing: "-0.02em" }}>{V.pl.name}</h1>
<p style={{ margin: "0 0 6px", color: "#CFC9E6", fontSize: "15px", lineHeight: "1.6" }}>{V.pl.desc}</p>
<div style={{ color: "#A59FC4", fontSize: "14px" }}>{V.pl.count} songs · {V.pl.total}</div>
{V.pl.hasTracks && (<>
<button onClick={V.pl.playAll} style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "10px", height: "48px", padding: "0 22px", borderRadius: "24px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#FFFFFF"></path></svg>Play</button>
</>)}
</div>
</div>
{V.pl.hasTracks && (<>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.pl.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</>)}
{V.pl.empty && (<>
<div style={{ textAlign: "center", padding: "44px 24px", borderRadius: "22px", border: "1px dashed rgba(244,233,216,0.22)" }}>
<div style={{ width: "90px", height: "90px", margin: "0 auto 16px", borderRadius: "18px", background: "repeating-linear-gradient(45deg, #2C2753 0 8px, #1C1939 8px 16px)" }} aria-hidden="true"></div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 8px" }}>This playlist is empty</h2>
<p style={{ margin: "0 0 18px", color: "#CFC9E6" }}>Open any song and choose “Add to playlist” to start filling it.</p>
<button onClick={V.goDiscover} style={{ height: "44px", padding: "0 22px", borderRadius: "22px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Find songs</button>
</div>
</>)}
</div>
</>)}

{/* ALBUM */}
{V.v.album && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
<div className="nm-stack" style={{ display: "flex", gap: "28px", alignItems: "flex-end" }}>
<div data-ar="1" style={{ width: "250px", maxWidth: "100%", aspectRatio: "1", borderRadius: "20px", flexShrink: "0", background: V.al.cover, boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}></div>
<div style={{ flex: "1", minWidth: "0" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.06em" }}>{V.al.kicker}</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "clamp(34px, 4.8vw, 60px)", lineHeight: "1.02", margin: "8px 0 12px", letterSpacing: "-0.02em" }}>{V.al.title}</h1>
<div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", color: "#CFC9E6", fontSize: "15px" }}>
<button onClick={V.al.openArtist} style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "0", padding: "0", color: "#F4E9D8", font: "inherit", fontWeight: "700", cursor: "pointer" }}><Portrait artist={V.al.artistRaw} size="30" />{V.al.artistName}</button>
<span>· {V.al.genreName} · {V.al.count} songs · {V.al.total}</span>
</div>
<p style={{ margin: "12px 0 0", color: "#CFC9E6", fontSize: "15px", lineHeight: "1.6", maxWidth: "620px" }}>{V.al.blurb}</p>
<div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
<button onClick={V.al.playAll} style={{ display: "flex", alignItems: "center", gap: "10px", height: "50px", padding: "0 24px", borderRadius: "25px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#FFFFFF"></path></svg>{V.al.playLabel}</button>
<button onClick={V.al.share} style={{ height: "50px", padding: "0 22px", borderRadius: "25px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Share</button>
</div>
</div>
</div>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.al.tracks || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
<div style={{ fontSize: "13px", color: "#A59FC4", lineHeight: "1.7" }}>Released {V.al.year} · Fictional demonstration release. Rights-holder permission on file for every track (demo).</div>
{V.al.hasMore && (<>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 12px" }}>More albums and EPs</h2>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "18px" }}>
{(V.al.more || []).map((m, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={m.open} style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span data-ar="1" style={{ width: "100%", aspectRatio: "1", borderRadius: "12px", background: m.cover }}></span>
<span style={{ fontWeight: "700", fontSize: "15px" }}>{m.title}</span>
<span style={{ fontSize: "13px", color: "#A59FC4" }}>{m.type} · {m.artistName}</span>
</button>
</React.Fragment>))}
</div>
</section>
</>)}
</div>
</>)}

{/* LIBRARY */}
{V.v.library && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "44px", margin: "0", letterSpacing: "-0.02em" }}>Your Library</h1>
{V.isGuest && (<>
<div style={{ maxWidth: "560px", padding: "36px", borderRadius: "24px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 8px" }}>Sign in to build your library</h2>
<p style={{ margin: "0 0 18px", color: "#CFC9E6", lineHeight: "1.6" }}>Create a free account to keep listening history across your phone and the web. Favourites, playlists and following artists come with Premium.</p>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
<button onClick={V.goRegister} style={{ height: "46px", padding: "0 22px", borderRadius: "23px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Create free account</button>
<button onClick={V.goLogin} style={{ height: "46px", padding: "0 22px", borderRadius: "23px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Sign in</button>
</div>
</div>
</>)}
{V.isFree && (<>
<div className="nm-stack" style={{ display: "flex", gap: "28px", alignItems: "center", padding: "32px", borderRadius: "24px", background: "#221E42", border: "1px solid rgba(232,169,58,0.35)" }}>
<div style={{ flex: "1 1 320px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#E8A93A", letterSpacing: "0.06em" }}>PREMIUM FEATURE</div>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "28px", margin: "6px 0 10px" }}>Save favourites, build playlists, follow artists</h2>
<p style={{ margin: "0 0 18px", color: "#CFC9E6", lineHeight: "1.6" }}>Your library lives here once you go Premium, along with full-length songs and new-release alerts from the artists you follow.</p>
<button onClick={V.goPremium} style={{ height: "46px", padding: "0 24px", borderRadius: "23px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>See Premium plans</button>
</div>
<div style={{ flex: "0 1 260px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px", opacity: "0.75" }} aria-hidden="true">
<span data-ar="1" style={{ aspectRatio: "1", borderRadius: "12px", background: "repeating-linear-gradient(90deg, #C84F28 0 10px, #16132E 10px 13px, #C84F28 13px 20px, #E8A93A 20px 22px)" }}></span>
<span data-ar="1" style={{ aspectRatio: "1", borderRadius: "12px", background: "repeating-radial-gradient(circle at 50% 50%, #2E6F6A 0 10px, #E8A93A 10px 18px, #16132E 18px 22px)" }}></span>
<span data-ar="1" style={{ aspectRatio: "1", borderRadius: "12px", background: "radial-gradient(#F4E9D8 2.5px, transparent 3px) 0 0/16px 16px, #3A3470" }}></span>
<span data-ar="1" style={{ aspectRatio: "1", borderRadius: "12px", background: "radial-gradient(circle at 70% 32%, #E8A93A 0 18%, transparent 18.5%), repeating-linear-gradient(0deg, #4E7A52 0 14px, #16132E 14px 28px)" }}></span>
</div>
</div>
</>)}
{V.isPremium && (<>
<div role="tablist" aria-label="Library sections" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
{(V.libTabs || []).map((tb, $index) => (<React.Fragment key={$index}>
<button role="tab" aria-selected={tb.on} onClick={tb.pick} style={{ height: "42px", padding: "0 18px", borderRadius: "21px", border: "0", background: tb.bg, color: tb.fg, font: "inherit", fontWeight: "600", cursor: "pointer" }}>{tb.label}</button>
</React.Fragment>))}
</div>
{V.lib.favOn && (<>
{V.lib.hasFav && (<>
<div style={{ background: "#1C1939", borderRadius: "20px", padding: "8px" }}>
{(V.lib.fav || []).map((t, $index) => (<React.Fragment key={$index}>
<TrackRow t={t} />
</React.Fragment>))}
</div>
</>)}
{V.lib.favEmpty && (<>
<div style={{ textAlign: "center", padding: "48px 24px", borderRadius: "22px", border: "1px dashed rgba(244,233,216,0.22)" }}>
<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true" style={{ marginBottom: "12px" }}><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3C14.3 6.1 15.6 5 17.6 5 21 5 22.7 8.4 21.2 11.4 19 15.6 12 20 12 20z" fill="none" stroke="#C84F28" strokeWidth="1.6"></path></svg>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 8px" }}>No favourites yet</h2>
<p style={{ margin: "0 0 18px", color: "#CFC9E6" }}>Tap the heart on any song and it will be saved here.</p>
<button onClick={V.goDiscover} style={{ height: "44px", padding: "0 22px", borderRadius: "22px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Discover music</button>
</div>
</>)}
</>)}
{V.lib.plOn && (<>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "18px" }}>
<button className="nm-card" onClick={V.newPlaylist} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "220px", borderRadius: "18px", border: "1px dashed rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", cursor: "pointer", font: "inherit", fontWeight: "700" }}><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E8A93A" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>New playlist</button>
{(V.lib.pls || []).map((p, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={p.open} style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "12px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit", textAlign: "left" }}>
<span data-ar="1" style={{ width: "100%", aspectRatio: "1", borderRadius: "12px", background: p.cover }}></span>
<span style={{ fontWeight: "700", fontSize: "15px" }}>{p.name}</span>
<span style={{ fontSize: "13px", color: "#A59FC4" }}>{p.count} songs · by you</span>
</button>
</React.Fragment>))}
</div>
</>)}
{V.lib.folOn && (<>
{V.lib.hasFol && (<>
<div className="nm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "18px" }}>
{(V.lib.fol || []).map((a, $index) => (<React.Fragment key={$index}>
<button className="nm-card" onClick={a.open} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "16px 10px", borderRadius: "18px", border: "0", background: "#1C1939", color: "#F4E9D8", cursor: "pointer", font: "inherit" }}>
<Portrait artist={a.raw} size="110" />
<span style={{ fontWeight: "700", fontSize: "15px", textAlign: "center" }}>{a.name}</span>
<span style={{ fontSize: "12px", color: "#A59FC4" }}>{a.genreName}</span>
</button>
</React.Fragment>))}
</div>
</>)}
{V.lib.folEmpty && (<>
<div style={{ textAlign: "center", padding: "48px 24px", borderRadius: "22px", border: "1px dashed rgba(244,233,216,0.22)" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", margin: "0 0 8px" }}>You're not following anyone yet</h2>
<p style={{ margin: "0 0 18px", color: "#CFC9E6" }}>Follow artists to hear about their new releases first.</p>
<button onClick={V.goHome} style={{ height: "44px", padding: "0 22px", borderRadius: "22px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Find artists</button>
</div>
</>)}
</>)}
</>)}
</div>
</>)}

{/* AUTH */}
{V.v.auth && (<>
<div style={{ maxWidth: "460px", margin: "10px auto 0", padding: "34px 30px", borderRadius: "28px", background: "#1C1939", border: "1px solid rgba(244,233,216,0.08)" }}>
<div style={{ height: "10px", margin: "-34px -30px 26px", borderRadius: "28px 28px 0 0", background: "repeating-linear-gradient(90deg, #C84F28 0 14px, #16132E 14px 17px, #C84F28 17px 26px, #E8A93A 26px 28px)" }} aria-hidden="true"></div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "32px", margin: "0 0 6px" }}>{V.auth.title}</h1>
<p style={{ margin: "0 0 20px", color: "#CFC9E6" }}>{V.auth.sub}</p>
<div role="tablist" aria-label="Sign in or create account" style={{ display: "flex", gap: "4px", padding: "4px", borderRadius: "12px", background: "#16132E", marginBottom: "20px" }}>
<button role="tab" aria-selected={V.auth.loginOn} onClick={V.authLogin} style={{ flex: "1", height: "40px", border: "0", borderRadius: "9px", background: V.auth.loginBg, color: V.auth.loginFg, font: "inherit", fontWeight: "600", cursor: "pointer" }}>Sign in</button>
<button role="tab" aria-selected={V.auth.regOn} onClick={V.authRegister} style={{ flex: "1", height: "40px", border: "0", borderRadius: "9px", background: V.auth.regBg, color: V.auth.regFg, font: "inherit", fontWeight: "600", cursor: "pointer" }}>Create account</button>
</div>
<form onSubmit={V.authSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
{V.auth.regOn && (<>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Display name<input value={V.auth.name} onChange={V.authName} autoComplete="nickname" placeholder="What should we call you?" style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /></label>
</>)}
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Phone number or email<input value={V.auth.id} onChange={V.authId} autoComplete="username" placeholder="024 123 4567" style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /></label>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>Password<input type="password" value={V.auth.pw} onChange={V.authPw} autoComplete="current-password" placeholder="At least 8 characters" style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /></label>
{V.auth.hasErr && (<>
<div role="alert" style={{ padding: "10px 14px", borderRadius: "10px", background: "rgba(200,79,40,0.15)", border: "1px solid rgba(200,79,40,0.5)", color: "#FFB59C", fontSize: "14px" }}>{V.auth.err}</div>
</>)}
<button type="submit" disabled={V.auth.busy} style={{ height: "50px", borderRadius: "25px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontSize: "16px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
{V.auth.busy && (<><span className="nm-spin" style={{ width: "18px", height: "18px", borderRadius: "9px", border: "2px solid rgba(255,255,255,0.35)", borderTopColor: "#FFFFFF" }}></span></>)}{V.auth.cta}</button>
</form>
<p style={{ margin: "18px 0 0", fontSize: "13px", color: "#A59FC4", lineHeight: "1.6" }}>We only ask for what we need to run your account. Artists never see your name, number or email. Listening stats they get are grouped and anonymous.</p>
<div style={{ marginTop: "18px", paddingTop: "18px", borderTop: "1px solid rgba(244,233,216,0.08)", fontSize: "14px", color: "#CFC9E6" }}>Are you an artist? <a href="#/studio" style={{ fontWeight: "700" }}>Apply for Artist Studio</a></div>
</div>
</>)}

{/* PROFILE */}
{V.v.profile && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "980px" }}>
<div className="nm-stack" style={{ display: "flex", gap: "22px", alignItems: "center" }}>
<span style={{ width: "110px", height: "110px", borderRadius: "55px", background: "#4E7A52", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "40px", fontWeight: "700", flexShrink: "0" }}>{V.initials}</span>
<div>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.06em" }}>LISTENER PROFILE</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "40px", margin: "4px 0 4px" }}>{V.userName}</h1>
<div style={{ color: "#CFC9E6" }}>{V.maskedId} · Member since 2026</div>
</div>
</div>
<div className="nm-stack" style={{ display: "flex", gap: "18px", alignItems: "stretch" }}>
<section style={{ flex: "1 1 320px", padding: "24px", borderRadius: "20px", background: "#221E42", border: `1px solid ${V.sub.border}` }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.06em", color: "#E8A93A" }}>SUBSCRIPTION</div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", fontWeight: "700", margin: "6px 0" }}>{V.sub.title}</div>
<p style={{ margin: "0 0 16px", color: "#CFC9E6", lineHeight: "1.6", fontSize: "14px" }}>{V.sub.text}</p>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
<button onClick={V.sub.primary} style={{ height: "44px", padding: "0 20px", borderRadius: "22px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>{V.sub.primaryLabel}</button>
{V.isPremium && (<><button onClick={V.cancelSub} style={{ height: "44px", padding: "0 20px", borderRadius: "22px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Cancel auto-renew</button></>)}
</div>
</section>
<section style={{ flex: "1 1 320px", padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 14px" }}>Listening settings</h2>
<label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderBottom: "1px solid rgba(244,233,216,0.08)" }}><span><span style={{ display: "block", fontWeight: "600" }}>Data saver</span><span style={{ display: "block", fontSize: "13px", color: "#A59FC4" }}>Lower quality audio on mobile data</span></span><input type="checkbox" checked={V.dataSaver} onChange={V.toggleSaver} style={{ width: "22px", height: "22px", accentColor: "#C84F28" }} /></label>
<label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "10px 0", borderBottom: "1px solid rgba(244,233,216,0.08)" }}><span style={{ fontWeight: "600" }}>Streaming quality</span><select value={V.quality} onChange={V.setQuality} style={{ height: "40px", padding: "0 10px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.2)", background: "#16132E", color: "#F4E9D8", font: "inherit" }}><option value="auto">Automatic</option><option value="low">Low (saves data)</option><option value="normal">Normal</option><option value="high">High (Wi-Fi)</option></select></label>
<label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "10px 0" }}><span style={{ fontWeight: "600" }}>App language</span><select style={{ height: "40px", padding: "0 10px", borderRadius: "10px", border: "1px solid rgba(244,233,216,0.2)", background: "#16132E", color: "#F4E9D8", font: "inherit" }}><option>English</option><option>Dagbani (planned)</option><option>Dagaare (planned)</option></select></label>
</section>
</div>
<section style={{ padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 14px" }}>Payment history</h2>
{V.hasPayments && (<>
<div style={{ overflowX: "auto" }}>
<table className="nm-t" style={{ minWidth: "620px", fontSize: "14px" }}>
<thead><tr>
<th scope="col" style={{ width: "16%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Date</th>
<th scope="col" style={{ width: "26%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Description</th>
<th scope="col" style={{ width: "18%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Method</th>
<th scope="col" style={{ width: "18%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Reference</th>
<th scope="col" style={{ width: "11%", textAlign: "right", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Amount</th>
<th scope="col" style={{ width: "11%", textAlign: "left", padding: "10px 12px", color: "#A59FC4", fontWeight: "600", borderBottom: "1px solid rgba(244,233,216,0.12)" }}>Status</th>
</tr></thead>
<tbody>
{(V.payments || []).map((py, $index) => (<React.Fragment key={$index}>
<tr>
<td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.08)" }}>{py.date}</td>
<td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.08)" }}>{py.desc}</td>
<td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.08)" }}>{py.method}</td>
<td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.08)", fontFamily: "ui-monospace, monospace", fontSize: "13px", color: "#CFC9E6" }}>{py.ref}</td>
<td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.08)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>GH₵{py.amount}</td>
<td style={{ padding: "12px", borderBottom: "1px solid rgba(244,233,216,0.08)" }}><span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: "rgba(94,140,97,0.2)", color: "#9DCC9F" }}>{py.status}</span></td>
</tr>
</React.Fragment>))}
</tbody>
</table>
</div>
</>)}
{V.noPayments && (<>
<p style={{ margin: "0", color: "#CFC9E6" }}>No payments yet. When you subscribe, every payment and its provider reference will appear here.</p>
</>)}
</section>
<section style={{ padding: "24px", borderRadius: "20px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", margin: "0 0 6px" }}>Privacy and your data</h2>
<p style={{ margin: "0 0 14px", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>We never sell your personal data. Artists only see grouped, anonymous statistics.</p>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
<button onClick={V.requestData} style={{ height: "44px", padding: "0 18px", borderRadius: "22px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Download my data</button>
<button onClick={V.signOut} style={{ height: "44px", padding: "0 18px", borderRadius: "22px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Sign out</button>
<button onClick={V.deleteAcct} style={{ height: "44px", padding: "0 18px", borderRadius: "22px", border: "1px solid rgba(240,122,82,0.5)", background: "transparent", color: "#F07A52", font: "inherit", fontWeight: "600", cursor: "pointer" }}>Delete account</button>
</div>
</section>
</div>
</>)}

{/* PREMIUM */}
{V.v.premium && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "34px", maxWidth: "1040px" }}>
<div style={{ textAlign: "center", padding: "20px 10px 0" }}>
<div style={{ display: "inline-block", fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#16132E", background: "#E8A93A", padding: "4px 12px", borderRadius: "999px" }}>NORTHERN MUSIC PREMIUM</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "clamp(36px, 5vw, 60px)", lineHeight: "1.04", margin: "14px 0 12px", letterSpacing: "-0.02em" }}>Hear every song,<br />start to finish.</h1>
<p style={{ margin: "0 auto", maxWidth: "560px", color: "#CFC9E6", fontSize: "17px", lineHeight: "1.6" }}>Full-length streaming of the North's music, no audio ads, and your own library. Pay with mobile money or card.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
<div style={{ padding: "28px", borderRadius: "24px", background: "#1C1939", border: "1px solid rgba(244,233,216,0.12)", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ fontWeight: "700", fontSize: "18px" }}>Monthly</div>
<div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}><span style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "48px", fontWeight: "800" }}>GH₵{V.price.monthly}</span><span style={{ color: "#A59FC4" }}>/ month</span></div>
<div style={{ fontSize: "13px", color: "#E8A93A", fontWeight: "600" }}>Proposed price, subject to validation</div>
<ul style={{ margin: "6px 0 12px", paddingLeft: "18px", color: "#CFC9E6", lineHeight: "1.8", fontSize: "14px" }}><li>Renews every month until you cancel</li><li>Cancel anytime from your profile</li></ul>
<button onClick={V.buyMonthly} style={{ marginTop: "auto", height: "50px", borderRadius: "25px", border: "1px solid rgba(244,233,216,0.35)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Choose monthly</button>
</div>
<div style={{ position: "relative", padding: "28px", borderRadius: "24px", background: "#2A2340", border: "2px solid #E8A93A", display: "flex", flexDirection: "column", gap: "10px" }}>
<span style={{ position: "absolute", top: "-13px", right: "22px", fontSize: "12px", fontWeight: "700", color: "#16132E", background: "#E8A93A", padding: "4px 10px", borderRadius: "999px" }}>BEST VALUE · SAVE GH₵{V.price.saving}</span>
<div style={{ fontWeight: "700", fontSize: "18px" }}>Annual</div>
<div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}><span style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "48px", fontWeight: "800" }}>GH₵{V.price.annual}</span><span style={{ color: "#A59FC4" }}>/ year</span></div>
<div style={{ fontSize: "13px", color: "#E8A93A", fontWeight: "600" }}>Proposed price, subject to validation</div>
<ul style={{ margin: "6px 0 12px", paddingLeft: "18px", color: "#CFC9E6", lineHeight: "1.8", fontSize: "14px" }}><li>One payment, twelve months of Premium</li><li>Renewal reminder 7 days before it renews</li></ul>
<button onClick={V.buyAnnual} style={{ marginTop: "auto", height: "50px", borderRadius: "25px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Choose annual</button>
</div>
</div>
<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 14px" }}>Free and Premium compared</h2>
<div style={{ overflowX: "auto", borderRadius: "18px", background: "#1C1939" }}>
<table className="nm-t" style={{ minWidth: "520px", fontSize: "15px" }}>
<thead><tr>
<th scope="col" style={{ width: "52%", textAlign: "left", padding: "16px 18px", borderBottom: "1px solid rgba(244,233,216,0.12)", color: "#A59FC4", fontWeight: "600" }}>What you get</th>
<th scope="col" style={{ width: "24%", textAlign: "center", padding: "16px 18px", borderBottom: "1px solid rgba(244,233,216,0.12)", fontWeight: "700" }}>Free</th>
<th scope="col" style={{ width: "24%", textAlign: "center", padding: "16px 18px", borderBottom: "1px solid rgba(244,233,216,0.12)", fontWeight: "700", color: "#E8A93A", background: "rgba(232,169,58,0.08)" }}>Premium</th>
</tr></thead>
<tbody>
<tr><th scope="row" style={{ textAlign: "left", padding: "14px 18px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Browse, search and explore genres</th><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F" }}>Yes</td><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F", background: "rgba(232,169,58,0.08)" }}>Yes</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "14px 18px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Listen to songs</th><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#CFC9E6" }}>30-second previews</td><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F", background: "rgba(232,169,58,0.08)" }}>Full songs</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "14px 18px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>No audio advertisements</th><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>–</td><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F", background: "rgba(232,169,58,0.08)" }}>Yes</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "14px 18px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Favourites and playlists</th><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>–</td><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F", background: "rgba(232,169,58,0.08)" }}>Yes</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "14px 18px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Follow artists and new-release alerts</th><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>–</td><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#9DCC9F", background: "rgba(232,169,58,0.08)" }}>Yes</td></tr>
<tr><th scope="row" style={{ textAlign: "left", padding: "14px 18px", fontWeight: "500", borderBottom: "1px solid rgba(244,233,216,0.07)" }}>Offline downloads</th><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4" }}>–</td><td style={{ textAlign: "center", padding: "14px 18px", borderBottom: "1px solid rgba(244,233,216,0.07)", color: "#A59FC4", background: "rgba(232,169,58,0.08)" }}>Planned, later</td></tr>
</tbody>
</table>
</div>
</section>
<section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<div style={{ padding: "22px", borderRadius: "18px", background: "#1C1939" }}><h3 style={{ margin: "0 0 8px", fontSize: "16px" }}>How do I pay?</h3><p style={{ margin: "0", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>With mobile money or a bank card. Your Premium starts only after the payment provider confirms the payment to our servers.</p></div>
<div style={{ padding: "22px", borderRadius: "18px", background: "#1C1939" }}><h3 style={{ margin: "0 0 8px", fontSize: "16px" }}>Where does my money go?</h3><p style={{ margin: "0", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>Part of every subscription is set aside for the artists and rights-holders whose music you play. The exact share is still being agreed and will be published.</p></div>
<div style={{ padding: "22px", borderRadius: "18px", background: "#1C1939" }}><h3 style={{ margin: "0 0 8px", fontSize: "16px" }}>Can I cancel?</h3><p style={{ margin: "0", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>Yes. Turn off auto-renew in your profile and Premium stays active until the end of the period you paid for.</p></div>
</section>
</div>
</>)}

{/* CHECKOUT */}
{V.v.checkout && (<>
<div className="nm-stack" style={{ display: "flex", gap: "24px", alignItems: "flex-start", maxWidth: "1000px" }}>
<section style={{ flex: "2 1 420px", minWidth: "0", padding: "28px", borderRadius: "24px", background: "#1C1939" }}>
{V.co.isForm && (<>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "30px", margin: "0 0 6px" }}>Pay for Premium</h1>
<p style={{ margin: "0 0 20px", color: "#CFC9E6" }}>Choose how you'd like to pay.</p>
<div role="radiogroup" aria-label="Payment method" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "10px", marginBottom: "18px" }}>
{(V.co.methods || []).map((m, $index) => (<React.Fragment key={$index}>
<button role="radio" aria-checked={m.on} onClick={m.pick} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "10px 14px", borderRadius: "14px", border: `2px solid ${m.border}`, background: "#16132E", color: "#F4E9D8", font: "inherit", textAlign: "left", cursor: "pointer" }}>
<span style={{ width: "38px", height: "38px", borderRadius: "10px", flexShrink: "0", background: m.swatch, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800", color: m.swatchFg }}>{m.short}</span>
<span><span style={{ display: "block", fontWeight: "700", fontSize: "14px" }}>{m.label}</span><span style={{ display: "block", fontSize: "12px", color: "#A59FC4" }}>{m.sub}</span></span>
</button>
</React.Fragment>))}
</div>
{V.co.isMomo && (<>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginBottom: "14px" }}>Mobile money number<input value={V.co.phone} onChange={V.coPhone} inputMode="tel" autoComplete="tel" placeholder="024 123 4567" style={{ height: "50px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontSize: "16px", fontWeight: "400" }} /></label>
</>)}
{V.co.isCard && (<>
<p style={{ margin: "0 0 14px", padding: "12px 14px", borderRadius: "12px", background: "#16132E", color: "#CFC9E6", fontSize: "14px", lineHeight: "1.6" }}>You'll enter your card details on the payment provider's secure page. Northern Music never sees or stores your card number.</p>
</>)}
<label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#CFC9E6", lineHeight: "1.5", marginBottom: "14px", cursor: "pointer" }}><input type="checkbox" checked={V.co.agree} onChange={V.coAgree} style={{ width: "20px", height: "20px", marginTop: "1px", accentColor: "#C84F28", flexShrink: "0" }} />{V.co.renewText}</label>
<label style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "13px", color: "#A59FC4", marginBottom: "16px", cursor: "pointer" }}><input type="checkbox" checked={V.co.fail} onChange={V.coFail} style={{ width: "18px", height: "18px", accentColor: "#E8A93A" }} />Prototype only: simulate a failed payment</label>
{V.co.hasErr && (<><div role="alert" style={{ padding: "10px 14px", marginBottom: "14px", borderRadius: "10px", background: "rgba(200,79,40,0.15)", border: "1px solid rgba(200,79,40,0.5)", color: "#FFB59C", fontSize: "14px" }}>{V.co.err}</div></>)}
<button onClick={V.pay} style={{ width: "100%", height: "54px", borderRadius: "27px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontSize: "17px", fontWeight: "800", cursor: "pointer" }}>Pay GH₵{V.co.amount}</button>
</>)}
{V.co.isProcessing && (<>
<div role="status" style={{ textAlign: "center", padding: "30px 10px" }}>
<span className="nm-spin" style={{ display: "inline-block", width: "64px", height: "64px", borderRadius: "32px", border: "5px solid rgba(232,169,58,0.25)", borderTopColor: "#E8A93A" }}></span>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", margin: "20px 0 8px" }}>Approve the payment on your phone</h1>
<p style={{ margin: "0 auto", maxWidth: "400px", color: "#CFC9E6", lineHeight: "1.6" }}>{V.co.processingText}</p>
</div>
</>)}
{V.co.isSuccess && (<>
<div role="status" style={{ textAlign: "center", padding: "26px 10px" }}>
<div style={{ width: "84px", height: "84px", margin: "0 auto", borderRadius: "42px", background: "#4E7A52", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F4E9D8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "30px", margin: "18px 0 8px" }}>Welcome to Premium</h1>
<p style={{ margin: "0 auto 20px", maxWidth: "420px", color: "#CFC9E6", lineHeight: "1.6" }}>Your payment was confirmed by the provider. Every song now plays in full. A receipt is in your profile.</p>
<button onClick={V.goHome} style={{ height: "50px", padding: "0 28px", borderRadius: "25px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Start listening</button>
</div>
</>)}
{V.co.isFailed && (<>
<div role="alert" style={{ textAlign: "center", padding: "26px 10px" }}>
<div style={{ width: "84px", height: "84px", margin: "0 auto", borderRadius: "42px", background: "rgba(200,79,40,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F07A52" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 7v6M12 17h.01"></path><circle cx="12" cy="12" r="9.5"></circle></svg></div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "28px", margin: "18px 0 8px" }}>Payment didn't go through</h1>
<p style={{ margin: "0 auto 20px", maxWidth: "420px", color: "#CFC9E6", lineHeight: "1.6" }}>The provider declined or the approval timed out. You have not been charged. Check your balance or try another method.</p>
<button onClick={V.coRetry} style={{ height: "50px", padding: "0 28px", borderRadius: "25px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700", cursor: "pointer" }}>Try again</button>
</div>
</>)}
</section>
<aside style={{ flex: "1 1 260px", padding: "24px", borderRadius: "24px", background: "#221E42" }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.06em", color: "#E8A93A" }}>ORDER SUMMARY</div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "22px", fontWeight: "700", margin: "8px 0 4px" }}>Premium {V.co.planName}</div>
<div style={{ color: "#CFC9E6", fontSize: "14px", marginBottom: "16px" }}>{V.co.period}</div>
<div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid rgba(244,233,216,0.1)", fontWeight: "700" }}><span>Total today</span><span>GH₵{V.co.amount}</span></div>
<div role="radiogroup" aria-label="Billing period" style={{ display: "flex", gap: "6px", margin: "6px 0 16px" }}>
<button role="radio" aria-checked={V.co.monthlyOn} onClick={V.buyMonthlySwitch} style={{ flex: "1", height: "38px", borderRadius: "10px", border: `1px solid ${V.co.monthlyBorder}`, background: "transparent", color: "#F4E9D8", font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Monthly</button>
<button role="radio" aria-checked={V.co.annualOn} onClick={V.buyAnnualSwitch} style={{ flex: "1", height: "38px", borderRadius: "10px", border: `1px solid ${V.co.annualBorder}`, background: "transparent", color: "#F4E9D8", font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Annual</button>
</div>
<p style={{ margin: "0", fontSize: "12px", color: "#A59FC4", lineHeight: "1.6" }}>Prices are proposals for this prototype. Payment provider not yet selected; no real payment is taken.</p>
</aside>
</div>
</>)}

{/* Footer */}
<footer style={{ marginTop: "56px", paddingTop: "22px", borderTop: "1px solid rgba(244,233,216,0.08)", display: "flex", flexWrap: "wrap", gap: "10px 22px", fontSize: "13px", color: "#A59FC4" }}>
<span style={{ flex: "1 1 320px" }}>Northern Music publishes music only with permission from its rights-holders. This prototype uses fictional artists and synthesised audio.</span>
<a href="#/studio" style={{ color: "#CFC9E6" }}>For artists</a>
<a href="#copyright" style={{ color: "#CFC9E6" }}>Copyright and takedown</a>
<a href="#privacy" style={{ color: "#CFC9E6" }}>Privacy</a>
<a href="#terms" style={{ color: "#CFC9E6" }}>Terms</a>
<a href="#/brand" style={{ color: "#CFC9E6" }}>Brand guide</a>
<a href="#/phone" style={{ color: "#CFC9E6" }}>Phone preview</a>
<span style={{ flexBasis: "100%", fontSize: "12px", color: "#A59FC4" }}>Prototype version 1.3 (older iPhone support)</span>
</footer>
</main>
</div>

{/* Player + mobile tabs */}
<div style={{ position: "sticky", bottom: "0", zIndex: "20" }}>
<div className="nm-pl" style={{ display: "flex", alignItems: "center", gap: "18px", padding: "12px 20px", background: "#0E0C20", borderTop: "1px solid rgba(244,233,216,0.1)" }}>
<div className="nm-pl-info" style={{ display: "flex", alignItems: "center", gap: "12px", flex: "1 1 240px", minWidth: "0" }}>
<button className="nm-pl-cover" onClick={V.pc.open} aria-label="Open song details" style={{ width: "54px", height: "54px", borderRadius: "10px", border: "0", padding: "0", flexShrink: "0", cursor: "pointer", background: V.pc.cover }}></button>
<div style={{ minWidth: "0" }}>
<div style={{ fontWeight: "700", fontSize: "14px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{V.pc.title}</div>
<div style={{ fontSize: "13px", color: "#A59FC4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{V.pc.sub}</div>
</div>
{V.pc.has && (<>
<button onClick={V.pc.like} aria-label={V.pc.likeLabel} aria-pressed={V.pc.liked} style={{ width: "44px", height: "44px", border: "0", background: "none", cursor: "pointer", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3C14.3 6.1 15.6 5 17.6 5 21 5 22.7 8.4 21.2 11.4 19 15.6 12 20 12 20z" fill={V.pc.heartFill} stroke={V.pc.heartStroke} strokeWidth="1.8"></path></svg></button>
</>)}
</div>
<div className="nm-pl-ctl" style={{ flex: "2 1 380px", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", minWidth: "0" }}>
<div className="nm-pl-btns" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
<button onClick={V.prev} aria-label="Previous song" style={{ width: "44px", height: "44px", border: "0", background: "none", color: "#F4E9D8", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5 L8 12 L18 19 Z M6 5 V19" fill="#F4E9D8" stroke="#F4E9D8" strokeWidth="2" strokeLinejoin="round"></path></svg></button>
<button onClick={V.toggle} aria-label={V.pc.toggleLabel} style={{ width: "52px", height: "52px", borderRadius: "26px", border: "0", background: "#F4E9D8", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
{V.pc.showPause && (<><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="#16132E"></rect><rect x="14" y="5" width="4" height="14" rx="1" fill="#16132E"></rect></svg></>)}
{V.pc.showPlay && (<><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 L19 12 L8 19 Z" fill="#16132E"></path></svg></>)}
</button>
<button onClick={V.next} aria-label="Next song" style={{ width: "44px", height: "44px", border: "0", background: "none", color: "#F4E9D8", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5 L16 12 L6 19 Z M18 5 V19" fill="#F4E9D8" stroke="#F4E9D8" strokeWidth="2" strokeLinejoin="round"></path></svg></button>
</div>
<div className="nm-pl-prog" style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", maxWidth: "560px" }}>
<span style={{ fontSize: "12px", color: "#A59FC4", width: "38px", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{V.pc.posLabel}</span>
<div style={{ position: "relative", flex: "1", height: "6px", borderRadius: "3px", background: V.pc.barBg }}>
<div style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: `${V.pc.previewPct}%`, borderRadius: "3px", background: "rgba(244,233,216,0.22)" }}></div>
<div style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: `${V.pc.posPct}%`, borderRadius: "3px", background: "#C84F28" }}></div>
{V.pc.limited && (<><div style={{ position: "absolute", top: "-5px", width: "3px", height: "16px", borderRadius: "2px", background: "#E8A93A", left: `${V.pc.previewPct}%` }} aria-hidden="true"></div></>)}
<input type="range" aria-label="Seek" min="0" max={V.pc.durSec} step="1" value={V.pc.posInt} onChange={V.seek} style={{ position: "absolute", left: "0", right: "0", top: "-9px", width: "100%", height: "24px", margin: "0", opacity: "0", cursor: "pointer" }} />
</div>
<span style={{ fontSize: "12px", color: "#A59FC4", width: "38px", fontVariantNumeric: "tabular-nums" }}>{V.pc.durLabel}</span>
</div>
{V.pc.showLimitNote && (<><div className="nm-pl-note" style={{ fontSize: "12px", color: "#E8A93A", fontWeight: "600" }}>{V.pc.limitNote}</div></>)}
</div>
<div className="nm-pmid" style={{ flex: "1 1 200px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "10px" }}>
{V.dataSaver && (<><span style={{ fontSize: "11px", fontWeight: "700", color: "#9DCC9F", border: "1px solid rgba(125,176,127,0.5)", padding: "3px 8px", borderRadius: "999px" }}>DATA SAVER</span></>)}
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A59FC4" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z M16 9a4 4 0 0 1 0 6"></path></svg>
<input type="range" aria-label="Volume" min="0" max="1" step="0.05" value={V.vol} onChange={V.setVol} style={{ width: "110px", accentColor: "#C84F28" }} />
</div>
</div>
<nav className="nm-tabs" aria-label="Main" style={{ justifyContent: "space-around", padding: "6px 4px 10px", background: "#0E0C20", borderTop: "1px solid rgba(244,233,216,0.06)" }}>
<button onClick={V.goHome} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", minWidth: "60px", padding: "6px", border: "0", background: "none", font: "inherit", fontSize: "11px", fontWeight: "600", cursor: "pointer", color: V.nav.home.tab }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"></path></svg>Home</button>
<button onClick={V.goDiscover} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", minWidth: "60px", padding: "6px", border: "0", background: "none", font: "inherit", fontSize: "11px", fontWeight: "600", cursor: "pointer", color: V.nav.discover.tab }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z"></path></svg>Discover</button>
<button onClick={V.goSearch} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", minWidth: "60px", padding: "6px", border: "0", background: "none", font: "inherit", fontSize: "11px", fontWeight: "600", cursor: "pointer", color: V.nav.search.tab }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>Search</button>
<button onClick={V.goLibrary} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", minWidth: "60px", padding: "6px", border: "0", background: "none", font: "inherit", fontSize: "11px", fontWeight: "600", cursor: "pointer", color: V.nav.library.tab }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M4 4v16M9 4v16M14 5l5 15"></path></svg>Library</button>
<button onClick={V.goPremium} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", minWidth: "60px", padding: "6px", border: "0", background: "none", font: "inherit", fontSize: "11px", fontWeight: "600", cursor: "pointer", color: V.nav.premium.tab }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"></path></svg>Premium</button>
</nav>
</div>

{/* Modal */}
{V.modal.open && (<>
<div style={{ position: "fixed", top: "0", right: "0", bottom: "0", left: "0", zIndex: "50", background: "rgba(8,6,20,0.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
<div role="dialog" aria-modal="true" aria-label={V.modal.title} style={{ width: "100%", maxWidth: "440px", borderRadius: "26px", overflow: "hidden", background: "#1C1939", border: "1px solid rgba(244,233,216,0.1)", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>
<div style={{ height: "96px", background: V.modal.cover }} aria-hidden="true"></div>
<div style={{ padding: "24px 26px 26px" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 8px" }}>{V.modal.title}</h2>
<p style={{ margin: "0 0 18px", color: "#CFC9E6", lineHeight: "1.6" }}>{V.modal.text}</p>
{V.modal.isNewPl && (<>
<label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", marginBottom: "16px" }}>Playlist name<input value={V.newPlName} onChange={V.onNewPlName} placeholder="e.g. Harmattan mornings" style={{ height: "48px", padding: "0 14px", borderRadius: "12px", border: "1px solid rgba(244,233,216,0.18)", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "400" }} /></label>
</>)}
{V.modal.isAddTo && (<>
<div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "16px" }}>
{(V.addTargets || []).map((p, $index) => (<React.Fragment key={$index}>
<button onClick={p.add} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px", borderRadius: "12px", border: "0", background: "#16132E", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer", textAlign: "left" }}><span style={{ width: "40px", height: "40px", borderRadius: "8px", background: p.cover }}></span>{p.name}</button>
</React.Fragment>))}
</div>
</>)}
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
<button onClick={V.modal.primary} style={{ flex: "1", height: "48px", padding: "0 18px", borderRadius: "24px", border: "0", background: V.modal.primaryBg, color: V.modal.primaryFg, font: "inherit", fontWeight: "700", cursor: "pointer" }}>{V.modal.primaryLabel}</button>
<button onClick={V.closeModal} style={{ height: "48px", padding: "0 18px", borderRadius: "24px", border: "1px solid rgba(244,233,216,0.25)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600", cursor: "pointer" }}>{V.modal.closeLabel}</button>
</div>
</div>
</div>
</div>
</>)}

{/* Toast */}
{V.hasToast && (<>
<div role="status" className="toast" style={{ position: "fixed", left: "50%", transform: "translateX(-50%)", bottom: "130px", zIndex: "60", padding: "12px 20px", borderRadius: "999px", background: "#F4E9D8", color: "#16132E", fontWeight: "600", fontSize: "14px", boxShadow: "0 12px 30px rgba(0,0,0,0.35)", maxWidth: "90%" }}>{V.toast}</div>
</>)}
</div>
      </>
    );
  }

  constructor(props) {
    super(props);
    const plan = (props && props.startPlan) || 'free';
    this.state = {
      view: 'home', param: null, history: [], plan, userName: plan === 'guest' ? '' : 'Abdul-Rahim',
      loading: false, offline: false, q: '', lang: 'Dagbani',
      cur: null, playing: false, pos: 0, vol: 0.7, queue: [],
      liked: ['t4', 't7', 't12', 't17'], following: ['zuwera', 'akolgo'],
      myPls: [{ id: 'my1', name: 'Road to Wa', tracks: ['t4', 't5', 't6', 't21'], p: 'mosque', c: ['#4E7A52', '#16132E', '#E8A93A'] }, { id: 'my2', name: 'Gym in Kalpohin', tracks: [], p: 'weave', c: ['#3B1F24', '#C84F28', '#F4E9D8'] }],
      modal: null, modalCtx: null, toast: null, libTab: 'fav', newPlName: '',
      auth: { mode: 'login', id: '', pw: '', name: '', err: '', busy: false },
      co: { plan: 'monthly', method: 'mtn', phone: '', agree: false, step: 'form', fail: false, err: '' },
      payments: plan === 'premium' ? SAMPLE_PAYMENTS.slice() : [], dataSaver: true, quality: 'auto'
    };
  }
  componentWillUnmount() { this._halt(); clearTimeout(this.lt); clearTimeout(this.tt); clearTimeout(this.pt); if (this.ctx) { try { this.ctx.close(); } catch (e) {} } }

  /* ---------- navigation ---------- */
  go(view, param) {
    clearTimeout(this.lt);
    const h = this.state.history.concat([[this.state.view, this.state.param]]).slice(-40);
    this.setState({ view, param: param ?? null, loading: true, history: h, modal: null });
    this.lt = setTimeout(() => this.setState({ loading: false }), 420);
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  back() { const h = this.state.history.slice(); const last = h.pop(); if (!last) return; this.setState({ view: last[0], param: last[1], history: h, modal: null }); }
  toast(msg) { clearTimeout(this.tt); this.setState({ toast: msg }); this.tt = setTimeout(() => this.setState({ toast: null }), 2600); }

  setPlan(plan) {
    const patch = { plan, modal: null };
    if (plan === 'guest') patch.userName = '';
    else if (!this.state.userName) patch.userName = 'Abdul-Rahim';
    if (plan === 'premium' && this.state.payments.length === 0) patch.payments = SAMPLE_PAYMENTS.slice();
    if (plan !== 'premium') patch.payments = [];
    if (plan !== 'premium' && this.state.pos >= PREVIEW_SEC) { this._halt(); patch.playing = false; patch.pos = 0; }
    this.setState(patch, () => { if (this.state.playing) this._startEngine(this.state.pos); });
    this.toast(plan === 'guest' ? 'Viewing as a guest' : plan === 'free' ? 'Viewing as a free listener' : 'Viewing as a Premium subscriber');
  }

  gate(feature) {
    const plan = this.state.plan;
    if (plan === 'premium') return true;
    if (plan === 'guest') { this.setState({ modal: 'signin', modalCtx: feature }); return false; }
    this.setState({ modal: 'premium', modalCtx: feature }); return false;
  }
  toggleLike(id) {
    if (!this.gate('Save songs to your favourites')) return;
    const liked = this.state.liked.includes(id) ? this.state.liked.filter(x => x !== id) : this.state.liked.concat([id]);
    this.setState({ liked }); this.toast(liked.includes(id) ? 'Added to your favourites' : 'Removed from your favourites');
  }
  toggleFollow(id) {
    if (!this.gate('Follow artists and get new-release alerts')) return;
    const f = this.state.following.includes(id) ? this.state.following.filter(x => x !== id) : this.state.following.concat([id]);
    this.setState({ following: f }); this.toast(f.includes(id) ? 'Following ' + AR[id].name : 'Unfollowed ' + AR[id].name);
  }

  /* ---------- audio engine (synthesised demo audio) ---------- */
  _ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      this.ctx = new AC();
      this.comp = this.ctx.createDynamicsCompressor(); this.comp.connect(this.ctx.destination);
      this.master = this.ctx.createGain(); this.master.gain.value = this.state.vol * 0.8; this.master.connect(this.comp);
      const len = this.ctx.sampleRate * 0.5; this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }
  _rng(seed) { let s = seed || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  _build(t) {
    const r = this._rng(hash(t.id)); const g = SOUND[t.genre];
    const mel = []; for (let i = 0; i < 32; i++) mel.push(r() < (i % 4 === 0 ? 0.72 : 0.36) ? Math.floor(r() * 8) : null);
    const mel2 = mel.map(x => x == null ? (r() < 0.18 ? Math.floor(r() * 8) : null) : (r() < 0.35 ? Math.floor(r() * 8) : x));
    const kick = []; for (let i = 0; i < 32; i++) {
      kick.push(g.kick === 'four' ? i % 4 === 0 : g.kick === 'boom' ? [0, 10, 16, 19, 26].includes(i) : g.kick === 'soft' ? i % 8 === 0 : [0, 6, 10, 16, 22, 26].includes(i));
    }
    const bellPat = [0, 3, 6, 8, 11, 14];
    const bass = [0, 0, 3, 4].map(() => [0, 3, 4, 2][Math.floor(r() * 4)]);
    const root = 196 * Math.pow(2, Math.floor(r() * 7) / 12);
    return { g, mel, mel2, kick, bellPat, bass, root, sc: SCALES[g.mode], stepDur: 60 / g.bpm / 4 };
  }
  _env(gain, t, a, peak, dec) { gain.gain.setValueAtTime(0.0001, t); gain.gain.exponentialRampToValueAtTime(peak, t + a); gain.gain.exponentialRampToValueAtTime(0.0001, t + dec); }
  _osc(type, f, t, dur, peak) { const c = this.ctx; const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); const g = c.createGain(); this._env(g, t, 0.004, peak, dur); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); return o; }
  _voice(t, f, inst) {
    const c = this.ctx;
    if (inst === 'gyil') { this._osc('sine', f, t, 0.75, 0.3); this._osc('triangle', f * 4, t, 0.07, 0.05); this._osc('square', f * 1.004, t, 0.22, 0.02); }
    else if (inst === 'kologo') {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.03, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.04);
      const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(2600, t); fl.frequency.exponentialRampToValueAtTime(450, t + 0.32);
      const g = c.createGain(); this._env(g, t, 0.003, 0.17, 0.42); o.connect(fl); fl.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.5);
    }
    else if (inst === 'keys') { [1, 1.25, 1.5].forEach(m => this._osc('sine', f * m, t, 1.1, 0.08)); }
    else if (inst === 'guitar') { this._osc('triangle', f, t, 0.45, 0.2); this._osc('sine', f * 2, t, 0.3, 0.06); }
    else if (inst === 'drum') {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 0.75, t); o.frequency.exponentialRampToValueAtTime(f * 0.5, t + 0.13);
      const g = c.createGain(); this._env(g, t, 0.003, 0.42, 0.36); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.4);
    }
    else { this._osc('triangle', f, t, 0.35, 0.2); this._osc('square', f * 2, t, 0.09, 0.025); }
  }
  _kick(t, p) { const c = this.ctx; const o = c.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18); const g = c.createGain(); this._env(g, t, 0.002, p, 0.36); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.4); }
  _shaker(t, p) { const c = this.ctx; const s = c.createBufferSource(); s.buffer = this.noise; const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6500; const g = c.createGain(); this._env(g, t, 0.001, p, 0.05); s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t + 0.08); }
  _step(i, t) {
    const P = this.pat; if (!P) return;
    const m = (this.cycle % 2 === 1) ? P.mel2 : P.mel;
    if (P.kick[i]) this._kick(t, P.g.kick === 'boom' ? 0.85 : 0.55);
    if (i % 2 === 0) this._shaker(t, i % 4 === 2 ? 0.1 : 0.05);
    if (P.g.bell && P.bellPat.includes(i % 16)) { this._osc('square', 1320, t, 0.08, 0.03); }
    if (m[i] != null) this._voice(t, P.root * P.sc[m[i]], P.g.inst);
    if (i % 8 === 0) this._osc('sine', (P.root / 2) * P.sc[P.bass[i / 8]], t, 0.42, 0.26);
  }
  _startEngine(fromPos) {
    this._halt();
    const t = TR[this.state.cur]; if (!t) return;
    this.wallStart = performance.now() / 1000 - fromPos; this.fading = false;
    this.ticker = setInterval(() => this._tick(), 250);
    const c = this._ensure(); if (!c) return;
    this.master.gain.cancelScheduledValues(c.currentTime); this.master.gain.setValueAtTime(this.state.vol * 0.8, c.currentTime);
    this.pat = this._build(t);
    const total = Math.floor(fromPos / this.pat.stepDur); this.stepIdx = total % 32; this.cycle = Math.floor(total / 32);
    this.nextT = c.currentTime + 0.06;
    this.sched = setInterval(() => {
      while (this.nextT < c.currentTime + 0.12) { this._step(this.stepIdx, this.nextT); this.nextT += this.pat.stepDur; this.stepIdx++; if (this.stepIdx >= 32) { this.stepIdx = 0; this.cycle++; } }
    }, 25);
  }
  _halt() { clearInterval(this.sched); clearInterval(this.ticker); this.sched = null; this.ticker = null; }
  _tick() {
    const s = this.state; if (!s.playing) return;
    const t = TR[s.cur]; const pos = performance.now() / 1000 - this.wallStart;
    const limited = s.plan !== 'premium';
    if (limited && pos >= PREVIEW_SEC - 1.5 && !this.fading && this.ctx) { this.fading = true; this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.45); }
    if (limited && pos >= PREVIEW_SEC) { this._halt(); this.setState({ playing: false, pos: PREVIEW_SEC, modal: 'preview', modalCtx: s.cur }); return; }
    if (pos >= t.dur) { this.next(); return; }
    this.setState({ pos });
  }
  playTrack(id, list) {
    if (this.state.offline) { this.toast("You're offline. Reconnect to play music."); return; }
    if (id === this.state.cur) { this.toggle(); return; }
    this.setState({ cur: id, pos: 0, playing: true, queue: list && list.length ? list : [id] }, () => this._startEngine(0));
  }
  toggle() {
    const s = this.state;
    if (!s.cur) { this.playTrack('t1', PL.fresh.tracks); return; }
    if (s.playing) { this._halt(); this.setState({ playing: false }); return; }
    if (s.offline) { this.toast("You're offline. Reconnect to play music."); return; }
    let from = s.pos; if (s.plan !== 'premium' && from >= PREVIEW_SEC - 0.5) from = 0;
    this.setState({ playing: true, pos: from }, () => this._startEngine(from));
  }
  next() { const s = this.state; if (!s.cur) return; const q = s.queue.length ? s.queue : [s.cur]; const i = q.indexOf(s.cur); const n = q[(i + 1) % q.length]; this.setState({ cur: n, pos: 0, playing: true }, () => this._startEngine(0)); }
  prev() { const s = this.state; if (!s.cur) return; if (s.pos > 3) { this.setState({ pos: 0, playing: true }, () => this._startEngine(0)); return; } const q = s.queue.length ? s.queue : [s.cur]; const i = q.indexOf(s.cur); const n = q[(i - 1 + q.length) % q.length]; this.setState({ cur: n, pos: 0, playing: true }, () => this._startEngine(0)); }
  seek(e) {
    const s = this.state; if (!s.cur) return; let v = Number(e.target.value);
    if (s.plan !== 'premium' && v >= PREVIEW_SEC) { v = Math.max(0, PREVIEW_SEC - 5); this.setState({ modal: 'premium', modalCtx: 'Skip to any part of the full song' }); }
    this.setState({ pos: v }, () => { if (this.state.playing) this._startEngine(v); });
  }
  setVol(e) { const v = Number(e.target.value); this.setState({ vol: v }); if (this.master && this.ctx) this.master.gain.setValueAtTime(v * 0.8, this.ctx.currentTime); }

  /* ---------- auth & checkout ---------- */
  authSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    const a = this.state.auth; let err = '';
    const id = a.id.replace(/\s/g, '');
    if (a.mode === 'register' && a.name.trim().length < 2) err = 'Enter the name you want on your profile.';
    else if (!/^(\+?233|0)\d{9}$/.test(id) && !/^\S+@\S+\.\S+$/.test(id)) err = 'Enter a Ghana phone number (for example 024 123 4567) or an email address.';
    else if (a.pw.length < 8) err = 'Your password needs at least 8 characters.';
    if (err) { this.setState({ auth: Object.assign({}, a, { err }) }); return; }
    this.setState({ auth: Object.assign({}, a, { err: '', busy: true }) });
    this.pt = setTimeout(() => {
      const name = a.mode === 'register' ? a.name.trim() : 'Abdul-Rahim';
      this.setState({ plan: 'free', userName: name, auth: { mode: 'login', id: '', pw: '', name: '', err: '', busy: false } });
      this.go('home'); this.toast(a.mode === 'register' ? 'Account created. Welcome, ' + name + '!' : 'Welcome back, ' + name);
    }, 1000);
  }
  startCheckout(plan) {
    if (this.state.plan === 'guest') { this.setState({ modal: 'signin', modalCtx: 'Subscribe to Premium' }); return; }
    if (this.state.plan === 'premium') { this.toast('You already have Premium'); return; }
    this.setState({ co: Object.assign({}, this.state.co, { plan, step: 'form', err: '' }) }); this.go('checkout');
  }
  pay() {
    const c = this.state.co; let err = '';
    const momo = c.method !== 'card';
    if (momo && !/^(\+?233|0)\d{9}$/.test(c.phone.replace(/\s/g, ''))) err = 'Enter the 10-digit mobile money number that will approve the payment.';
    else if (!c.agree) err = 'Please confirm you understand how renewal works.';
    if (err) { this.setState({ co: Object.assign({}, c, { err }) }); return; }
    this.setState({ co: Object.assign({}, c, { err: '', step: 'processing' }) });
    this.pt = setTimeout(() => {
      const cc = this.state.co;
      if (cc.fail) { this.setState({ co: Object.assign({}, cc, { step: 'failed' }) }); return; }
      const amt = cc.plan === 'annual' ? PRICE.annual : PRICE.monthly;
      const m = { mtn: 'MTN MoMo', telecel: 'Telecel Cash', at: 'AirtelTigo Money', card: 'Card' }[cc.method];
      const pay = { date: '21 Dec 2026', desc: cc.plan === 'annual' ? 'Premium annual' : 'Premium monthly', method: m, ref: 'NM-DEMO-' + (50000 + Math.floor(Math.random() * 49999)), amount: amt.toFixed(2), status: 'Paid' };
      this.setState({ plan: 'premium', payments: [pay].concat(this.state.payments), co: Object.assign({}, cc, { step: 'success' }) });
    }, 2600);
  }

  /* ---------- view models ---------- */
  _t(t, i, list) {
    const s = this.state; const a = AR[t.artist]; const active = s.cur === t.id; const liked = s.plan === 'premium' && s.liked.includes(t.id); const prem = s.plan === 'premium';
    return {
      id: t.id, n: i + 1, title: t.title, artistName: a.name, lang: a.lang, genreName: GR[t.genre].name, plays: t.plays, dur: fmt(t.dur), year: t.year,
      cover: cover(t.p, tcolors(t)), rowBg: active ? 'rgba(200,79,40,0.14)' : 'transparent', titleColor: active ? '#F07A52' : '#F4E9D8',
      showPause: active && s.playing, showPlay: !(active && s.playing), playLabel: (active && s.playing ? 'Pause ' : 'Play ') + t.title,
      access: prem ? 'FULL' : 'PREVIEW 0:30', accessBg: prem ? 'rgba(94,140,97,0.2)' : 'rgba(232,169,58,0.14)', accessFg: prem ? '#9DCC9F' : '#E8A93A',
      liked, likeLabel: liked ? 'Remove from favourites' : 'Save to favourites', heartFill: liked ? '#C84F28' : 'none', heartStroke: liked ? '#C84F28' : '#A59FC4',
      play: () => this.playTrack(t.id, list), open: () => this.go('song', t.id), openArtist: () => this.go('artist', t.artist), like: () => this.toggleLike(t.id)
    };
  }
  _list(ids) { return ids.map((id, i) => this._t(TR[id], i, ids)); }
  _a(a) { return { id: a.id, name: a.name, town: a.town, lang: a.lang, genreName: GR[a.genre].name, raw: a, open: () => this.go('artist', a.id) }; }
  _g(g) { return { id: g.id, name: g.name, region: g.region, blurb: g.blurb, cover: cover(g.p, g.c), open: () => this.go('genre', g.id) }; }
  _al(a) { const ar = AR[a.artist]; return { id: a.id, title: a.title, type: a.type, typeUpper: a.type.toUpperCase(), year: a.year, count: a.tracks.length, artistName: ar.name, cover: cover(a.p, ar.c), open: () => this.go('album', a.id) }; }
  _p(p) { return { id: p.id, name: p.name, desc: p.desc || '', count: p.tracks.length, cover: cover(p.p, p.c), open: () => this.go('playlist', p.id) }; }

  renderVals() {
    const s = this.state; const plan = s.plan;
    const isGuest = plan === 'guest', isFree = plan === 'free', isPremium = plan === 'premium';
    const show = !s.loading && !s.offline;
    const views = ['home', 'discover', 'search', 'genre', 'artist', 'song', 'playlist', 'album', 'library', 'auth', 'profile', 'premium', 'checkout'];
    const v = {}; views.forEach(x => { v[x] = show && s.view === x; });
    const navOf = (keys) => { const on = keys.includes(s.view); return { bg: on ? '#2C2753' : 'transparent', fg: on ? '#F4E9D8' : '#CFC9E6', tab: on ? '#E8A93A' : '#A59FC4' }; };
    const nav = { home: navOf(['home']), discover: navOf(['discover', 'genre']), search: navOf(['search']), library: navOf(['library', 'playlist']), premium: navOf(['premium', 'checkout']) };
    const demoBtn = (on) => ({ on, bg: on ? '#E8A93A' : 'transparent', fg: on ? '#16132E' : '#CFC9E6' });
    const allIds = TRACKS.map(t => t.id);
    const trendingIds = ['t12', 't1', 't13', 't2', 't17', 't4'];

    // search
    const q = s.q.trim().toLowerCase();
    const sr = { artists: [], tracks: [], genres: [], albums: [] };
    if (q) {
      sr.artists = ARTISTS.filter(a => (a.name + ' ' + a.town + ' ' + a.lang).toLowerCase().includes(q)).map(a => this._a(a));
      const tids = TRACKS.filter(t => { const a = AR[t.artist]; return (t.title + ' ' + a.name + ' ' + a.town + ' ' + a.lang + ' ' + GR[t.genre].name).toLowerCase().includes(q); }).map(t => t.id);
      sr.tracks = this._list(tids);
      sr.albums = ALBUMS.filter(a => (a.title + ' ' + a.type + ' ' + AR[a.artist].name).toLowerCase().includes(q)).map(a => this._al(a));
      sr.genres = GENRES.filter(g => (g.name + ' ' + g.region).toLowerCase().includes(q)).map(g => this._g(g));
    }
    sr.hasArtists = sr.artists.length > 0; sr.hasAlbums = sr.albums.length > 0; sr.hasTracks = sr.tracks.length > 0; sr.hasGenres = sr.genres.length > 0;
    const anyRes = sr.hasArtists || sr.hasTracks || sr.hasGenres || sr.hasAlbums;

    // genre / artist / song / playlist detail
    const gObj = GR[s.param] || GENRES[0];
    const gIds = TRACKS.filter(t => t.genre === gObj.id).map(t => t.id);
    const genre = Object.assign(this._g(gObj), { tracks: this._list(gIds), artists: ARTISTS.filter(a => a.genre === gObj.id || TRACKS.some(t => t.artist === a.id && t.genre === gObj.id)).map(a => this._a(a)), playAll: () => this.playTrack(gIds[0], gIds) });
    const aObj = AR[s.param] || ARTISTS[0];
    const aIds = TRACKS.filter(t => t.artist === aObj.id).map(t => t.id);
    const following = isPremium && s.following.includes(aObj.id);
    const artist = Object.assign(this._a(aObj), {
      bio: aObj.bio, listeners: aObj.listeners, followers: aObj.followers, banner: cover(GR[aObj.genre].p, aObj.c), tracks: this._list(aIds),
      related: ARTISTS.filter(a => a.id !== aObj.id).slice(0, 4).map(a => this._a(a)), playAll: () => this.playTrack(aIds[0], aIds),
      releases: ALBUMS.filter(a => a.artist === aObj.id).map(a => this._al(a)), hasReleases: ALBUMS.some(a => a.artist === aObj.id),
      following, followLabel: following ? 'Following' : 'Follow', followBg: following ? '#F4E9D8' : 'transparent', followFg: following ? '#16132E' : '#F4E9D8', follow: () => this.toggleFollow(aObj.id)
    });
    const tObj = TR[s.param] || TRACKS[0];
    const tA = AR[tObj.artist]; const moreIds = TRACKS.filter(t => t.artist === tObj.artist && t.id !== tObj.id).map(t => t.id);
    const tv = this._t(tObj, 0, [tObj.id].concat(moreIds));
    const song = Object.assign(tv, {
      artistRaw: tA, writer: CREDITS[tA.id][0], producer: CREDITS[tA.id][1], more: this._list(moreIds),
      playLabel: (s.cur === tObj.id && s.playing) ? 'Pause' : (isPremium ? 'Play song' : 'Play 30-second preview'),
      likeText: tv.liked ? 'Saved' : 'Save',
      accessTitle: isPremium ? 'Full song · ' + fmt(tObj.dur) : '30-second preview',
      accessText: isPremium ? 'Your Premium subscription plays this song in full, with no audio ads.' : 'Free listening plays the first 30 seconds. Premium plays all ' + fmt(tObj.dur) + ' of this song.',
      accessBg: isPremium ? 'rgba(94,140,97,0.12)' : '#2A2340', accessBorder: isPremium ? 'rgba(125,176,127,0.4)' : 'rgba(232,169,58,0.4)',
      addTo: () => { if (this.gate('Build your own playlists')) this.setState({ modal: 'addto', modalCtx: tObj.id }); },
      share: () => this.toast('Link to “' + tObj.title + '” copied'), openArtist: () => this.go('artist', tA.id),
      hasAlbum: !!TR_AL[tObj.id], albumLabel: TR_AL[tObj.id] ? 'From the ' + AL[TR_AL[tObj.id]].type + ' “' + AL[TR_AL[tObj.id]].title + '”' : '',
      albumCover: TR_AL[tObj.id] ? cover(AL[TR_AL[tObj.id]].p, tA.c) : 'none', openAlbum: () => TR_AL[tObj.id] && this.go('album', TR_AL[tObj.id])
    });
    const alObj = AL[s.param] || ALBUMS[0]; const alA = AR[alObj.artist];
    const al = Object.assign(this._al(alObj), {
      kicker: alObj.type.toUpperCase() + ' · ' + alObj.year, blurb: alObj.blurb, artistRaw: alA, genreName: GR[alA.genre].name,
      total: fmt(alObj.tracks.reduce((n, id) => n + TR[id].dur, 0)), tracks: this._list(alObj.tracks),
      playAll: () => (alObj.tracks.includes(s.cur) ? this.toggle() : this.playTrack(alObj.tracks[0], alObj.tracks)), playLabel: (alObj.tracks.includes(s.cur) && s.playing) ? 'Pause' : (isPremium ? 'Play ' + alObj.type : 'Play previews'),
      openArtist: () => this.go('artist', alA.id), share: () => this.toast('Link to “' + alObj.title + '” copied'),
      more: ALBUMS.filter(a => a.id !== alObj.id).slice(0, 4).map(a => this._al(a)), hasMore: ALBUMS.length > 1
    });
    const plObj = PL[s.param] || s.myPls.find(p => p.id === s.param) || PLAYLISTS[0];
    const isMine = !PL[plObj.id];
    const pl = Object.assign(this._p(plObj), {
      kind: isMine ? 'YOUR PLAYLIST' : 'CURATED PLAYLIST', desc: isMine ? 'Made by you.' : plObj.desc, tracks: this._list(plObj.tracks),
      hasTracks: plObj.tracks.length > 0, empty: plObj.tracks.length === 0, total: fmt(plObj.tracks.reduce((n, id) => n + TR[id].dur, 0)) + ' total',
      playAll: () => plObj.tracks.length && this.playTrack(plObj.tracks[0], plObj.tracks)
    });

    // library
    const libTabs = [['fav', 'Favourites'], ['pl', 'Playlists'], ['fol', 'Following']].map(([k, label]) => ({ label, on: s.libTab === k, bg: s.libTab === k ? '#F4E9D8' : '#221E42', fg: s.libTab === k ? '#16132E' : '#F4E9D8', pick: () => this.setState({ libTab: k }) }));
    const lib = {
      favOn: s.libTab === 'fav', plOn: s.libTab === 'pl', folOn: s.libTab === 'fol',
      fav: this._list(s.liked), hasFav: s.liked.length > 0, favEmpty: s.liked.length === 0,
      pls: s.myPls.map(p => this._p(p)), fol: s.following.map(id => this._a(AR[id])), hasFol: s.following.length > 0, folEmpty: s.following.length === 0
    };

    // player
    const ct = TR[s.cur];
    const limited = !isPremium;
    const durSec = ct ? (limited ? ct.dur : ct.dur) : 0;
    const ctLiked = ct && isPremium && s.liked.includes(ct.id);
    const pc = ct ? {
      has: true, title: ct.title, sub: AR[ct.artist].name + ' · ' + AR[ct.artist].lang, cover: cover(ct.p, tcolors(ct)), open: () => this.go('song', ct.id),
      showPause: s.playing, showPlay: !s.playing, toggleLabel: s.playing ? 'Pause' : 'Play',
      posLabel: fmt(s.pos), durLabel: fmt(ct.dur), durSec, posInt: Math.floor(s.pos), posPct: Math.min(100, (s.pos / ct.dur) * 100).toFixed(2),
      previewPct: limited ? ((PREVIEW_SEC / ct.dur) * 100).toFixed(2) : '0', limited,
      barBg: limited ? 'repeating-linear-gradient(90deg, rgba(232,169,58,0.25) 0 4px, transparent 4px 8px)' : 'rgba(244,233,216,0.16)',
      showLimitNote: limited, limitNote: 'Preview: first 0:30 · Premium plays the full ' + fmt(ct.dur),
      liked: !!ctLiked, likeLabel: ctLiked ? 'Remove from favourites' : 'Save to favourites', heartFill: ctLiked ? '#C84F28' : 'none', heartStroke: ctLiked ? '#C84F28' : '#A59FC4', like: () => this.toggleLike(ct.id)
    } : {
      has: false, title: 'Nothing playing yet', sub: 'Pick a song to start listening', cover: 'repeating-linear-gradient(90deg, #221E42 0 8px, #16132E 8px 11px)', open: () => {},
      showPause: false, showPlay: true, toggleLabel: 'Play', posLabel: '0:00', durLabel: '0:00', durSec: 1, posInt: 0, posPct: '0', previewPct: '0', limited: false,
      barBg: 'rgba(244,233,216,0.12)', showLimitNote: false, limitNote: '', liked: false, likeLabel: '', heartFill: 'none', heartStroke: '#A59FC4', like: () => {}
    };

    // modal
    const mt = s.modalCtx && TR[s.modalCtx];
    let modal = { open: !!s.modal, title: '', text: '', cover: cover('smock', ['#E8A93A', '#16132E', '#C84F28']), primaryLabel: 'See Premium', primaryBg: '#E8A93A', primaryFg: '#16132E', closeLabel: 'Not now', primary: () => this.go('premium'), isNewPl: false, isAddTo: false };
    if (s.modal === 'preview' && mt) Object.assign(modal, { title: 'That was the 30-second preview', text: 'Premium plays all ' + fmt(mt.dur) + ' of “' + mt.title + '” by ' + AR[mt.artist].name + ', and every other song in full.', cover: cover(mt.p, tcolors(mt)), primaryLabel: isGuest ? 'Create free account' : 'Go Premium', primary: isGuest ? () => this.go('auth', 'register') : () => this.go('premium') });
    if (s.modal === 'premium') Object.assign(modal, { title: 'Part of Premium', text: (s.modalCtx || 'This feature') + ' with Premium, from GH₵' + PRICE.monthly + ' a month (proposed price).' });
    if (s.modal === 'signin') Object.assign(modal, { title: 'Sign in to continue', text: (s.modalCtx || 'This') + ' needs an account. Creating one takes a phone number or email, nothing more.', primaryLabel: 'Create free account', primaryBg: '#C84F28', primaryFg: '#FFFFFF', primary: () => this.go('auth', 'register') });
    if (s.modal === 'newpl') Object.assign(modal, { title: 'New playlist', text: 'Give it a name. You can add songs from any song page.', cover: cover('weave', ['#2C2753', '#16132E', '#E8A93A']), primaryLabel: 'Create', primaryBg: '#C84F28', primaryFg: '#FFFFFF', closeLabel: 'Cancel', isNewPl: true,
      primary: () => { const name = s.newPlName.trim() || 'My playlist ' + (s.myPls.length + 1); const np = { id: 'my' + Date.now(), name, tracks: [], p: 'dots', c: ['#2E6F6A', '#16132E', '#E8A93A'] }; this.setState({ myPls: s.myPls.concat([np]), modal: null, newPlName: '' }); this.toast('Created “' + name + '”'); } });
    if (s.modal === 'addto' && mt) Object.assign(modal, { title: 'Add to playlist', text: 'Choose where to add “' + mt.title + '”.', cover: cover(mt.p, tcolors(mt)), primaryLabel: 'New playlist', primaryBg: '#F4E9D8', primaryFg: '#16132E', closeLabel: 'Cancel', isAddTo: true, primary: () => this.setState({ modal: 'newpl' }) });
    const addTargets = s.myPls.map(p => ({ name: p.name, cover: cover(p.p, p.c), add: () => { const id = s.modalCtx; const myPls = s.myPls.map(x => x.id === p.id ? Object.assign({}, x, { tracks: x.tracks.includes(id) ? x.tracks : x.tracks.concat([id]) }) : x); this.setState({ myPls, modal: null }); this.toast('Added to “' + p.name + '”'); } }));

    // checkout
    const c = s.co;
    const methods = [
      { k: 'mtn', label: 'MTN MoMo', sub: 'Approve on your phone', short: 'MTN', swatch: '#E8C33A', swatchFg: '#16132E' },
      { k: 'telecel', label: 'Telecel Cash', sub: 'Approve on your phone', short: 'TC', swatch: '#C8342E', swatchFg: '#FFFFFF' },
      { k: 'at', label: 'AirtelTigo Money', sub: 'Approve on your phone', short: 'AT', swatch: '#2F5DA8', swatchFg: '#FFFFFF' },
      { k: 'card', label: 'Visa or Mastercard', sub: 'Secure provider page', short: 'CARD', swatch: '#F4E9D8', swatchFg: '#16132E' }
    ].map(m => Object.assign(m, { on: c.method === m.k, border: c.method === m.k ? '#E8A93A' : 'rgba(244,233,216,0.12)', pick: () => this.setState({ co: Object.assign({}, this.state.co, { method: m.k, err: '' }) }) }));
    const amount = c.plan === 'annual' ? PRICE.annual : PRICE.monthly;
    const co = {
      isForm: c.step === 'form', isProcessing: c.step === 'processing', isSuccess: c.step === 'success', isFailed: c.step === 'failed',
      methods, isMomo: c.method !== 'card', isCard: c.method === 'card', phone: c.phone, agree: c.agree, fail: c.fail, hasErr: !!c.err, err: c.err,
      amount, planName: c.plan === 'annual' ? 'annual' : 'monthly', period: c.plan === 'annual' ? '12 months of full-song streaming' : '1 month of full-song streaming',
      renewText: c.plan === 'annual' ? 'I understand Premium renews every year at GH₵' + PRICE.annual + ' until I cancel, and I\'ll get a reminder 7 days before.' : 'I understand Premium renews every month at GH₵' + PRICE.monthly + ' until I cancel.',
      processingText: c.method === 'card' ? 'Finish on the provider\'s secure page. We\'ll unlock Premium once the provider confirms the payment to our servers.' : 'We sent a payment request to ' + (c.phone || 'your number') + '. Enter your PIN to approve. Premium unlocks once the provider confirms the payment to our servers.',
      monthlyOn: c.plan === 'monthly', annualOn: c.plan === 'annual', monthlyBorder: c.plan === 'monthly' ? '#E8A93A' : 'rgba(244,233,216,0.2)', annualBorder: c.plan === 'annual' ? '#E8A93A' : 'rgba(244,233,216,0.2)'
    };
    const setCo = (k) => (e) => this.setState({ co: Object.assign({}, this.state.co, { [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value, err: '' }) });
    const setAu = (k) => (e) => this.setState({ auth: Object.assign({}, this.state.auth, { [k]: e.target.value, err: '' }) });

    const au = s.auth; const reg = au.mode === 'register';
    const initials = (s.userName || 'G').split(/[\s-]+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
    const hour = 19;

    return {
      plan, isGuest, isFree, isPremium, notPremium: !isPremium, signedIn: !isGuest, offline: s.offline,
      showLoading: s.loading && !s.offline, showOffline: s.offline, v, nav,
      demo: { guest: demoBtn(isGuest), free: demoBtn(isFree), premium: demoBtn(isPremium) },
      asGuest: () => this.setPlan('guest'), asFree: () => this.setPlan('free'), asPremium: () => this.setPlan('premium'),
      toggleOffline: (e) => { const off = e.target.checked; if (off) { this._halt(); this.setState({ offline: true, playing: false }); } else { this.setState({ offline: false }); } },
      retry: () => { this.setState({ offline: false }); this.go(s.view, s.param); },
      goHome: () => this.go('home'), goDiscover: () => this.go('discover'), goSearch: () => this.go('search'), goLibrary: () => this.go('library'),
      goPremium: () => this.go('premium'), goProfile: () => this.go('profile'),
      goLogin: () => { this.setState({ auth: Object.assign({}, au, { mode: 'login', err: '' }) }); this.go('auth'); },
      goRegister: () => { this.setState({ auth: Object.assign({}, au, { mode: 'register', err: '' }) }); this.go('auth'); },
      back: () => this.back(), noBack: s.history.length === 0, backOpacity: s.history.length === 0 ? 0.4 : 1,
      showSideUpsell: !isPremium, sidePlaylists: PLAYLISTS.slice(0, 5).map(p => this._p(p)),
      userName: s.userName || 'Guest', initials, maskedId: '024 ••• ••67',
      planBadge: isPremium ? { label: 'PREMIUM', bg: '#E8A93A', fg: '#16132E' } : { label: 'FREE', bg: 'rgba(244,233,216,0.14)', fg: '#F4E9D8' },
      greeting: isGuest ? 'Music from Northern Ghana, in one place.' : (hour < 12 ? 'Good morning, ' : hour < 17 ? 'Good afternoon, ' : 'Good evening, ') + (s.userName || '').split(' ')[0] + '. New this week:',
      hero: this._t(TR.t1, 0, PL.fresh.tracks), heroArtist: AR.zuwera, heroPlayLabel: (s.cur === 't1' && s.playing) ? 'Pause' : (isPremium ? 'Play song' : 'Play preview'),
      price: { monthly: PRICE.monthly, annual: PRICE.annual, saving: PRICE.monthly * 12 - PRICE.annual },
      trending: this._list(trendingIds), genres: GENRES.map(g => this._g(g)), artists: ARTISTS.map(a => this._a(a)), playlists: PLAYLISTS.map(p => this._p(p)),
      newReleases: this._list(TRACKS.filter(t => t.year === '2026').map(t => t.id)),
      langChips: LANGS.map(l => ({ label: l, on: s.lang === l, bg: s.lang === l ? '#F4E9D8' : 'transparent', fg: s.lang === l ? '#16132E' : '#F4E9D8', border: s.lang === l ? '#F4E9D8' : 'rgba(244,233,216,0.25)', pick: () => this.setState({ lang: l }) })),
      langTracks: this._list(TRACKS.filter(t => AR[t.artist].lang.includes(s.lang)).map(t => t.id)),
      moods: [['Festival', 'festival', 'Damba, Bawa and simpa'], ['Worship', 'worship', 'Praise in local languages'], ['Late night', 'afterdark', 'Simpa and hip-hop'], ['Market day', 'market', 'Kologo and gyil']].map(([label, id, sub]) => ({ label, sub, cover: cover(PL[id].p, PL[id].c), open: () => this.go('playlist', id) })),
      q: s.q, hasQuery: !!q, noQuery: !q, hasResults: !!q && anyRes, noResults: !!q && !anyRes, sr,
      onSearch: (e) => this.setState({ q: e.target.value }), clearSearch: () => this.setState({ q: '' }),
      suggestions: ['Tamale', 'Gyil', 'Dagaare', 'Kologo', 'Bolgatanga', 'Gospel'].map(x => ({ label: x, pick: () => this.setState({ q: x }) })),
      genre, artist, song, pl, al, albums: ALBUMS.map(a => this._al(a)), libTabs, lib, newPlaylist: () => this.setState({ modal: 'newpl', newPlName: '' }),
      auth: { title: reg ? 'Create your free account' : 'Welcome back', sub: reg ? 'Free accounts browse everything and hear 30-second previews.' : 'Sign in to keep listening.', loginOn: !reg, regOn: reg,
        loginBg: !reg ? '#2C2753' : 'transparent', loginFg: !reg ? '#F4E9D8' : '#A59FC4', regBg: reg ? '#2C2753' : 'transparent', regFg: reg ? '#F4E9D8' : '#A59FC4',
        id: au.id, pw: au.pw, name: au.name, err: au.err, hasErr: !!au.err, busy: au.busy, cta: au.busy ? 'Please wait…' : (reg ? 'Create account' : 'Sign in') },
      authLogin: () => this.setState({ auth: Object.assign({}, au, { mode: 'login', err: '' }) }), authRegister: () => this.setState({ auth: Object.assign({}, au, { mode: 'register', err: '' }) }),
      authName: setAu('name'), authId: setAu('id'), authPw: setAu('pw'), authSubmit: (e) => this.authSubmit(e),
      sub: isPremium ? { title: 'Premium monthly', text: 'Renews on 21 January 2027 for GH₵' + PRICE.monthly + ' via MTN MoMo. You can cancel any time.', border: 'rgba(232,169,58,0.45)', primaryLabel: 'Switch to annual', primary: () => this.toast('Plan changes will take effect at your next renewal') }
        : { title: 'Free plan', text: 'You can browse everything and hear 30-second previews.', border: 'rgba(244,233,216,0.1)', primaryLabel: 'Go Premium', primary: () => this.go('premium') },
      cancelSub: () => this.toast('Auto-renew turned off. Premium stays active until 21 January 2027.'),
      payments: s.payments, hasPayments: s.payments.length > 0, noPayments: s.payments.length === 0,
      dataSaver: s.dataSaver, toggleSaver: (e) => this.setState({ dataSaver: e.target.checked }), quality: s.quality, setQuality: (e) => this.setState({ quality: e.target.value }),
      requestData: () => this.toast("We'll email a copy of your data within 30 days (demo)"),
      signOut: () => { this.setState({ plan: 'guest', userName: '' }); this.go('home'); this.toast('Signed out'); },
      deleteAcct: () => this.toast('Account deletion asks you to confirm by SMS code first (demo)'),
      buyMonthly: () => this.startCheckout('monthly'), buyAnnual: () => this.startCheckout('annual'),
      buyMonthlySwitch: () => this.setState({ co: Object.assign({}, c, { plan: 'monthly' }) }), buyAnnualSwitch: () => this.setState({ co: Object.assign({}, c, { plan: 'annual' }) }),
      co, coPhone: setCo('phone'), coAgree: setCo('agree'), coFail: setCo('fail'), pay: () => this.pay(), coRetry: () => this.setState({ co: Object.assign({}, c, { step: 'form' }) }),
      pc, toggle: () => this.toggle(), next: () => this.next(), prev: () => this.prev(), seek: (e) => this.seek(e), vol: s.vol, setVol: (e) => this.setVol(e),
      modal, closeModal: () => this.setState({ modal: null }), addTargets, newPlName: s.newPlName, onNewPlName: (e) => this.setState({ newPlName: e.target.value }),
      toast: s.toast || '', hasToast: !!s.toast
    };
  }
}

export default ListenerApp;
