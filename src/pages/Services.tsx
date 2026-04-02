import ScrollReveal from '@/components/ScrollReveal';
import serviceStyling from '@/assets/service-styling.jpg';
import serviceInterior from '@/assets/service-interior.jpg';
import serviceMobiliario from '@/assets/service-mobiliario.jpg';
import serviceComercial from '@/assets/service-comercial.jpg';

const services = [
  {
    image: serviceStyling,
    title: 'Styling',
    desc: 'Transformamos cualquier espacio con la selección perfecta de textiles, accesorios y elementos decorativos que cuentan tu historia.',
  },
  {
    image: serviceInterior,
    title: 'Diseño Interior',
    desc: 'Desde el concepto hasta la entrega, creamos ambientes armoniosos que reflejan tu esencia.',
  },
  {
    image: serviceMobiliario,
    title: 'Diseño de Mobiliario',
    desc: 'Diseñamos piezas únicas a medida que se integran perfectamente en cada proyecto.',
  },
  {
    image: serviceComercial,
    title: 'Diseño Comercial',
    desc: 'Creamos experiencias espaciales para marcas y negocios que conectan con tus clientes.',
  },
];

const Services = () => (
  <main className="pt-20">
    <section className="py-12 px-6">
      <div className="max-w-5xl mx-auto text-center mb-16">
        <ScrollReveal>
          <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-6">Lo Que Hacemos</p>
          <h1 className="font-body font-medium text-4xl md:text-5xl tracking-tight">Nuestros Servicios</h1>
        </ScrollReveal>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 0.1}>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer">
              <img
                src={s.image}
                alt={s.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading={i === 0 ? undefined : 'lazy'}
                width={640}
                height={960}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent transition-opacity duration-500" />
              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                <h2 className="font-body font-medium text-xl text-background mb-2 group-hover:-translate-y-1 transition-transform duration-500">{s.title}</h2>
                <p className="font-body font-light text-sm text-background/70 leading-relaxed group-hover:text-background/90 transition-colors duration-500">
                  {s.desc}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </main>
);

export default Services;
