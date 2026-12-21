import React from 'react';

// Shows the listener app at phone size (390 × 844) for presenting the mobile layout on a laptop.
export default function PhonePreview({ plan }) {
  return (
    <div className="pp-wrap" style={{ minHeight: '100vh', background: '#0E0C20', color: '#F4E9D8', fontFamily: 'Inter, system-ui, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', padding: '28px 16px 40px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
        <strong style={{ fontFamily: "'Bricolage Grotesque', Inter, sans-serif", fontSize: '18px' }}>Phone preview</strong>
        <span style={{ color: '#A59FC4' }}>390 × 844 · demonstration content only</span>
        <a href="#/" style={{ color: '#F4E9D8', padding: '6px 10px', border: '1px solid rgba(244,233,216,0.2)', borderRadius: '6px', textDecoration: 'none', fontWeight: 600 }}>Back to full site</a>
      </div>
      <div className="pp-frame" style={{ padding: '12px', borderRadius: '48px', background: '#221E42', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}>
        <iframe
          title="Northern Music listener app at phone size"
          src={`${window.location.pathname}#/?plan=${plan}`}
          style={{ display: 'block', width: '390px', maxWidth: '100%', height: '844px', border: 0, borderRadius: '36px', background: '#16132E' }}
        />
      </div>
    </div>
  );
}
