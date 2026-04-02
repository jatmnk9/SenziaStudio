import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import blog1 from '@/assets/blog-1.jpg';
import blog2 from '@/assets/blog-2.jpg';
import blog3 from '@/assets/blog-3.jpg';
import ScrollReveal from '@/components/ScrollReveal';

export const posts = [
  {
    slug: 'tendencias-diseno-2024',
    title: 'Tendencias de Diseño Interior para 2024',
    excerpt: 'Descubre las tendencias que están transformando los espacios residenciales este año: desde paletas neutras cálidas hasta la integración de materiales naturales.',
    date: '15 Marzo 2024',
    category: 'Tendencias',
    image: blog1,
    content: `El diseño interior evoluciona constantemente, y 2024 nos trae una vuelta a lo esencial: materiales naturales, paletas cálidas y espacios que priorizan el bienestar.

**1. Neutros cálidos como protagonistas**
Los tonos beige, arena, terracota suave y crema dominan los espacios residenciales. La frialdad del gris puro queda atrás, dando paso a paletas que abrazan y reconfortan. En Senzia Studio hemos adoptado esta filosofía desde nuestros inicios, y vemos cómo cada vez más clientes buscan esa calidez envolvente.

**2. Texturas naturales y materiales orgánicos**
La madera sin tratar, el lino, la piedra y las fibras naturales aportan una dimensión táctil que enriquece cualquier ambiente. No se trata solo de lo visual; es una experiencia sensorial completa que conecta el interior con la naturaleza.

**3. Curvas suaves y formas orgánicas**
El mobiliario de líneas rectas da paso a piezas con curvas fluidas y formas redondeadas. Sofás envolventes, mesas con bordes suaves y espejos orgánicos aportan movimiento y fluidez a los espacios.

**4. Iluminación como elemento de diseño**
La luz ya no es solo funcional. Las luminarias se convierten en piezas escultóricas que definen la personalidad de cada espacio. Lámparas de materiales naturales, apliques artesanales y la luz natural como recurso principal.

**5. Espacios multifuncionales**
Con el trabajo desde casa consolidado, los espacios deben adaptarse a múltiples usos sin perder su estética. Rincones de trabajo integrados en el living, comedores que se transforman en estudios y dormitorios que incorporan zonas de lectura.

En Senzia Studio, cada proyecto que diseñamos incorpora estas tendencias de manera orgánica, siempre priorizando la identidad y el estilo de vida de nuestros clientes.`,
  },
  {
    slug: 'paleta-de-colores-perfecta',
    title: 'Cómo Elegir la Paleta de Colores Perfecta para tu Hogar',
    excerpt: 'La elección del color define la atmósfera de un espacio. Te compartimos nuestra guía para crear paletas equilibradas y armoniosas.',
    date: '28 Febrero 2024',
    category: 'Guías',
    image: blog2,
    content: `El color tiene el poder de transformar completamente un espacio. Una paleta bien elegida puede hacer que una habitación se sienta más amplia, más íntima, más energética o más serena.

**La regla del 60-30-10**
Esta regla clásica sigue siendo la base de cualquier paleta equilibrada. El 60% del espacio debe estar dominado por un color neutro o suave (paredes, pisos, grandes superficies). El 30% lo ocupa un color secundario que complementa (mobiliario principal, cortinas). Y el 10% restante es tu acento, el toque de personalidad que hace único cada espacio.

**Empieza por lo que ya tienes**
Antes de elegir colores, observa tu espacio. ¿Qué elementos son fijos? El piso, la vista desde las ventanas, una pieza de arte que amas. Estos elementos ya contienen colores que deben armonizar con tu nueva paleta.

**La importancia de la luz natural**
Un mismo color puede verse completamente diferente según la orientación de la habitación. Los espacios que miran al norte reciben luz fría, lo que puede hacer que los tonos cálidos se vean más apagados. Los espacios orientados al sur bañan todo en una luz dorada que potencia los neutros cálidos.

**Texturas como color**
No todo se trata de pintura. Las texturas añaden profundidad cromática: una pared de piedra natural, cojines de terciopelo, una alfombra de yute. Cada material aporta su propio matiz y enriquece la paleta general.

**Nuestro consejo**
Siempre recomendamos crear un moodboard físico antes de tomar decisiones. Reúne muestras de tela, chips de pintura, trozos de madera y colócalos juntos bajo la luz natural del espacio. La paleta perfecta se revela cuando todos los elementos conversan entre sí.`,
  },
  {
    slug: 'diseno-sostenible',
    title: 'Diseño Sostenible: Belleza con Propósito',
    excerpt: 'Cómo integrar materiales eco-friendly y prácticas sostenibles sin sacrificar la estética. Un compromiso con el planeta desde el diseño.',
    date: '10 Enero 2024',
    category: 'Sostenibilidad',
    image: blog3,
    content: `La sostenibilidad en el diseño interior no es una tendencia pasajera, es una responsabilidad. Y lo mejor es que diseñar de forma consciente no significa sacrificar la belleza; al contrario, nos desafía a crear espacios más auténticos y significativos.

**Materiales con historia**
Elegir materiales reciclados o de origen responsable añade capas de significado a cada espacio. Maderas recuperadas con su pátina natural, textiles orgánicos teñidos con pigmentos vegetales, cerámicas artesanales de producción local.

**Mobiliario de larga duración**
El diseño sostenible empieza por alejarse de la cultura del descarte. Invertir en piezas de calidad, atemporales en su diseño y robustas en su construcción es el acto más sostenible que podemos hacer. Un buen sofá puede durar décadas; uno barato termina en el vertedero en pocos años.

**Iluminación eficiente y natural**
Maximizar la luz natural reduce el consumo energético y mejora el bienestar. Diseñar pensando en cómo la luz recorre el espacio durante el día, elegir cortinas que filtren sin bloquear, y seleccionar luminarias LED de alta calidad con temperatura de color adecuada.

**Plantas como diseño vivo**
Las plantas purifican el aire, regulan la humedad y aportan vida a cualquier espacio. Integrarlas como elemento de diseño —no como decoración accesoria— transforma la experiencia de habitar un espacio.

**Producción local y artesanal**
En Senzia Studio priorizamos trabajar con artesanos y productores locales. Esto reduce la huella de carbono del transporte, apoya la economía local y garantiza piezas únicas con alma.

La belleza sostenible no es un compromiso; es una evolución hacia un diseño más honesto, más humano y más conectado con nuestro entorno.`,
  },
  {
    slug: 'iluminacion-transforma-espacios',
    title: 'Cómo la Iluminación Transforma un Espacio',
    excerpt: 'La luz es el elemento invisible que define cómo experimentamos un espacio. Descubre cómo usarla como herramienta de diseño.',
    date: '5 Diciembre 2023',
    category: 'Diseño',
    image: blog1,
    content: `La iluminación es probablemente el elemento más subestimado del diseño interior. Puede hacer que un espacio pequeño se sienta amplio, que una habitación fría se sienta acogedora, o que un rincón olvidado se convierta en el favorito de la casa.

**Capas de luz**
Todo buen esquema de iluminación trabaja con tres capas: la luz ambiental (general), la luz de tarea (funcional) y la luz de acento (decorativa). La magia está en cómo se combinan estas capas para crear profundidad y atmósfera.

**Temperatura de color**
La temperatura de la luz se mide en Kelvin. Para espacios residenciales, recomendamos entre 2700K y 3000K, que producen una luz cálida y envolvente. Las temperaturas más frías (4000K+) son apropiadas para zonas de trabajo o cocinas donde se necesita claridad.

**Dimmers: el secreto mejor guardado**
Instalar reguladores de intensidad es una de las inversiones más rentables en diseño interior. Permiten adaptar la atmósfera de un espacio según el momento del día y la actividad, con un costo mínimo.

**La luz natural como punto de partida**
Siempre diseñamos alrededor de la luz natural. Estudiamos cómo entra la luz en cada estación, cómo se refleja en las superficies y cómo cambia a lo largo del día. Este análisis define la ubicación del mobiliario, la selección de colores y la disposición de los espacios.`,
  },
  {
    slug: 'arte-de-mezclar-texturas',
    title: 'El Arte de Mezclar Texturas en el Diseño Interior',
    excerpt: 'Las texturas añaden dimensión y riqueza a cualquier espacio. Aprende a combinarlas como una profesional.',
    date: '20 Noviembre 2023',
    category: 'Guías',
    image: blog3,
    content: `Un espacio monocromático puede ser extraordinariamente sofisticado si juega con la variedad de texturas. La textura es lo que da vida y profundidad a una paleta neutra, convirtiendo lo simple en sublime.

**Contraste táctil**
La clave está en el contraste: liso contra rugoso, mate contra brillante, suave contra estructurado. Un sofá de terciopelo junto a una mesa de madera sin tratar. Cojines de lino sobre una base de cuero. Cortinas ligeras frente a una pared de piedra.

**La regla de los tres**
En cada espacio, intenta incorporar al menos tres texturas diferentes. Por ejemplo: madera (calidez), metal (modernidad) y textil (confort). Esta combinación crea un equilibrio visual que el ojo percibe como armonioso.

**Texturas visuales vs. táctiles**
No todas las texturas necesitan tocarse para percibirse. Un muro de ladrillos, un papel tapiz con relieve o un piso de mármol veteado aportan textura visual que enriquece el espacio sin necesidad de contacto físico.

**Proporción y escala**
Las texturas gruesas y pesadas —como una alfombra de pelo largo o una manta chunky— funcionan mejor en espacios amplios. En espacios pequeños, opta por texturas más sutiles y refinadas que no sobrecarguen visualmente.

En Senzia Studio, la selección de texturas es uno de los procesos más cuidadosos de nuestro trabajo. Creamos paletas táctiles para cada proyecto, asegurándonos de que cada superficie cuente una parte de la historia del espacio.`,
  },
];

