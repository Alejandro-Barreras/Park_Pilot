import { useSuggestedRoute, useVisitors } from "@/hooks/use-park-data";
import { Map, ArrowRight, Clock, Star, Play, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function RoutePlanner() {
  const { data: route, isLoading, isFetching, refetch } = useSuggestedRoute();
  const { data: visitors = [] } = useVisitors();

  const handleGenerateRoute = () => {
    refetch();
  };

  const isRouteEmpty = !route || route.stops.length === 0;

  return (
    <section id="ruta" className="py-24 relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ruta <span className="text-primary text-glow">Calculada</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            El Algoritmo de Navegación analiza las edades y preferencias del grupo activo para 
            diseñar el recorrido óptimo, minimizando tiempos muertos.
          </p>
        </div>

        {visitors.length === 0 ? (
          <div className="text-center py-16 bg-card/30 border border-border rounded-2xl">
            <AlertCircle className="w-12 h-12 text-primary mx-auto mb-4 opacity-50" />
            <h3 className="text-xl text-white font-bold mb-2">Requiere Sujetos Activos</h3>
            <p className="text-muted-foreground">Añade visitantes al grupo para poder calcular una ruta.</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex justify-center">
              <Button 
                onClick={handleGenerateRoute} 
                disabled={isLoading || isFetching}
                size="lg"
                className="bg-primary text-primary-foreground font-bold text-lg px-8 py-6 cyber-clip hover:bg-primary/90 box-glow"
              >
                {isFetching ? (
                  <span className="flex items-center gap-2">Calculando Vectores... <span className="animate-spin text-xl">⟳</span></span>
                ) : (
                  <span className="flex items-center gap-2"><Map className="w-5 h-5" /> Iniciar Cálculo de Ruta</span>
                )}
              </Button>
            </div>

            {route && !isFetching && !isRouteEmpty && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 bg-card border border-primary/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,255,0,0.1)]"
              >
                {/* Route Header */}
                <div className="bg-background/80 p-6 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-display font-bold text-primary flex items-center gap-2">
                      <Star className="w-5 h-5 fill-primary" /> 
                      Perfil: {route.groupProfile}
                    </h3>
                    <p className="text-sm text-gray-300 mt-1">{route.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-primary/10 text-primary border border-primary/30 px-4 py-2 rounded-full whitespace-nowrap">
                    <Clock className="w-4 h-4" />
                    <span className="font-bold">Duración: {route.totalDurationMinutes} min</span>
                  </div>
                </div>

                {/* Timeline */}
                <div className="p-6 md:p-8">
                  <div className="relative border-l-2 border-border ml-4 md:ml-6 space-y-12">
                    {route.stops.map((stop, index) => (
                      <motion.div 
                        key={stop.attraction.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 md:pl-10"
                      >
                        {/* Timeline node */}
                        <div className="absolute w-8 h-8 bg-background border-2 border-primary rounded-full -left-[17px] top-0 flex items-center justify-center box-glow text-primary font-bold text-sm">
                          {stop.order}
                        </div>

                        <div className="bg-background/50 border border-border p-5 rounded-xl hover:border-primary/50 transition-colors group">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                            <div>
                              <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors flex items-center gap-2">
                                {stop.attraction.name}
                                <span className="text-2xl">{stop.attraction.icon}</span>
                              </h4>
                              <p className="text-sm text-muted-foreground mt-2">
                                <span className="font-bold text-gray-300">Análisis:</span> {stop.reason}
                              </p>
                            </div>
                            
                            <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
                              <span className="text-xs font-medium bg-muted px-2 py-1 rounded text-gray-300">
                                {stop.attraction.category}
                              </span>
                              <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {stop.attraction.durationMinutes} min
                              </span>
                            </div>
                          </div>
                        </div>

                        {index < route.stops.length - 1 && (
                          <div className="absolute left-8 -bottom-8 text-primary/50 flex flex-col items-center">
                            <ArrowRight className="w-4 h-4 rotate-90" />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-primary/5 p-4 border-t border-primary/20 text-center flex justify-center">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2">
                    <Play className="w-4 h-4" /> Iniciar Recorrido
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
