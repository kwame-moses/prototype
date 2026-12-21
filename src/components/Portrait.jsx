import React from 'react';

class Portrait extends React.Component {
  render() {
    const V = this.renderVals();
    return (
      <>
<div style={{ width: `${V.size}px`, height: `${V.size}px`, borderRadius: V.radius, overflow: "hidden", flexShrink: "0", background: V.bg }}>
<svg viewBox="0 0 100 100" width="100%" height="100%" role="img" aria-label={V.label} style={{ display: "block" }}>
<defs>
<pattern id={V.pid} width="10" height="100" patternUnits="userSpaceOnUse">
<rect width="10" height="100" fill={V.c1}></rect>
<rect x="5" width="2.2" height="100" fill={V.c4}></rect>
<rect x="8.2" width="0.9" height="100" fill={V.c3}></rect>
</pattern>
</defs>
<rect width="100" height="100" fill={V.bg}></rect>
<circle cx="74" cy="27" r="17" fill={V.c3} opacity="0.85"></circle>
<path d="M0 82 L18 70 L34 80 L52 66 L70 78 L86 68 L100 76 L100 100 L0 100 Z" fill={V.c2} opacity="0.55"></path>
<rect x="44" y="52" width="12" height="15" fill={V.skin}></rect>
<path d="M6 100 C 10 75, 29 65, 50 65 C 71 65, 90 75, 94 100 Z" fill={`url(#${V.pid})`}></path>
<path d="M40 65 L50 81 L60 65" fill="none" stroke={V.c3} strokeWidth="2.4"></path>
<path d="M45 84 L55 84 M46 88 L54 88" stroke={V.c3} strokeWidth="1.6"></path>
<ellipse cx="50" cy="42" rx="13.5" ry="16.5" fill={V.skin}></ellipse>
{V.hatCap && (<>
<path d="M35.5 37 C 35 22, 65 22, 64.5 37 C 58 33, 42 33, 35.5 37 Z" fill={V.c1}></path>
<path d="M38 31 L62 31 M37 34.5 L63 34.5" stroke={V.c4} strokeWidth="1.3"></path>
</>)}
{V.hatWrap && (<>
<path d="M34 41 C 28 16, 72 16, 66 41 C 62 30, 38 30, 34 41 Z" fill={V.c3}></path>
<path d="M40 24 C 46 20, 56 20, 62 25" stroke={V.c1} strokeWidth="2" fill="none"></path>
<circle cx="66" cy="26" r="5" fill={V.c3}></circle>
</>)}
</svg>
</div>
      </>
    );
  }

  renderVals() {
    const a = this.props.artist || { id: 'sample', name: 'Demo artist', c: ['#C84F28', '#16132E', '#E8A93A'], skin: '#6B3E26', hat: 'cap', bg: '#2C2753' };
    const c = a.c || ['#C84F28', '#16132E', '#E8A93A'];
    return {
      size: this.props.size ?? 160,
      radius: this.props.radius ?? '50%',
      bg: a.bg || '#2C2753',
      c1: c[0], c2: c[1], c3: c[2], c4: '#F4E9D8',
      skin: a.skin || '#6B3E26',
      hatCap: a.hat === 'cap',
      hatWrap: a.hat === 'wrap',
      pid: 'sm-' + a.id + '-' + (this.props.size ?? 160),
      label: 'Illustrated portrait of ' + a.name + ' (demo artist)'
    };
  }
}

export default Portrait;
