import { motion } from 'motion/react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { name: 'Jan', profit: 100 },
  { name: 'Feb', profit: 108 },
  { name: 'Mar', profit: 115 },
  { name: 'Apr', profit: 112 },
  { name: 'May', profit: 124 },
  { name: 'Jun', profit: 130 },
  { name: 'Jul', profit: 128 },
  { name: 'Aug', profit: 138 },
  { name: 'Sep', profit: 142 },
];

export function Stats() {
  return (
    <section id="performance" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Grafik <span className="text-gradient">Pertumbuhan</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Equity curve yang merepresentasikan pertumbuhan akun secara perlahan namun pasti. Fokus utama adalah drawdown yang kecil.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass-panel p-6 rounded-3xl"
          >
            <h3 className="text-lg font-medium mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span> Equity Curve
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#9333ea" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#ffffff33" tick={{ fill: '#8f9ba8', fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff33" tick={{ fill: '#8f9ba8', fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} domain={['dataMin - 2', 'dataMax + 5']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#140C2F', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}
                    itemStyle={{ color: '#a855f7', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="profit" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-panel p-6 rounded-3xl flex-1 flex flex-col justify-center">
              <p className="text-slate-400 text-sm mb-2">Max Drawdown</p>
              <h4 className="text-4xl font-mono items-end font-bold text-white flex gap-2">
                4.2<span className="text-xl text-slate-500 mb-1">%</span>
              </h4>
              <div className="w-full bg-white/5 h-1 mt-4 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-[15%] h-full rounded-full"></div>
              </div>
            </div>
            
            <div className="glass-panel p-6 rounded-3xl flex-1 flex flex-col justify-center">
              <p className="text-slate-400 text-sm mb-2">Risk/Reward (Rata-rata)</p>
              <h4 className="text-4xl font-mono items-end font-bold text-white flex gap-2">
                1 : 2.5
              </h4>
              <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                Setiap risiko $1, target keuntungan minimal $2.5 untuk menjaga konsistensi jangka panjang.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
