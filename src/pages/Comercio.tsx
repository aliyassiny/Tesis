import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Users, Newspaper, Scissors } from 'lucide-react';
import { barberos } from '@/data/barberos';

const novedades = [
  {
    id: '1',
    titulo: 'Nuevo servicio de spa capilar',
    fecha: 'Hace 1 semana',
    descripcion: 'Ahora ofrecemos tratamientos capilares premium con productos importados.',
    icono: '✨'
  },
  {
    id: '2',
    titulo: 'Ampliación de horarios',
    fecha: 'Hace 2 semanas',
    descripcion: 'Estamos abiertos hasta las 9 PM de lunes a sábado para tu comodidad.',
    icono: '🕐'
  }
];

export default function Comercio() {
  return (
    <div className="min-h-screen bg-gradient-dark">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-gold bg-clip-text text-transparent">Conócenos</h1>
          <p className="text-muted-foreground">Tu barbería de confianza</p>
        </div>

        {/* Galería del lugar */}
        <Card className="mb-8 border-border/50 shadow-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scissors className="h-5 w-5 text-primary" />
              Nuestro Local
            </CardTitle>
            <CardDescription>Un espacio diseñado para tu comodidad</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="aspect-video bg-secondary/50 rounded-lg flex items-center justify-center border border-border">
                <span className="text-6xl">🪑</span>
              </div>
              <div className="aspect-video bg-secondary/50 rounded-lg flex items-center justify-center border border-border">
                <span className="text-6xl">💈</span>
              </div>
              <div className="aspect-video bg-secondary/50 rounded-lg flex items-center justify-center border border-border">
                <span className="text-6xl">✂️</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              * Las imágenes reales serán agregadas próximamente
            </p>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Ubicación */}
          <Card className="border-border/50 shadow-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Ubicación
              </CardTitle>
              <CardDescription>Encuéntranos fácilmente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="aspect-video bg-secondary/50 rounded-lg flex items-center justify-center border border-border">
                  <span className="text-6xl">📍</span>
                </div>
                <div className="space-y-2 text-sm">
                  <p><strong>Dirección:</strong> Calle Principal #123, Centro</p>
                  <p><strong>Horario:</strong> Lun - Sáb: 9:00 AM - 9:00 PM</p>
                  <p><strong>Teléfono:</strong> +57 300 123 4567</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  * Actualiza con tu información real
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Novedades */}
          <Card className="border-border/50 shadow-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Newspaper className="h-5 w-5 text-primary" />
                Novedades
              </CardTitle>
              <CardDescription>Últimas actualizaciones del local</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {novedades.map((novedad) => (
                  <div key={novedad.id} className="p-4 rounded-lg bg-secondary border border-border">
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{novedad.icono}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold text-primary mb-1">{novedad.titulo}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{novedad.descripcion}</p>
                        <span className="text-xs text-muted-foreground">{novedad.fecha}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nuestros Barberos */}
        <Card className="border-border/50 shadow-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Nuestros Barberos
            </CardTitle>
            <CardDescription>Profesionales experimentados a tu servicio</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-6">
              {barberos.filter(b => b.id !== '3').map((barbero) => (
                <div key={barbero.id} className="p-6 rounded-lg bg-secondary border border-border text-center">
                  <div className="text-6xl mb-4">{barbero.imagen}</div>
                  <h3 className="text-xl font-bold text-primary mb-2">{barbero.nombre}</h3>
                  <p className="text-sm text-foreground mb-1">{barbero.especialidad}</p>
                  <p className="text-xs text-muted-foreground">{barbero.experiencia}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
