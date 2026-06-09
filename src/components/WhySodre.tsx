import { motion } from 'framer-motion';
import { Flame, Leaf, Truck, Users } from 'lucide-react';

const cards = [
  {
    icon: Flame,
    title: 'Forno a Lenha',
    desc: 'Pizzas assadas no ponto exato, com aquele sabor defumado inconfundível.',
  },
  {
    icon: Leaf,
    title: 'Ingredientes Frescos',
    desc: 'Selecionamos os melhores ingredientes todos os dias para sua pizza.',
  },
  {
    icon: Truck,
    title: 'Entrega Rápida',
    desc: 'Sua pizza quentinha na porta em até 40 minutos. Garantido.',
  },
  {
    icon: Users,
    title: '+500 Clientes',
    desc: 'Mais de 500 clientes satisfeitos que não trocam a Sodré por nada.',
  },
];

export default function WhySodre() {
  return (
    <section id="sobre" className="relative py-24 noise-bg">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-sodre-red mb-3 block">
            Por que escolher a Sodré?
          </span>
          <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide">
            Feito com <span className="text-sodre-yellow">paixão</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:bg-white/[0.06] hover:border-sodre-red/30 transition-all duration-500 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-sodre-red/10 flex items-center justify-center mb-4 group-hover:bg-sodre-red/20 transition-colors duration-500">
                <card.icon size={24} className="text-sodre-red" />
              </div>
              <h3 className="font-bebas text-2xl text-white tracking-wide mb-2">
                {card.title}
              </h3>
              <p className="font-inter text-sm text-white/50 leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
