/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GlowBackground } from './components/GlowBackground';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Strategies } from './components/Strategies';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/30 selection:text-white">
      <GlowBackground />
      <Navigation />
      
      <main>
        <Hero />
        <Stats />
        <Strategies />
        <Contact />
      </main>

      <footer className="py-8 text-center text-sm text-slate-500 border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} TradePorto. Indikator masa lalu bukan jaminan performa masa depan.</p>
      </footer>
    </div>
  );
}

