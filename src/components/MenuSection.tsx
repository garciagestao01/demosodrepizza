import { motion } from 'framer-motion';

const pizzas = [
  { nome: 'Margherita', preco: 35, emoji: '🍕', desc: 'Molho de tomate, mussarela, manjericão fresco e azeite.' },
  { nome: 'Calabresa', preco: 40, emoji: '🌶️', desc: 'Calabresa fatiada, cebola, azeitonas e mussarela.' },
  { nome: 'Frango c/ Catupiry', preco: 48, emoji: '🍗', desc: 'Frango desfiado, Catupiry cremoso e milho verde.' },
  { nome: 'Chocolate c/ Morango', preco: 55, emoji: '🍫', desc: 'Chocolate ao leite, morangos frescos e granulado.' },
  { nome: 'Romeu e Julieta', preco: 45, emoji: '🧀', desc: 'Goiabada derretida com queijo minas — explosão de sabor.' },
  { nome: 'Banana c/ Canela', preco: 38, emoji: '🍌', desc: 'Banana caramelizada, canela e leite condensado.' },
];

export default function MenuSection() {
  return (
    <section id="cardapio" className="relative py-24">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sodre-red/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sodre-red/30 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-sodre-red mb-3 block">
            Nosso Cardápio
          </span>
          <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide">
            Sabores <span className="text-sodre-yellow">irresistíveis</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pizzas.map((pizza, i) => (
            <motion.div
              key={pizza.nome}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:bg-white/[0.06] hover:border-sodre-yellow/30 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-sodre-red/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="text-4xl mb-4">{pizza.emoji}</div>
                <h3 className="font-bebas text-2xl text-white tracking-wide mb-1">
                  {pizza.nome}
                </h3>
                <p className="font-inter text-xs text-white/40 leading-relaxed mb-4">
                  {pizza.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bebas text-3xl text-sodre-yellow">
                    R${pizza.preco}
                  </span>
                  <a
                    href={`https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20pedir%20uma%20pizza%20${encodeURIComponent(pizza.nome)}!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-inter font-semibold text-sodre-red hover:text-sodre-yellow transition-colors duration-300 cursor-pointer"
                  >
                    Pedir →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
