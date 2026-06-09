import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sodre-red/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sodre-green/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sodre-yellow/5 rounded-full blur-[150px]" />
      </div>

      {/* Radial lines decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, transparent 0%, #0f0f0f 70%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-2 h-2 bg-sodre-green rounded-full animate-pulse" />
          <span className="text-xs font-inter text-white/60 tracking-wide uppercase">
            Aberto agora
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-bebas text-7xl sm:text-8xl md:text-9xl tracking-wider leading-none mb-6"
        >
          <span className="text-white">SODRÉ</span>
          <br />
          <span className="bg-gradient-to-r from-sodre-red via-sodre-red to-red-400 bg-clip-text text-transparent">
            PIZZARIA
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-inter text-lg sm:text-xl text-white/50 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Massa artesanal, forno a lenha e ingredientes selecionados.
          <br />
          A pizza que você merece, na sua porta.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20pedir%20uma%20pizza!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-inter font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 pulse-whatsapp cursor-pointer"
          >
            <MessageCircle size={22} />
            Peça pelo WhatsApp
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-sodre-red rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
