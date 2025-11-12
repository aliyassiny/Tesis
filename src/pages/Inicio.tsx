import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, Scissors, Sparkles, Droplet, ChevronDown, Palette, Pencil, Trash2, Waves, User } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { barberos } from '@/data/barberos';

interface Cita {
  id: string;
  servicio: string;
  barbero: string;
  fecha: string;
  hora: string;
}

interface SubServicio {
  nombre: string;
  precio: string;
}

interface Servicio {
  nombre: string;
  icon: any;
  precio?: string;
  subServicios?: SubServicio[];
}

const servicios: Servicio[] = [
  { 
    nombre: 'Cortes', 
    icon: Scissors,
    subServicios: [
      { nombre: 'Corte Infantil', precio: '25 COP' },
      { nombre: 'Corte', precio: '35 COP' }
    ]
  },
  { nombre: 'Barba', icon: Waves, precio: '20 COP' },
  { nombre: 'Cepillado', icon: Sparkles, precio: '20 COP' },
  { 
    nombre: 'Alisados', 
    icon: Droplet,
    subServicios: [
      { nombre: 'Crema baja ondas', precio: '30 COP' },
      { nombre: 'Alisado', precio: '130 COP' },
      { nombre: 'Aminoácidos', precio: '160 COP' }
    ]
  },
  { nombre: 'Limpieza facial', icon: Sparkles, precio: '30 COP' },
  { 
    nombre: 'Pintura en cabello', 
    icon: Palette,
    subServicios: [
      { nombre: 'Tinte negro', precio: '30 COP' },
      { nombre: 'Colorimetría', precio: '150 COP' }
    ]
  }
];

