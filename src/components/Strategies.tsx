import { motion } from 'motion/react';
import { Target, Layers, Compass, Crosshair } from 'lucide-react';

const strategies = [
  {
    title: 'Smart Money Concepts',
    description: 'Analisis berdasarkan likuiditas, order block, dan struktur pasar yang dibentuk oleh institusi besar.',
    icon: Layers,
    color: 'from-purple-500 to-indigo-500'
  },
  {
    title: 'Price Action',
    description: 'Membaca pergerakan harga murni tanpa indikator yang lagging. Fokus pada candlestick dan zona penawaran/permintaan.',
    icon: Target,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    title: 'Swing Trading',
    description: 'Menahan posisi selama beberapa hari hingga beberapa minggu untuk menangkap pergerakan harga yang lebih besar.',
    icon: Compass,
    color: 'from-pink-500 to-rose-500'
  },
  {
    title: 'Sniper Entry',
    description: 'Menunggu konfirmasi di Timeframe kecil setelah harga mencapai Area of Interest (AoI) pada Timeframe besar.',
    icon: Crosshair,
    color: 'from-emerald-400 to-teal-500'
  }
];

export function Strategies() {
  return (
    <section id="strategies" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3 sticky top-32"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Pendekatan <br/><span className="text-gradient">Strategi</span></h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Trading bukanlah tentang memprediksi masa depan, melainkan bagaimana bereaksi terhadap apa yang dilakukan pasar saat ini. Keunggulan mekanis adalah kunci.
            </p>
          </motion.div>

          <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
            {strategies.map((str, index) => (
              <motion.div 
                key={str.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel p-8 rounded-3xl hover:bg-white/[0.05] transition-colors group relative overflow-hidden"
              >
                {/* Hover gradient glow */}
                <div className={`absolute -inset-0 bg-gradient-to-tr ${str.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                  <str.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-display tracking-wide">{str.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {str.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
