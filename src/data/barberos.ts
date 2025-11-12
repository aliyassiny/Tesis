export interface Barbero {
  id: string;
  nombre: string;
  especialidad: string;
  experiencia: string;
  imagen: string;
}

export const barberos: Barbero[] = [
  {
    id: '1',
    nombre: 'Carlos Rodríguez',
    especialidad: 'Cortes clásicos y modernos',
    experiencia: '8 años de experiencia',
    imagen: '👨‍💼'
  },
  {
    id: '2',
    nombre: 'Miguel Ángel Torres',
    especialidad: 'Afeitado y diseño de barba',
    experiencia: '5 años de experiencia',
    imagen: '👨‍🎨'
  },
  {
    id: '3',
    nombre: 'Cualquier barbero disponible',
    especialidad: 'Sin preferencia',
    experiencia: '',
    imagen: '👥'
  }
];
