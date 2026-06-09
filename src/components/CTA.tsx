import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sodre-red/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[300px] h-[300px] bg-sodre-green/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-sodre-yellow mb-4 block">
            Não perca tempo
          </span>
          <h2 className="font-bebas text-6xl sm:text-7xl md:text-8xl text-white tracking-wide mb-6 leading-none">
            Bora uma
            <br />
            <span className="bg-gradient-to-r from-sodre-red to-red-400 bg-clip-text text-transparent">
              Pizza?
            </span>
          </h2>
          <p className="font-inter text-white/50 max-w-md mx-auto mb-10">
            Faça seu pedido agora pelo WhatsApp e receba em casa.
            Rápido, fácil e delicioso.
          </p>
          <a
            href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20pedir%20uma%20pizza!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-inter font-semibold text-lg px-10 py-4 rounded-full transition-all duration-300 pulse-whatsapp cursor-pointer"
          >
            <MessageCircle size={22} />
            Fazer Pedido
          </a>
        </motion.div>
      </div>
    </section>
  );
}
