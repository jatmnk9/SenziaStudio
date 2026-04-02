import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project;
}

const ProjectCard = ({ project }: Props) => (
  <Link to={`/proyectos/${project.slug}`} className="group block">
    <div className="relative overflow-hidden aspect-[4/3]">
      <img
        src={project.image}
        alt={project.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        width={1200}
        height={800}
      />
      {/* Hover overlay with "Ver proyecto" */}
      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-all duration-500 flex items-center justify-center">
        <span className="inline-flex items-center gap-2 font-body font-medium text-[10px] tracking-overline uppercase text-primary-foreground bg-primary/60 backdrop-blur-sm px-5 py-2.5 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          Ver proyecto <ArrowRight size={12} />
        </span>
      </div>
    </div>
    {/* Always-visible name and category */}
    <div className="pt-4 pb-2">
      <h3 className="font-body font-medium text-base tracking-wide">{project.name}</h3>
      <p className="font-body font-light text-xs text-muted-foreground mt-1">{project.category}</p>
    </div>
  </Link>
);

export default ProjectCard;
