import { useState, useEffect, useCallback } from 'react';
import senziaLogoHero from '@/assets/senzia-logo-hero.png';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import ScrollReveal from '@/components/ScrollReveal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import serviceStyling from '@/assets/service-styling.jpg';
import serviceInterior from '@/assets/service-interior.jpg';
import serviceMobiliario from '@/assets/service-mobiliario.jpg';
import serviceComercial from '@/assets/service-comercial.jpg';

const services = [
  { image: serviceStyling, title: 'Styling', desc: 'Transformamos tu espacio con los detalles perfectos que cuentan tu historia.' },
  { image: serviceInterior, title: 'Diseño Interior', desc: 'Creamos ambientes armoniosos que reflejan tu esencia y estilo de vida.' },
  { image: serviceMobiliario, title: 'Diseño de Mobiliario', desc: 'Piezas únicas diseñadas a medida para cada espacio.' },
  { image: serviceComercial, title: 'Diseño Comercial', desc: 'Espacios comerciales que conectan con tus clientes.' },
];

const heroSlides = projects.slice(0, 5);

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const featuredProjects = projects.slice(0, 4);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % heroSlides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  }, [currentSlide, goToSlide]);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = heroSlides[currentSlide];

  return (
    <main>
      {/* Hero Carousel */}
      <section className="relative h-screen overflow-hidden">
        {/* Slides */}
        {heroSlides.map((s, i) => (
          <div
            key={s.id}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === currentSlide ? 1 : 0, zIndex: i === currentSlide ? 1 : 0 }}
          >
            <img
              src={s.image}
              alt={s.name}
              className="w-full h-full object-cover"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 bg-primary/60" />
          </div>
        ))}

        {/* Center CTA */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6">
          <img src={senziaLogoHero} alt="Senzia Studio" className="w-[320px] md:w-[480px] lg:w-[560px] drop-shadow-lg" />
          <p className="font-body font-light text-sm md:text-base text-primary-foreground/70 tracking-widest uppercase">
            Diseño interior &amp; Styling
          </p>
          <Link
            to="/proyectos"
            className="inline-flex items-center gap-2 font-body font-medium text-xs tracking-overline uppercase border border-primary-foreground/60 text-primary-foreground px-10 py-4 hover:bg-primary-foreground/10 transition-all duration-500 mt-4"
          >
            Ver Proyectos <ArrowRight size={14} />
          </Link>
        </div>

        {/* Bottom bar: project name + category with gradient */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="bg-gradient-to-t from-primary/70 to-transparent pt-24 pb-8 px-8 flex items-end justify-between">
            <div>
              <p className="font-body font-medium text-[10px] tracking-overline uppercase text-primary-foreground/50 mb-1">
                {slide.category}
              </p>
              <Link to={`/proyectos/${slide.slug}`} className="font-body font-medium text-lg md:text-xl tracking-wide text-primary-foreground hover:text-secondary transition-colors">
                {slide.name}
              </Link>
            </div>
            {/* Dots */}
            <div className="flex gap-3 items-center">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    i === currentSlide ? 'bg-primary-foreground w-8' : 'bg-primary-foreground/40'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 text-primary-foreground/40 hover:text-primary-foreground transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft size={36} strokeWidth={1} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 text-primary-foreground/40 hover:text-primary-foreground transition-colors"
          aria-label="Next"
        >
          <ChevronRight size={36} strokeWidth={1} />
        </button>
      </section>

      {/* About preview */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <p className="font-body font-medium text-3xl md:text-5xl tracking-tight text-muted-foreground mb-8">Quiénes Somos</p>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-body font-light text-lg md:text-xl leading-relaxed text-foreground/80 mb-4">
              Somos un estudio especializado en llevar calma, bienestar y creatividad a tu hogar. Diseñamos tus espacios para que tu vida se convierta en
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <span className="font-display italic text-6xl md:text-8xl text-secondary block mt-2">arte.</span>
          </ScrollReveal>
          <ScrollReveal delay={0.45}>
            <Link
              to="/nosotras"
              className="inline-flex items-center gap-2 font-body font-medium text-xs tracking-overline uppercase mt-10 text-foreground/70 hover:text-foreground transition-colors"
            >
              Conoce más <ArrowRight size={14} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-muted">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h2 className="font-body font-medium text-3xl md:text-5xl tracking-tight text-center mb-16">Nuestros Servicios</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    width={640}
                    height={960}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent transition-opacity duration-500" />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                    <h3 className="font-body font-medium text-xl text-background mb-2 group-hover:-translate-y-1 transition-transform duration-500">{s.title}</h3>
                    <p className="font-body font-light text-sm text-background/70 leading-relaxed group-hover:text-background/90 transition-colors duration-500">{s.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="text-center mt-10">
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 font-body font-medium text-xs tracking-overline uppercase text-foreground/70 hover:text-foreground transition-colors"
              >
                Ver todos los servicios <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h2 className="font-body font-medium text-3xl md:text-5xl tracking-tight text-center mb-16">Proyectos Destacados</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.1}>
                <ProjectCard project={p} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <Link
                to="/proyectos"
                className="inline-flex items-center gap-2 font-body font-medium text-xs tracking-overline uppercase text-foreground/70 hover:text-foreground transition-colors"
              >
                Ver todos los proyectos <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-muted">
        <div className="max-w-xl mx-auto text-center">
          <ScrollReveal>
            <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-4">Newsletter</p>
            <h2 className="font-display italic text-4xl md:text-5xl mb-6">Inspírate con nosotras</h2>
            <p className="font-body font-light text-sm text-muted-foreground mb-8">
              Recibe tendencias, tips de diseño y novedades de nuestro estudio directamente en tu correo.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <form className="flex gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder="Tu correo electrónico" className="bg-background border-border" />
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-body font-medium text-xs tracking-overline uppercase px-6">
                Suscribir
              </Button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default Index;