export default function Inicio() {
  const [citas, setCitas] = useState<Cita[]>([]);
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState<string[]>([]);
  const [serviciosAbiertos, setServiciosAbiertos] = useState<string[]>([]);
  const [barberoSeleccionado, setBarberoSeleccionado] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [editandoCita, setEditandoCita] = useState<string | null>(null);
  const [citaAEliminar, setCitaAEliminar] = useState<string | null>(null);

  const toggleServicio = (nombreServicio: string) => {
    setServiciosSeleccionados(prev => 
      prev.includes(nombreServicio)
        ? prev.filter(s => s !== nombreServicio)
        : [...prev, nombreServicio]
    );
  };

  const toggleServicioAbierto = (nombreServicio: string) => {
    setServiciosAbiertos(prev =>
      prev.includes(nombreServicio)
        ? prev.filter(s => s !== nombreServicio)
        : [...prev, nombreServicio]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (serviciosSeleccionados.length === 0 || !barberoSeleccionado || !fecha || !hora) {
      toast.error('Todos los campos son obligatorios');
      return;
    }

    if (editandoCita) {
      // Editar cita existente
      setCitas(citas.map(cita => 
        cita.id === editandoCita 
          ? { ...cita, servicio: serviciosSeleccionados.join(', '), barbero: barberoSeleccionado, fecha, hora }
          : cita
      ));
      toast.success('Cita actualizada exitosamente');
      setEditandoCita(null);
    } else {
      // Crear nueva cita
      const nuevaCita: Cita = {
        id: Date.now().toString(),
        servicio: serviciosSeleccionados.join(', '),
        barbero: barberoSeleccionado,
        fecha,
        hora
      };
      setCitas([...citas, nuevaCita]);
      toast.success('Cita agendada exitosamente');
    }
    
    // Limpiar formulario
    setServiciosSeleccionados([]);
    setBarberoSeleccionado('');
    setFecha('');
    setHora('');
  };

  const handleEditarCita = (cita: Cita) => {
    setServiciosSeleccionados(cita.servicio.split(', '));
    setBarberoSeleccionado(cita.barbero);
    setFecha(cita.fecha);
    setHora(cita.hora);
    setEditandoCita(cita.id);
    toast.info('Editando cita');
  };

  const handleBorrarCita = (id: string) => {
    setCitaAEliminar(id);
  };

  const confirmarBorrarCita = () => {
    if (citaAEliminar) {
      setCitas(citas.filter(cita => cita.id !== citaAEliminar));
      toast.success('Cita eliminada');
      setCitaAEliminar(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Navbar />
      
      <div className="container mx-auto px-4 py-6 sm:py-8">
        {/* Sección de Servicios - Más visible */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-gold bg-clip-text text-transparent mb-2">
              Nuestros Servicios
            </h2>
            <p className="text-muted-foreground">Selecciona el servicio que deseas</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
            {servicios.map((s) => {
              const Icon = s.icon;
              const hasSubServicios = s.subServicios && s.subServicios.length > 0;
              
              // Si no tiene subservicios, mostrar como antes
              if (!hasSubServicios) {
                const isSelected = serviciosSeleccionados.includes(s.nombre);
                return (
                  <Card
                    key={s.nombre}
                    className={cn(
                      "cursor-pointer transition-all hover:scale-105 hover:shadow-glow border-2",
                      isSelected
                        ? "border-primary bg-primary/10"
                        : "border-border/50 hover:border-primary/50"
                    )}
                    onClick={() => toggleServicio(s.nombre)}
                  >
                    <CardContent className="p-6 text-center">
                      <Icon className={cn(
                        "h-12 w-12 mx-auto mb-3",
                        isSelected ? "text-primary" : "text-muted-foreground"
                      )} />
                      <h3 className={cn(
                        "font-semibold mb-1",
                        isSelected ? "text-primary" : "text-foreground"
                      )}>
                        {s.nombre}
                      </h3>
                      <p className="text-primary font-bold text-lg">{s.precio}</p>
                    </CardContent>
                  </Card>
                );
              }
              
              // Si tiene subservicios, mostrar colapsable
              const isOpen = serviciosAbiertos.includes(s.nombre);
              return (
                <Card
                  key={s.nombre}
                  className="border-border/50 hover:shadow-glow border-2 transition-all"
                >
                  <Collapsible
                    open={isOpen}
                    onOpenChange={() => toggleServicioAbierto(s.nombre)}
                  >
                    <CollapsibleTrigger className="w-full">
                      <CardContent className="p-6 text-center">
                        <Icon className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                        <div className="flex items-center justify-center gap-2">
                          <h3 className="font-semibold text-foreground">
                            {s.nombre}
                          </h3>
                          <ChevronDown className={cn(
                            "h-4 w-4 text-primary transition-transform",
                            isOpen && "rotate-180"
                          )} />
                        </div>
                        <p className="text-muted-foreground text-sm mt-1">Ver opciones</p>
                      </CardContent>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="px-4 pb-4 space-y-2">
                        {s.subServicios?.map((sub) => {
                          const isSelected = serviciosSeleccionados.includes(`${s.nombre} - ${sub.nombre}`);
                          return (
                            <div
                              key={sub.nombre}
                              className={cn(
                                "p-3 rounded-md cursor-pointer transition-all border-2",
                                isSelected
                                  ? "border-primary bg-primary/10"
                                  : "border-border/50 hover:border-primary/50 bg-secondary"
                              )}
                              onClick={() => toggleServicio(`${s.nombre} - ${sub.nombre}`)}
                            >
                              <div className="flex justify-between items-center">
                                <span className={cn(
                                  "font-medium text-sm",
                                  isSelected ? "text-primary" : "text-foreground"
                                )}>
                                  {sub.nombre}
                                </span>
                                <span className="text-primary font-bold">{sub.precio}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Sección de Agendar y Citas */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          <Card className="border-border/50 shadow-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Agendar Cita
              </CardTitle>
              <CardDescription>Completa los datos de tu reserva</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Servicios Seleccionados</Label>
                  <div className="p-3 rounded-md bg-secondary border border-border min-h-[60px]">
                    {serviciosSeleccionados.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {serviciosSeleccionados.map((s) => (
                          <span key={s} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                            {s}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-center block">Selecciona servicios arriba</span>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="barbero" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Barbero
                  </Label>
                  <Select value={barberoSeleccionado} onValueChange={setBarberoSeleccionado}>
                    <SelectTrigger className="bg-secondary border-border">
                      <SelectValue placeholder="Selecciona un barbero" />
                    </SelectTrigger>
                    <SelectContent>
                      {barberos.map((barbero) => (
                        <SelectItem key={barbero.id} value={barbero.nombre}>
                          <div className="flex items-center gap-2">
                            <span>{barbero.imagen}</span>
                            <div className="flex flex-col">
                              <span className="font-medium">{barbero.nombre}</span>
                              {barbero.especialidad && (
                                <span className="text-xs text-muted-foreground">{barbero.especialidad}</span>
                              )}
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="fecha" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Fecha
                  </Label>
                  <Input
                    id="fecha"
                    type="date"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    className="bg-secondary border-border"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="hora" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Hora
                  </Label>
                  <Input
                    id="hora"
                    type="time"
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                    className="bg-secondary border-border"
                  />
                </div>
                
                <Button type="submit" className="w-full bg-gradient-gold hover:opacity-90 text-background font-semibold">
                  {editandoCita ? 'Actualizar Cita' : 'Confirmar Cita'}
                </Button>
                {editandoCita && (
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      setEditandoCita(null);
                      setServiciosSeleccionados([]);
                      setBarberoSeleccionado('');
                      setFecha('');
                      setHora('');
                      toast.info('Edición cancelada');
                    }}
                  >
                    Cancelar Edición
                  </Button>
                )}
              </form>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-glow">
            <CardHeader>
              <CardTitle>Tus Citas</CardTitle>
              <CardDescription>Historial de citas agendadas</CardDescription>
            </CardHeader>
            <CardContent>
              {citas.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No tienes citas agendadas
                </p>
              ) : (
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {citas.map((cita) => (
                    <div key={cita.id} className="p-4 rounded-lg bg-secondary border border-border">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-primary">{cita.servicio}</h3>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditarCita(cita)}
                            className="h-8 w-8 p-0"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleBorrarCita(cita.id)}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {cita.barbero}
                        </p>
                        <p className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {new Date(cita.fecha).toLocaleDateString('es-ES')}
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {cita.hora}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Diálogo de confirmación para eliminar cita */}
      <AlertDialog open={citaAEliminar !== null} onOpenChange={(open) => !open && setCitaAEliminar(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              ¿Estás seguro de que quieres eliminar esta cita? Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No, cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmarBorrarCita} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Sí, eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
