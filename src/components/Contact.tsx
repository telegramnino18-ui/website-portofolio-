import { motion } from 'motion/react';
import { Send, Twitter, Youtube, Github } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative gradient element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-10 md:p-16 rounded-[40px] border border-white/10"
        >
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-secondary to-primary p-[1px] mx-auto mb-8">
            <div className="w-full h-full bg-dark-bg rounded-[23px] flex items-center justify-center">
              <Send className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Mari Berkoneksi.</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed text-lg">
            Terbuka untuk diskusi mengenai setup trading, kolaborasi, atau manajemen pendanaan prop firm.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="https://signal-ninz-ioo.vercel.app/" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-colors">
              Project Vercel
            </a>
            <a href="https://wa.me/6282326933843" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel hover:bg-white/10 transition-colors font-medium border border-white/20">
              WhatsApp Chat
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex justify-center gap-6">
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/5 rounded-2xl text-slate-400 hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/10 hover:shadow-[0_0_20px_rgba(29,161,242,0.4)] hover:border-[#1DA1F2]/50 border border-transparent transition-all duration-300"
            >
              <Twitter className="w-6 h-6" />
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/5 rounded-2xl text-slate-400 hover:text-[#FF0000] hover:bg-[#FF0000]/10 hover:shadow-[0_0_20px_rgba(255,0,0,0.4)] hover:border-[#FF0000]/50 border border-transparent transition-all duration-300"
            >
              <Youtube className="w-6 h-6" />
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/5 rounded-2xl text-slate-400 hover:text-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:border-white/50 border border-transparent transition-all duration-300"
            >
              <Github className="w-6 h-6" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
