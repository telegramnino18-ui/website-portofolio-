import { motion } from 'motion/react';
import { ArrowRight, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

export function Hero() {
  return (
    <section id="overview" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel w-fit border-secondary/30">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-xs font-medium text-secondary uppercase tracking-wider">Trading Portfolio</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight">
              Disiplin. <br />
              Manajemen Risiko. <br />
              <span className="text-gradient">Profit Konsisten.</span>
            </h1>
            
            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              Selamat datang di jurnal dan portofolio trading saya. Fokus pada strategi Price Action & Smart Money Concepts (SMC) dengan pendekatan manajemen risiko yang ketat.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a href="#performance" className="px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-slate-200 transition-colors flex items-center gap-2">
                Lihat Performa <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="px-8 py-4 rounded-full glass-panel hover:bg-white/10 transition-colors font-medium">
                Hubungi Saya
              </a>
            </div>
          </motion.div>

          {/* Right Visual / Dashboard preview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            {/* Main glass card */}
            <div className="glass-panel p-6 rounded-3xl relative z-10 shadow-2xl shadow-primary/20">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Total Profit (YTD)</p>
                  <h3 className="text-3xl font-mono font-bold text-white">+42.8%</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-[#140C2F] rounded-2xl p-4 flex items-center gap-4 border border-white/5 shadow-inner">
                  <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white text-sm">Win Rate</h4>
                    <p className="text-slate-400 text-xs">Rata-rata bulanan</p>
                  </div>
                  <div className="ml-auto flex items-end flex-col">
                    <span className="font-mono text-lg font-bold text-white">65%</span>
                    <span className="text-[10px] text-emerald-400">+2.4%</span>
                  </div>
                </div>

                <div className="bg-[#140C2F] rounded-2xl p-4 flex items-center gap-4 border border-white/5 shadow-inner">
                  <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white text-sm">Profit Factor</h4>
                    <p className="text-slate-400 text-xs">Konsistensi</p>
                  </div>
                  <div className="ml-auto flex items-end flex-col">
                    <span className="font-mono text-lg font-bold text-white">2.1</span>
                    <span className="text-[10px] text-emerald-400">Stabil</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative background circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full aspect-square rounded-full bg-gradient-to-tr from-primary/30 to-secondary/30 blur-[60px] -z-10 animate-pulse" style={{ animationDuration: '4s' }} />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
