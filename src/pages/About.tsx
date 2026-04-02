import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import valeriaImg from '@/assets/valeria.jpg';
import mariaclaudiaImg from '@/assets/mariaclaudia.jpg';
import ScrollReveal from '@/components/ScrollReveal';

const About = () => (
  <main className="pt-20">
    {/* Founders + Bio */}
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-4 text-center">Quiénes Somos</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 className="font-body font-medium text-4xl md:text-6xl tracking-tight text-center mb-16">Nuestro Estudio</h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[0.6fr_0.6fr_1.2fr] gap-12 items-start max-w-5xl mx-auto">
          {/* Valeria */}
          <ScrollReveal>
            <div className="group">
              <div className="aspect-[3/4] overflow-hidden mb-5">
                <img
                  src={valeriaImg}
                  alt="Valeria Samander"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-body font-medium text-xl tracking-tight">Valeria Samander</h3>
                  <p className="font-body font-light text-sm text-foreground/70 mt-1">Arquitecta de interiores</p>
                  <p className="font-body font-medium text-xs tracking-overline uppercase text-secondary mt-2">Ucal</p>
                </div>
                <a
                  href="https://www.linkedin.com/in/valeria-samander"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/40 hover:text-secondary transition-colors mt-1"
                  aria-label="LinkedIn de Valeria"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Maria Claudia */}
          <ScrollReveal delay={0.15}>
            <div className="group">
              <div className="aspect-[3/4] overflow-hidden mb-5">
                <img
                  src={mariaclaudiaImg}
                  alt="Maria Claudia Espinoza"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-body font-medium text-xl tracking-tight">Maria Claudia Espinoza</h3>
                  <p className="font-body font-light text-sm text-foreground/70 mt-1">Diseñadora de interiores</p>
                  <p className="font-body font-medium text-xs tracking-overline uppercase text-secondary mt-2">UPC</p>
                </div>
                <a
                  href="https://www.linkedin.com/in/maria-claudia-espinoza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/40 hover:text-secondary transition-colors mt-1"
                  aria-label="LinkedIn de Maria Claudia"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Bio */}
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col justify-center h-full lg:pl-8 lg:border-l border-border">
              <p className="font-body font-light text-base md:text-lg leading-relaxed text-foreground/80 mb-6">
                Arquitecta y Diseñadora de Interiores con más de 8 años de experiencia en el sector residencial; amantes de los espacios armoniosos y luminosos, siempre buscando el equilibrio perfecto entre neutros y el color.
              </p>
              <p className="font-body font-light text-base md:text-lg leading-relaxed text-foreground/80">
                Comprometidas con la identidad de cada proyecto, desde su creación conceptual hasta la entrega con resultados inspiradores.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 px-6 bg-muted">
      <div className="max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-4">¿Tienes un proyecto en mente?</p>
          <h2 className="font-display italic text-3xl md:text-4xl mb-6">Conversemos</h2>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 font-body font-medium text-xs tracking-overline uppercase border border-foreground/30 text-foreground px-10 py-4 hover:bg-foreground hover:text-background transition-all duration-500"
          >
            Contactar →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  </main>
);

export default About;
