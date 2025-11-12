import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Scissors, Calendar, ShoppingBag, Star, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const Index = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Theme Toggle Button */}
      <div className="fixed top-4 right-4 z-50">
        <Button 
          variant="outline" 
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="rounded-full shadow-lg"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10 shadow-glow">
              <Scissors className="h-16 w-16 text-primary" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-gold bg-clip-text text-transparent">
            BarberShop Elite
          </h1>
          
          <p className="text-xl text-muted-foreground">
            Tu estilo, nuestra pasión. Experimenta el arte del cuidado personal masculino.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link to="/registro">
              <Button size="lg" className="bg-gradient-gold hover:opacity-90 text-background font-semibold text-lg px-8">
                Comenzar
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Iniciar Sesión
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="text-center p-6 rounded-xl bg-card border border-border/50 shadow-glow hover:scale-105 transition-transform">
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Agenda Fácil</h3>
            <p className="text-muted-foreground">
              Reserva tu cita en segundos. Sin complicaciones.
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-card border border-border/50 shadow-glow hover:scale-105 transition-transform">
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Star className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Servicio Premium</h3>
            <p className="text-muted-foreground">
              Profesionales expertos en estilo y tendencias.
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-card border border-border/50 shadow-glow hover:scale-105 transition-transform">
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full bg-primary/10">
                <ShoppingBag className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Tienda Online</h3>
            <p className="text-muted-foreground">
              Productos premium para el cuidado en casa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
