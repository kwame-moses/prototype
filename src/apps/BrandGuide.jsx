import React from 'react';
import Portrait from '../components/Portrait.jsx';
import TrackRow from '../components/TrackRow.jsx';
import '../styles/brand.css';

class BrandGuide extends React.Component {
  render() {
    const V = this.renderVals();
    return (
      <>
<div className="br" style={{ maxWidth: "1440px", margin: "0 auto", background: "#16132E", color: "#F4E9D8", fontFamily: "Inter, system-ui, sans-serif", padding: "64px 64px 80px", display: "flex", flexDirection: "column", gap: "64px" }}>

<header style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "flex-end", justifyContent: "space-between" }}>
<div style={{ flex: "1 1 560px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.12em", color: "#E8A93A" }}>VISUAL IDENTITY · STAGE 1 PROTOTYPE</div>
<h1 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "76px", lineHeight: "0.98", margin: "14px 0 18px", letterSpacing: "-0.03em" }}>Smock &amp; Savanna</h1>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "#CFC9E6", maxWidth: "640px" }}>A modern streaming brand rooted in the North: the woven stripes of the fugu smock, Bolgatanga basket weave, Sirigu wall painting, the Sahelian mud mosques and the colour of laterite earth and shea gold. Geometric, confident and current, never a museum piece.</p>
</div>
<div style={{ display: "flex", alignItems: "center", gap: "18px", padding: "28px 32px", borderRadius: "28px", background: "#221E42" }}>
<svg width="92" height="92" viewBox="0 0 40 40" role="img" aria-label="Northern Music logo mark"><rect width="40" height="40" rx="11" fill="#C84F28"></rect><circle cx="29" cy="11" r="4" fill="#E8A93A"></circle><rect x="8" y="17" width="3.2" height="15" rx="1.6" fill="#F4E9D8"></rect><rect x="13.6" y="13" width="3.2" height="19" rx="1.6" fill="#F4E9D8"></rect><rect x="19.2" y="19" width="3.2" height="13" rx="1.6" fill="#F4E9D8"></rect><rect x="24.8" y="22" width="3.2" height="10" rx="1.6" fill="#F4E9D8"></rect><rect x="30.4" y="25" width="3.2" height="7" rx="1.6" fill="#F4E9D8"></rect></svg>
<div><div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontWeight: "800", fontSize: "34px", lineHeight: "0.95", letterSpacing: "0.02em" }}>NORTHERN<br /><span style={{ color: "#E8A93A" }}>MUSIC</span></div><div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "8px", maxWidth: "220px", lineHeight: "1.5" }}>Mark: gyil keys that double as a sound meter, under a rising savanna sun. Working mark only; the name is not yet a confirmed trademark.</div></div>
</div>
</header>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "34px", margin: "0 0 6px" }}>Colour</h2>
<p style={{ margin: "0 0 22px", color: "#CFC9E6", fontSize: "16px" }}>Dark-first, for night listening and to make the artwork glow. Gold means Premium, everywhere.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "16px" }}>
<div style={{ borderRadius: "20px", overflow: "hidden", background: "#1C1939" }}><div style={{ height: "120px", background: "#16132E", border: "1px solid rgba(244,233,216,0.18)", borderRadius: "20px 20px 0 0" }}></div><div style={{ padding: "14px 16px" }}><div style={{ fontWeight: "700" }}>Smock Indigo</div><div style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px", color: "#CFC9E6" }}>#16132E</div><div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "6px", lineHeight: "1.5" }}>App background. Surfaces #1C1939, #221E42, #2C2753.</div></div></div>
<div style={{ borderRadius: "20px", overflow: "hidden", background: "#1C1939" }}><div style={{ height: "120px", background: "#C84F28" }}></div><div style={{ padding: "14px 16px" }}><div style={{ fontWeight: "700" }}>Laterite</div><div style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px", color: "#CFC9E6" }}>#C84F28 · text #F07A52</div><div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "6px", lineHeight: "1.5" }}>Play and primary actions. White text on it passes 4.5:1.</div></div></div>
<div style={{ borderRadius: "20px", overflow: "hidden", background: "#1C1939" }}><div style={{ height: "120px", background: "#E8A93A" }}></div><div style={{ padding: "14px 16px" }}><div style={{ fontWeight: "700" }}>Shea Gold</div><div style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px", color: "#CFC9E6" }}>#E8A93A</div><div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "6px", lineHeight: "1.5" }}>Reserved for Premium: badges, upgrade buttons, the preview marker.</div></div></div>
<div style={{ borderRadius: "20px", overflow: "hidden", background: "#1C1939" }}><div style={{ height: "120px", background: "#F4E9D8" }}></div><div style={{ padding: "14px 16px" }}><div style={{ fontWeight: "700" }}>Savanna Sand</div><div style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px", color: "#CFC9E6" }}>#F4E9D8</div><div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "6px", lineHeight: "1.5" }}>Main text and light buttons. Secondary text #CFC9E6, muted #A59FC4.</div></div></div>
<div style={{ borderRadius: "20px", overflow: "hidden", background: "#1C1939" }}><div style={{ height: "120px", background: "#4E7A52" }}></div><div style={{ padding: "14px 16px" }}><div style={{ fontWeight: "700" }}>Baobab Green</div><div style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px", color: "#CFC9E6" }}>#4E7A52 · text #9DCC9F</div><div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "6px", lineHeight: "1.5" }}>Success, approved, live, verified. Always with a label.</div></div></div>
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "34px", margin: "0 0 6px" }}>Typography</h2>
<p style={{ margin: "0 0 22px", color: "#CFC9E6", fontSize: "16px" }}>Bricolage Grotesque for headlines: warm, a little hand-made, very modern. Inter for everything you read and tap. Both are free Google Fonts. Local letters such as Ɛ, Ɔ, Ŋ and Ɣ must be checked in each font before launch, with Noto Sans as the fallback.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
<div style={{ flex: "3 1 600px", padding: "30px", borderRadius: "22px", background: "#1C1939", display: "flex", flexDirection: "column", gap: "14px" }}>
<div className="br-type-row" style={{ display: "flex", alignItems: "baseline", gap: "20px" }}><span style={{ width: "90px", flexShrink: "0", fontSize: "12px", color: "#A59FC4" }}>Display 64</span><span style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "64px", fontWeight: "700", lineHeight: "1", letterSpacing: "-0.02em" }} className="br-xl">Harmattan Love</span></div>
<div className="br-type-row" style={{ display: "flex", alignItems: "baseline", gap: "20px" }}><span style={{ width: "90px", flexShrink: "0", fontSize: "12px", color: "#A59FC4" }}>Title 44</span><span style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "44px", fontWeight: "700", lineHeight: "1.05" }} className="br-l">Discover the North</span></div>
<div className="br-type-row" style={{ display: "flex", alignItems: "baseline", gap: "20px" }}><span style={{ width: "90px", flexShrink: "0", fontSize: "12px", color: "#A59FC4" }}>Section 26</span><span style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "26px", fontWeight: "700" }}>Trending in the North</span></div>
<div className="br-type-row" style={{ display: "flex", alignItems: "baseline", gap: "20px" }}><span style={{ width: "90px", flexShrink: "0", fontSize: "12px", color: "#A59FC4" }}>Body 16</span><span style={{ fontSize: "16px", lineHeight: "1.6", color: "#CFC9E6" }}>Free listening plays the first 30 seconds. Premium plays the whole song.</span></div>
<div className="br-type-row" style={{ display: "flex", alignItems: "baseline", gap: "20px" }}><span style={{ width: "90px", flexShrink: "0", fontSize: "12px", color: "#A59FC4" }}>Label 12</span><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#E8A93A" }}>PREVIEW 0:30 · NEW RELEASE</span></div>
</div>
<div style={{ flex: "1 1 280px", padding: "30px", borderRadius: "22px", background: "#221E42" }}>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "120px", fontWeight: "800", lineHeight: "1" }}>Aa</div>
<div style={{ fontFamily: "Inter, 'Noto Sans', sans-serif", fontSize: "30px", marginTop: "10px" }}>Ɛ ɛ Ɔ ɔ Ŋ ŋ Ɣ ɣ</div>
<div style={{ fontSize: "14px", color: "#A59FC4", marginTop: "10px", lineHeight: "1.6" }}>Song titles in Dagbani, Dagaare, Gurune and other languages use these letters. Test glyph support and spelling with native speakers.</div>
</div>
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "34px", margin: "0 0 6px" }}>Pattern library</h2>
<p style={{ margin: "0 0 22px", color: "#CFC9E6", fontSize: "16px" }}>Generated in code from three brand colours, so every release gets distinctive artwork even before an artist uploads a cover, at almost no download cost.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "16px" }}>
<div><div data-ar="1" style={{ aspectRatio: "1", borderRadius: "18px", background: "repeating-linear-gradient(90deg, #C84F28 0 10px, #16132E 10px 13px, #C84F28 13px 20px, #E8A93A 20px 22px)" }}></div><div style={{ fontWeight: "700", marginTop: "10px" }}>Smock stripe</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>From the fugu / batakari weave</div></div>
<div><div data-ar="1" style={{ aspectRatio: "1", borderRadius: "18px", background: "repeating-radial-gradient(circle at 50% 50%, #2E6F6A 0 10px, #E8A93A 10px 18px, #16132E 18px 22px)" }}></div><div style={{ fontWeight: "700", marginTop: "10px" }}>Bolga weave</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>From coiled Bolgatanga baskets</div></div>
<div><div data-ar="1" style={{ aspectRatio: "1", borderRadius: "18px", background: "linear-gradient(135deg, #16132E 25%, transparent 25%) -14px 0/28px 28px, linear-gradient(225deg, #16132E 25%, transparent 25%) -14px 0/28px 28px, linear-gradient(315deg, #16132E 25%, transparent 25%) 0 0/28px 28px, linear-gradient(45deg, #16132E 25%, #C84F28 25%) 0 0/28px 28px" }}></div><div style={{ fontWeight: "700", marginTop: "10px" }}>Sirigu zigzag</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>From Sirigu wall painting</div></div>
<div><div data-ar="1" style={{ aspectRatio: "1", borderRadius: "18px", background: "radial-gradient(circle at 50% 108%, #F4E9D8 0 34%, transparent 34.5%), repeating-linear-gradient(90deg, #8A4B2A 0 22px, #C98A4B 22px 27px)" }}></div><div style={{ fontWeight: "700", marginTop: "10px" }}>Mud buttress</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>From Sudano-Sahelian mosques</div></div>
<div><div data-ar="1" style={{ aspectRatio: "1", borderRadius: "18px", background: "radial-gradient(circle at 70% 32%, #E8A93A 0 18%, transparent 18.5%), repeating-linear-gradient(0deg, #4E7A52 0 14px, #16132E 14px 28px)" }}></div><div style={{ fontWeight: "700", marginTop: "10px" }}>Savanna sun</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>Dry-season sun over the fields</div></div>
<div><div data-ar="1" style={{ aspectRatio: "1", borderRadius: "18px", background: "radial-gradient(#F4E9D8 2.5px, transparent 3px) 0 0/16px 16px, #3A3470" }}></div><div style={{ fontWeight: "700", marginTop: "10px" }}>Shea dots</div><div style={{ fontSize: "13px", color: "#A59FC4" }}>Quiet texture for worship and calm</div></div>
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "34px", margin: "0 0 22px" }}>Components</h2>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
<div style={{ flex: "1 1 420px", padding: "28px", borderRadius: "22px", background: "#1C1939", display: "flex", flexDirection: "column", gap: "18px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em" }}>BUTTONS</div>
<div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
<button style={{ display: "flex", alignItems: "center", gap: "8px", height: "50px", padding: "0 24px", borderRadius: "25px", border: "0", background: "#C84F28", color: "#FFFFFF", font: "inherit", fontWeight: "700" }}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 L20 12 L7 19.5 Z" fill="#FFFFFF"></path></svg>Play</button>
<button style={{ height: "50px", padding: "0 24px", borderRadius: "25px", border: "0", background: "#E8A93A", color: "#16132E", font: "inherit", fontWeight: "700" }}>Go Premium</button>
<button style={{ height: "50px", padding: "0 22px", borderRadius: "25px", border: "1px solid rgba(244,233,216,0.3)", background: "transparent", color: "#F4E9D8", font: "inherit", fontWeight: "600" }}>Secondary</button>
<button style={{ height: "50px", padding: "0 22px", borderRadius: "25px", border: "0", background: "#F4E9D8", color: "#16132E", font: "inherit", fontWeight: "700" }}>Sign in</button>
</div>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em" }}>BADGES</div>
<div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
<span style={{ fontSize: "11px", fontWeight: "700", padding: "4px 9px", borderRadius: "999px", background: "rgba(232,169,58,0.14)", color: "#E8A93A" }}>PREVIEW 0:30</span>
<span style={{ fontSize: "11px", fontWeight: "700", padding: "4px 9px", borderRadius: "999px", background: "rgba(94,140,97,0.2)", color: "#9DCC9F" }}>FULL</span>
<span style={{ fontSize: "11px", fontWeight: "700", padding: "4px 9px", borderRadius: "999px", background: "#E8A93A", color: "#16132E" }}>PREMIUM</span>
<span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: "rgba(232,169,58,0.15)", color: "#E8A93A" }}>In review</span>
<span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px", background: "rgba(200,79,40,0.18)", color: "#FFB59C" }}>Changes requested</span>
<span style={{ fontSize: "12px", fontWeight: "600", color: "#CFC9E6", border: "1px solid rgba(244,233,216,0.2)", padding: "3px 10px", borderRadius: "999px" }}>Fictional demo artist</span>
</div>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em" }}>PREVIEW PLAYER BAR</div>
<div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
<span style={{ fontSize: "12px", color: "#A59FC4" }}>0:18</span>
<div style={{ position: "relative", flex: "1", height: "6px", borderRadius: "3px", background: "repeating-linear-gradient(90deg, rgba(232,169,58,0.25) 0 4px, transparent 4px 8px)" }}><div style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: "12.4%", borderRadius: "3px", background: "rgba(244,233,216,0.22)" }}></div><div style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: "7.4%", borderRadius: "3px", background: "#C84F28" }}></div><div style={{ position: "absolute", top: "-5px", left: "12.4%", width: "3px", height: "16px", borderRadius: "2px", background: "#E8A93A" }}></div></div>
<span style={{ fontSize: "12px", color: "#A59FC4" }}>4:02</span>
</div>
<div style={{ fontSize: "13px", color: "#CFC9E6", lineHeight: "1.5" }}>The free zone is solid; the rest of the song is hatched gold, with a gold marker at 0:30. Listeners always see what Premium adds.</div>
</div>
<div style={{ flex: "1 1 520px", padding: "28px", borderRadius: "22px", background: "#1C1939", display: "flex", flexDirection: "column", gap: "18px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em" }}>ARTIST PORTRAITS (ILLUSTRATED PLACEHOLDERS)</div>
<div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
<Portrait artist={V.p1} size="96" />
<Portrait artist={V.p2} size="96" />
<Portrait artist={V.p3} size="96" />
<Portrait artist={V.p4} size="96" />
</div>
<div style={{ fontSize: "13px", color: "#CFC9E6", lineHeight: "1.5" }}>Smock-wearing silhouettes stand in for photos in this prototype. Real artists will upload photography; the frame, sun disc and pattern backdrop stay as the brand treatment.</div>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em" }}>TRACK ROW</div>
<TrackRow  />
</div>
</div>
</section>

