import { useState } from 'react';
import { projects } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import ScrollReveal from '@/components/ScrollReveal';

const categories = ['Todos', ...Array.from(new Set(projects.map((p) => p.category)))];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const filtered = activeCategory === 'Todos' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-20">
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-6">Portfolio</p>
              <h1 className="font-body font-medium text-4xl md:text-5xl tracking-tight">Nuestros Proyectos</h1>
            </div>
          </ScrollReveal>

          {/* Filters */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-body font-medium text-xs tracking-overline uppercase px-4 py-2 transition-all duration-300 ${
                    activeCategory === cat
                      ? 'text-foreground border-b-2 border-secondary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => (
              <ScrollReveal key={p.id} delay={(i % 3) * 0.1}>
                <ProjectCard project={p} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Projects;
