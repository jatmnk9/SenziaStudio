import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import { projects } from '@/data/projects';
import ScrollReveal from '@/components/ScrollReveal';

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  if (!project) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <p className="font-body text-muted-foreground">Proyecto no encontrado.</p>
      </main>
    );
  }

  const openLightbox = (img: string) => setLightboxImg(img);
  const closeLightbox = () => setLightboxImg(null);

  const GalleryImg = ({ src, className, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { src: string }) => (
    <img
      {...props}
      src={src}
      className={`${className} cursor-pointer hover:brightness-90 transition-all duration-300`}
      onClick={() => openLightbox(src)}
      loading="lazy"
    />
  );

  // Peter Marino-inspired structured grid layout
  return (
    <main className="pt-20">
      {/* Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4 md:p-8"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-background/70 hover:text-background transition-colors"
            aria-label="Cerrar"
          >
            <X size={28} />
          </button>
          <img
            src={lightboxImg}
            alt=""
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Back link */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8">
        <Link to="/proyectos" className="inline-flex items-center gap-2 text-xs font-body font-medium tracking-overline uppercase text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={14} /> Volver a proyectos
        </Link>
      </div>

      {/* Hero image */}
      <section className="mt-8 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-[21/9] overflow-hidden">
            <img src={project.image} alt={project.name} className="w-full h-full object-cover" width={1920} height={823} />
            <div className="absolute inset-0 bg-primary/30 flex items-end p-8 md:p-12">
              <div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-primary-foreground/70 mb-2">{project.category}</p>
                <h1 className="font-body font-medium text-3xl md:text-5xl text-primary-foreground">{project.name}</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metadata + Description */}
      <section className="py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3 space-y-6">
            <ScrollReveal>
              <div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-muted-foreground mb-1">Ubicación</p>
                <p className="font-body font-light text-sm">{project.location}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-muted-foreground mb-1">Año</p>
                <p className="font-body font-light text-sm">{project.year}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-muted-foreground mb-1">Categoría</p>
                <p className="font-body font-light text-sm">{project.category}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-muted-foreground mb-1">Diseño</p>
                <p className="font-body font-light text-sm">Senzia Studio</p>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-9">
            <ScrollReveal>
              <p className="font-body font-light text-lg leading-relaxed text-foreground/80 mb-12">
                {project.description}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <blockquote className="border-l-2 border-secondary pl-6 py-2">
                <p className="font-display italic text-2xl md:text-3xl text-foreground/70 leading-relaxed">
                  "Cada espacio tiene una historia que merece ser contada con belleza y propósito."
                </p>
                <cite className="font-body font-light text-sm text-muted-foreground mt-4 block not-italic">— Senzia Studio</cite>
              </blockquote>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Thumbnail strip */}
      <section className="px-6 lg:px-10 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {project.gallery.slice(0, 8).map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${project.name} thumbnail ${i + 1}`}
                className="h-20 w-28 object-cover flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                loading="lazy"
                onClick={() => openLightbox(img)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main Gallery */}
      <section className="px-6 lg:px-10 pb-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-8">Galería del Proyecto</p>
          </ScrollReveal>

          <div className="space-y-4">
            <div className="aspect-[21/9] overflow-hidden">
              <GalleryImg src={project.gallery[0]} alt="" className="w-full h-full object-cover" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {project.gallery.slice(1, 3).map((img, i) => (
                <div key={i} className="aspect-[4/3] overflow-hidden">
                  <GalleryImg src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {project.gallery.slice(3, 6).map((img, i) => (
                <div key={i} className="aspect-square overflow-hidden">
                  <GalleryImg src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 aspect-[16/9] overflow-hidden">
                <GalleryImg src={project.gallery[6]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[9/16] overflow-hidden">
                <GalleryImg src={project.gallery[7]} alt="" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-[9/16] overflow-hidden">
                <GalleryImg src={project.gallery[8]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="col-span-2 aspect-[16/9] overflow-hidden">
                <GalleryImg src={project.gallery[9]} alt="" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {project.gallery.slice(10, 12).map((img, i) => (
                <div key={i} className="aspect-[3/2] overflow-hidden">
                  <GalleryImg src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-4">
              {project.gallery.slice(12, 16).map((img, i) => (
                <div key={i} className="aspect-square overflow-hidden">
                  <GalleryImg src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="aspect-[21/9] overflow-hidden">
              <GalleryImg src={project.gallery[16]} alt="" className="w-full h-full object-cover" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {project.gallery.slice(17, 20).map((img, i) => (
                <div key={i} className="aspect-[4/3] overflow-hidden">
                  <GalleryImg src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {project.gallery.slice(20, 22).map((img, i) => (
                <div key={i} className="aspect-[16/9] overflow-hidden">
                  <GalleryImg src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {project.gallery.slice(22, 25).map((img, i) => (
                <div key={i} className="aspect-square overflow-hidden">
                  <GalleryImg src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetail;
