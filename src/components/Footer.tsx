import { MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="relative border-t border-white/[0.06] pt-16 pb-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo */}
          <div>
            <h3 className="font-bebas text-4xl text-white tracking-wider mb-3">SODRÉ</h3>
            <p className="font-inter text-sm text-white/40 leading-relaxed">
              Pizzaria artesanal com forno a lenha.
              Tradição e sabor desde 2004.
            </p>
          </div>

          {/* Navigation */}
          <div className="text-center">
            <h4 className="font-inter text-xs uppercase tracking-[0.2em] text-white/30 mb-4">
              Navegação
            </h4>
            <ul className="space-y-2">
              {['Início', 'Sobre', 'Cardápio', 'Contato'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-inter text-sm text-white/50 hover:text-sodre-yellow transition-colors duration-300 cursor-pointer"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:text-right">
            <h4 className="font-inter text-xs uppercase tracking-[0.2em] text-white/30 mb-4">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 md:justify-end font-inter text-sm text-white/50">
                <MapPin size={14} className="text-sodre-red" />
                Rua da Pizza, 123 — Centro
              </li>
              <li className="flex items-center gap-2 md:justify-end font-inter text-sm text-white/50">
                <Phone size={14} className="text-sodre-green" />
                (11) 99999-9999
              </li>
              <li className="flex items-center gap-2 md:justify-end font-inter text-sm text-white/50">
                <Clock size={14} className="text-sodre-yellow" />
                Seg-Dom: 18h às 23h
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-white/30">
            © 2024 Sodré Pizzaria. Todos os direitos reservados.
          </p>
          <p className="font-inter text-xs text-white/20">
            Feito com ❤️ e muito queijo
          </p>
        </div>
      </div>
    </footer>
  );
}