<section>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "34px", margin: "0 0 22px" }}>Loading, empty and error states</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
<div style={{ padding: "24px", borderRadius: "22px", background: "#1C1939", display: "flex", flexDirection: "column", gap: "12px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em" }}>LOADING</div>
<div className="br-sk" style={{ height: "110px", borderRadius: "16px" }}></div>
<div className="br-sk" style={{ height: "16px", width: "60%", borderRadius: "6px" }}></div>
<div className="br-sk" style={{ height: "46px", borderRadius: "10px" }}></div>
<div style={{ fontSize: "13px", color: "#CFC9E6" }}>Skeletons match the real layout so nothing jumps. Shimmer stops when Reduce Motion is on.</div>
</div>
<div style={{ padding: "24px", borderRadius: "22px", background: "#1C1939", textAlign: "center" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em", textAlign: "left" }}>EMPTY</div>
<div style={{ width: "90px", height: "90px", margin: "18px auto 12px", borderRadius: "45px", background: "repeating-radial-gradient(circle at 50% 50%, #2C2753 0 9px, #16132E 9px 16px, #E8A93A 16px 18px)" }}></div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", fontWeight: "700" }}>No favourites yet</div>
<div style={{ fontSize: "14px", color: "#CFC9E6", marginTop: "6px" }}>Tap the heart on any song and it will be saved here.</div>
</div>
<div style={{ padding: "24px", borderRadius: "22px", background: "#1C1939", textAlign: "center" }}>
<div style={{ fontSize: "13px", fontWeight: "700", color: "#A59FC4", letterSpacing: "0.08em", textAlign: "left" }}>ERROR</div>
<div style={{ width: "90px", height: "90px", margin: "18px auto 12px", borderRadius: "45px", background: "repeating-linear-gradient(90deg, #2C2753 0 9px, #16132E 9px 12px, #2C2753 12px 18px, #C84F28 18px 20px)" }}></div>
<div style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "20px", fontWeight: "700" }}>You're offline</div>
<div style={{ fontSize: "14px", color: "#CFC9E6", marginTop: "6px" }}>Plain words, what happened, and one clear way to recover.</div>
</div>
</div>
</section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
<div style={{ flex: "1 1 400px", padding: "28px", borderRadius: "22px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 12px" }}>Voice</h2>
<ul style={{ margin: "0", paddingLeft: "20px", color: "#CFC9E6", lineHeight: "1.9", fontSize: "15px" }}>
<li>Warm and direct, like a friend from Tamale who knows the music.</li>
<li>Name the place, the language and the instrument. “Gyil from Lawra”, not “world music”.</li>
<li>Be honest about money: “proposed price”, “to be agreed”, never small print.</li>
</ul>
</div>
<div style={{ flex: "1 1 400px", padding: "28px", borderRadius: "22px", background: "#1C1939" }}>
<h2 style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: "24px", margin: "0 0 12px" }}>Rules</h2>
<ul style={{ margin: "0", paddingLeft: "20px", color: "#CFC9E6", lineHeight: "1.9", fontSize: "15px" }}>
<li>Gold is only for Premium. Laterite is only for actions.</li>
<li>Status colours always carry a word, never colour alone.</li>
<li>Patterns sit behind text only with a solid label plate.</li>
<li>Touch targets are at least 44 px; text meets 4.5:1 contrast.</li>
</ul>
</div>
</section>
</div>
      </>
    );
  }

  renderVals() {
    return {
      p1: { id: 'b1', name: 'Zuwera Mahama', c: ['#C84F28', '#16132E', '#E8A93A'], skin: '#6B3E26', hat: 'wrap', bg: '#2C2753' },
      p2: { id: 'b2', name: 'Bayor Dery', c: ['#8A4B2A', '#16132E', '#F4E9D8'], skin: '#4E2C1C', hat: 'cap', bg: '#3A2A22' },
      p3: { id: 'b3', name: 'Akolgo Ayine', c: ['#2E6F6A', '#16132E', '#E8A93A'], skin: '#5A3420', hat: 'cap', bg: '#1E3B3A' },
      p4: { id: 'b4', name: 'Nadaa Yakubu', c: ['#1F1B3A', '#C84F28', '#E8A93A'], skin: '#5A3420', hat: 'none', bg: '#3B1F24' }
    };
  }
}

export default BrandGuide;