// Blog listing page
const Blog = () => (
  <main className="pt-20">
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-6">Blog</p>
            <h1 className="font-body font-medium text-3xl md:text-5xl tracking-overline uppercase">Inspiración & Tendencias</h1>
          </div>
        </ScrollReveal>

        {/* Featured post */}
        <ScrollReveal>
          <Link to={`/blog/${posts[0].slug}`} className="group block mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="overflow-hidden">
                <img
                  src={posts[0].image}
                  alt={posts[0].title}
                  className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-secondary mb-3">{posts[0].category}</p>
                <p className="font-body font-light text-[10px] tracking-overline uppercase text-muted-foreground mb-4">{posts[0].date}</p>
                <h2 className="font-body font-medium text-2xl md:text-3xl mb-4 group-hover:text-secondary transition-colors">{posts[0].title}</h2>
                <p className="font-body font-light text-base text-foreground/70 leading-relaxed mb-6">{posts[0].excerpt}</p>
                <span className="font-body font-medium text-xs tracking-overline uppercase text-secondary group-hover:text-foreground transition-colors">
                  Leer artículo →
                </span>
              </div>
            </div>
          </Link>
        </ScrollReveal>

        {/* Rest of posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post, i) => (
            <ScrollReveal key={post.slug} delay={(i % 3) * 0.1}>
              <Link to={`/blog/${post.slug}`} className="group block">
                <div className="overflow-hidden mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-secondary mb-1">{post.category}</p>
                <p className="font-body font-light text-[10px] tracking-overline uppercase text-muted-foreground mb-3">{post.date}</p>
                <h3 className="font-body font-medium text-lg mb-2 group-hover:text-secondary transition-colors">{post.title}</h3>
                <p className="font-body font-light text-sm text-foreground/70 leading-relaxed mb-3">{post.excerpt}</p>
                <span className="font-body font-medium text-xs tracking-overline uppercase text-secondary group-hover:text-foreground transition-colors">
                  Leer más →
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default Blog;
