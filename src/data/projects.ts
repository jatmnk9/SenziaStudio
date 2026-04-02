import projectBanoCamille from '@/assets/project-bano-camille.jpg';
import projectReynaldo from '@/assets/project-reynaldo.jpg';
import projectFederico from '@/assets/project-federico.jpg';
import projectBanoVisita from '@/assets/project-bano-visita.jpg';
import projectMeliton from '@/assets/project-meliton.jpg';
import projectCasimiro from '@/assets/project-casimiro.jpg';
import projectMock1 from '@/assets/project-mock1.jpg';
import projectMock2 from '@/assets/project-mock2.jpg';
import projectMock3 from '@/assets/project-mock3.jpg';
import projectMock4 from '@/assets/project-mock4.jpg';

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  year: string;
  location: string;
  image: string;
  gallery: string[];
}

export const projects: Project[] = [
  {
    id: '1',
    name: 'Camille',
    slug: 'bano-para-camille',
    description: 'Integramos un escalón oculto en el mueble que también sirve para almacenar, asímismo le permite subir sola y usar el baño con seguridad. El diseño real empieza cuando pensamos en quien lo vive.',
    category: 'Baños',
    year: '2024',
    location: 'Lima, Perú',
    image: projectBanoCamille,
    gallery: Array(25).fill(projectBanoCamille),
  },
  {
    id: '2',
    name: 'Vivanco',
    slug: 'reynaldo-vivanco',
    description: 'Pequeños rincones que transforman cómo se vive un espacio.',
    category: 'Residencial',
    year: '2024',
    location: 'Lima, Perú',
    image: projectReynaldo,
    gallery: Array(25).fill(projectReynaldo),
  },
  {
    id: '3',
    name: 'Blume',
    slug: 'federico-blume',
    description: 'Un diseño limpio, funcional y elegante. Esta cocina en tonos neutros equilibra texturas suaves con detalles cálidos en madera, creando un ambiente moderno, acogedor y lleno de carácter.',
    category: 'Cocinas',
    year: '2023',
    location: 'Lima, Perú',
    image: projectFederico,
    gallery: Array(25).fill(projectFederico),
  },
  {
    id: '4',
    name: 'Cuarcita',
    slug: 'bano-de-visita',
    description: 'Diseño único con cuarcita verde que une elegancia y funcionalidad, creando un ambiente íntimo y relajante.',
    category: 'Baños',
    year: '2023',
    location: 'Lima, Perú',
    image: projectBanoVisita,
    gallery: Array(25).fill(projectBanoVisita),
  },
  {
    id: '5',
    name: 'Porras',
    slug: 'meliton-porras',
    description: 'Detalles de mobiliario que realzan el espacio de forma sútil y elegante.',
    category: 'Residencial',
    year: '2023',
    location: 'Lima, Perú',
    image: projectMeliton,
    gallery: Array(25).fill(projectMeliton),
  },
  {
    id: '6',
    name: 'Ulloa',
    slug: 'casimiro-ulloa',
    description: 'Neutros para reflejar el estilo de nuestros clientes y la calma en su hogar.',
    category: 'Residencial',
    year: '2024',
    location: 'Lima, Perú',
    image: projectCasimiro,
    gallery: Array(25).fill(projectCasimiro),
  },
  {
    id: '7',
    name: 'Miraflores',
    slug: 'suite-miraflores',
    description: 'Un dormitorio que invita al descanso con texturas suaves y una paleta cálida que abraza cada rincón.',
    category: 'Residencial',
    year: '2024',
    location: 'Miraflores, Lima',
    image: projectMock1,
    gallery: Array(25).fill(projectMock1),
  },
  {
    id: '8',
    name: 'San Isidro',
    slug: 'comedor-san-isidro',
    description: 'Un espacio de encuentro donde la madera natural y la luz crean la atmósfera perfecta para cada reunión.',
    category: 'Comedores',
    year: '2023',
    location: 'San Isidro, Lima',
    image: projectMock2,
    gallery: Array(25).fill(projectMock2),
  },
  {
    id: '9',
    name: 'Barranco',
    slug: 'closet-barranco',
    description: 'Organización y lujo en un vestidor diseñado para simplificar el día a día con elegancia.',
    category: 'Vestidores',
    year: '2024',
    location: 'Barranco, Lima',
    image: projectMock3,
    gallery: Array(25).fill(projectMock3),
  },
  {
    id: '10',
    name: 'Surco',
    slug: 'home-office-surco',
    description: 'Un espacio de trabajo que inspira productividad sin perder la calidez del hogar.',
    category: 'Oficinas',
    year: '2024',
    location: 'Surco, Lima',
    image: projectMock4,
    gallery: Array(25).fill(projectMock4),
  },
];
