import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import senziaLogoHero from '@/assets/senzia-logo-hero.png';

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <img src={senziaLogoHero} alt="Senzia Studio" className="w-40 mb-4" />
          <p className="font-body font-light text-sm leading-relaxed text-primary-foreground/80">
            Interior Design Studio. Timeless interiors for residential & commercial spaces.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-body font-medium text-xs tracking-overline uppercase mb-6">Navegación</h4>
          <nav className="flex flex-col gap-3">
            {['/', '/nosotras', '/servicios', '/proyectos', '/blog', '/contacto'].map((path, i) => (
              <Link
                key={path}
                to={path}
                className="text-sm font-body font-light text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                {['Inicio', 'Nosotras', 'Servicios', 'Proyectos', 'Blog', 'Contacto'][i]}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-body font-medium text-xs tracking-overline uppercase mb-6">Contacto</h4>
          <div className="flex flex-col gap-3 text-sm font-light">
            <a href="mailto:info.senziastudio@gmail.com" className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <Mail size={14} /> info.senziastudio@gmail.com
            </a>
            <a href="https://wa.me/51992429716" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <Phone size={14} /> 992 429 716
            </a>
            <span className="flex items-center gap-2 text-primary-foreground/70">
              <MapPin size={14} /> Lima, Perú
            </span>
            <div className="flex gap-4 mt-4">
              <a href="https://www.instagram.com/senziastudio.pe" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://wa.me/51992429716" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-xs font-body font-light text-primary-foreground/50">
        © {new Date().getFullYear()} Senzia Studio. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;
