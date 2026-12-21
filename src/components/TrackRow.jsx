import React from 'react';
import '../styles/trackrow.css';

class TrackRow extends React.Component {
  render() {
    const V = this.renderVals();
    return (
      <>
<div className="nm-tr" style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#F4E9D8", background: "#1C1939", borderRadius: "12px" }}>
<div className="nm-row" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "8px 12px", borderRadius: "12px", background: V.t.rowBg }}>
<span className="nm-tr-n" style={{ width: "22px", textAlign: "right", color: "#A59FC4", fontSize: "13px", fontVariantNumeric: "tabular-nums", flexShrink: "0" }}>{V.t.n}</span>
<button className="nm-tr-cover" onClick={V.t.play} aria-label={V.t.playLabel} style={{ position: "relative", width: "46px", height: "46px", borderRadius: "8px", border: "0", padding: "0", cursor: "pointer", background: V.t.cover, flexShrink: "0" }}>
<span style={{ position: "absolute", top: "0", right: "0", bottom: "0", left: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(22,19,46,0.42)", borderRadius: "8px" }}>
{V.t.showPause && (<>
<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="#F4E9D8"></rect><rect x="14" y="5" width="4" height="14" rx="1" fill="#F4E9D8"></rect></svg>
</>)}
{V.t.showPlay && (<>
<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 L19 12 L8 19 Z" fill="#F4E9D8"></path></svg>
</>)}
</span>
</button>
<div style={{ flex: "1", minWidth: "0" }}>
<button onClick={V.t.open} style={{ display: "block", maxWidth: "100%", background: "none", border: "0", padding: "0", cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", color: V.t.titleColor, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{V.t.title}</button>
<div style={{ fontSize: "13px", color: "#A59FC4", marginTop: "3px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
<button onClick={V.t.openArtist} style={{ background: "none", border: "0", padding: "0", cursor: "pointer", font: "inherit", color: "#CFC9E6" }}>{V.t.artistName}</button>
<span> · {V.t.lang}</span>
</div>
<span className="nm-tr-sbadge" style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.04em", padding: "2px 7px", borderRadius: "999px", whiteSpace: "nowrap", background: V.t.accessBg, color: V.t.accessFg, marginTop: "5px" }}>{V.t.access}</span>
</div>
<span className="nm-tr-hide" style={{ width: "150px", fontSize: "13px", color: "#A59FC4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{V.t.genreName}</span>
<span className="nm-tr-hide" style={{ width: "72px", fontSize: "13px", color: "#A59FC4", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{V.t.plays}</span>
<span className="nm-tr-badge" style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.04em", padding: "4px 8px", borderRadius: "999px", whiteSpace: "nowrap", background: V.t.accessBg, color: V.t.accessFg }}>{V.t.access}</span>
<button className="nm-tr-like" onClick={V.t.like} aria-label={V.t.likeLabel} aria-pressed={V.t.liked} style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "0", borderRadius: "22px", cursor: "pointer", flexShrink: "0" }}>
<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3C14.3 6.1 15.6 5 17.6 5 21 5 22.7 8.4 21.2 11.4 19 15.6 12 20 12 20z" fill={V.t.heartFill} stroke={V.t.heartStroke} strokeWidth="1.8" strokeLinejoin="round"></path></svg>
</button>
<span className="nm-tr-dur" style={{ width: "40px", textAlign: "right", fontSize: "13px", color: "#A59FC4", fontVariantNumeric: "tabular-nums", flexShrink: "0" }}>{V.t.dur}</span>
</div>
</div>
      </>
    );
  }

  renderVals() {
    const noop = () => {};
    const d = { n: 1, title: 'Tamale Nights', artistName: 'Zuwera Mahama', lang: 'Dagbani', genreName: 'Simpa', plays: '182K', dur: '3:41',
      cover: 'repeating-linear-gradient(90deg, #C84F28 0 10px, #16132E 10px 13px, #C84F28 13px 20px, #E8A93A 20px 22px)',
      rowBg: 'transparent', titleColor: '#F4E9D8', showPause: false, showPlay: true, playLabel: 'Play Tamale Nights',
      access: 'PREVIEW 0:30', accessBg: 'rgba(232,169,58,0.14)', accessFg: '#E8A93A', liked: false, likeLabel: 'Save to favourites',
      heartFill: 'none', heartStroke: '#A59FC4', play: noop, open: noop, openArtist: noop, like: noop };
    return { t: Object.assign({}, d, this.props.t || {}) };
  }
}

export default TrackRow;
