import React, { useEffect, useState } from 'react';
import ListenerApp from './apps/ListenerApp.jsx';
import ArtistStudio from './apps/ArtistStudio.jsx';
import AdminConsole from './apps/AdminConsole.jsx';
import BrandGuide from './apps/BrandGuide.jsx';
import PhonePreview from './apps/PhonePreview.jsx';

// Simple hash router so the site works on any static host (Vercel, Netlify, a USB stick).
//   #/            Listener app (Free plan)      #/?plan=guest | free | premium
//   #/studio      Artist Studio
//   #/admin       Admin Console
//   #/brand       Brand & design guide
//   #/phone       Listener app inside a 390 × 844 phone frame
function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?');
  const params = new URLSearchParams(query);
  return { path: path.replace(/\/+$/, '') || '/', params };
}

const TITLES = {
  '/': 'Northern Music · Prototype',
  '/studio': 'Artist Studio · Northern Music prototype',
  '/admin': 'Admin Console · Northern Music prototype',
  '/brand': 'Brand guide · Northern Music prototype',
  '/phone': 'Phone preview · Northern Music prototype',
};

export default function App() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => { document.title = TITLES[route.path] || TITLES['/']; }, [route.path]);

  const plan = route.params.get('plan');
  const startPlan = ['guest', 'free', 'premium'].includes(plan) ? plan : 'free';

  switch (route.path) {
    case '/studio': return <ArtistStudio />;
    case '/admin': return <AdminConsole />;
    case '/brand': return <BrandGuide />;
    case '/phone': return <PhonePreview plan={startPlan} />;
    default: return <ListenerApp key={startPlan} startPlan={startPlan} />;
  }
}
