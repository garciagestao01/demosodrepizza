import { motion } from 'framer-motion';

const stats = [
  { value: '20+', label: 'Anos de tradição' },
  { value: '50+', label: 'Sabores únicos' },
  { value: '15k+', label: 'Clientes felizes' },
];

function PizzaSVG() {
  return (
    <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[320px] mx-auto">
      {/* Pizza base */}
      <circle cx="150" cy="150" r="130" fill="#C8102E" opacity="0.15" />
      <circle cx="150" cy="150" r="120" stroke="#C8102E" strokeWidth="2" opacity="0.3" />
      {/* Slices */}
      <line x1="150" y1="150" x2="150" y2="30" stroke="#C8102E" strokeWidth="1" opacity="0.2" />
      <line x1="150" y1="150" x2="255" y2="95" stroke="#C8102E" strokeWidth="1" opacity="0.2" />
      <line x1="150" y1="150" x2="255" y2="205" stroke="#C8102E" strokeWidth="1" opacity="0.2" />
      <line x1="150" y1="150" x2="150" y2="270" stroke="#C8102E" strokeWidth="1" opacity="0.2" />
      <line x1="150" y1="150" x2="45" y2="205" stroke="#C8102E" strokeWidth="1" opacity="0.2" />
      <line x1="150" y1="150" x2="45" y2="95" stroke="#C8102E" strokeWidth="1" opacity="0.2" />
      {/* Toppings - pepperoni */}
      <circle cx="120" cy="80" r="12" fill="#C8102E" opacity="0.6" />
      <circle cx="190" cy="100" r="10" fill="#C8102E" opacity="0.5" />
      <circle cx="170" cy="160" r="14" fill="#C8102E" opacity="0.6" />
      <circle cx="110" cy="170" r="11" fill="#C8102E" opacity="0.5" />
      <circle cx="150" cy="220" r="10" fill="#C8102E" opacity="0.4" />
      <circle cx="210" cy="170" r="9" fill="#C8102E" opacity="0.5" />
      <circle cx="90" cy="130" r="8" fill="#C8102E" opacity="0.4" />
      {/* Basil leaves */}
      <ellipse cx="140" cy="120" rx="8" ry="5" fill="#009739" opacity="0.5" transform="rotate(-30 140 120)" />
      <ellipse cx="200" cy="140" rx="7" ry="4" fill="#009739" opacity="0.4" transform="rotate(20 200 140)" />
      <ellipse cx="130" cy="200" rx="8" ry="5" fill="#009739" opacity="0.5" transform="rotate(45 130 200)" />
      {/* Center glow */}
      <circle cx="150" cy="150" r="30" fill="#FFDD00" opacity="0.08" />
      <circle cx="150" cy="150" r="15" fill="#FFDD00" opacity="0.1" />
    </svg>
  );
}

export default function History() {
  return (
    <section className="relative py-24 noise-bg">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-inter text-xs uppercase tracking-[0.3em] text-sodre-red mb-3 block">
              Nossa História
            </span>
            <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide mb-6 leading-tight">
              Tradição que
              <br />
              <span className="text-sodre-yellow">cruza gerações</span>
            </h2>
            <p className="font-inter text-white/50 leading-relaxed mb-4">
              Desde 2004, a Sodré Pizzaria nasceu de um sonho: levar a verdadeira
              experiência da pizza artesanal para cada mesa. Tudo começou com um
              forno a lenha no quintal e uma receita de família passada por gerações.
            </p>
            <p className="font-inter text-white/50 leading-relaxed mb-8">
              Hoje, com mais de 20 anos de história, mantemos o mesmo amor e
              dedicação de sempre. Cada pizza que sai do nosso forno carrega o
              sabor da tradição e a qualidade que só o tempo ensina.
            </p>

            {/* Stats */}
            <div className="flex gap-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <div className="font-bebas text-4xl text-sodre-red tracking-wide">
                    {stat.value}
                  </div>
                  <div className="font-inter text-xs text-white/40 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Pizza SVG */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-sodre-red/10 rounded-full blur-[80px]" />
              <PizzaSVG />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
