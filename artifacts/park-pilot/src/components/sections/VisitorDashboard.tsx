import { useVisitors, useCheckoutVisitor } from "@/hooks/use-park-data";
import { motion, AnimatePresence } from "framer-motion";
import { Users, LogOut, Clock, Activity, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export function VisitorDashboard() {
  const { data: visitors = [], isLoading } = useVisitors();
  const { mutate: checkout, isPending: isCheckingOut } = useCheckoutVisitor();

  return (
    <section id="asistentes" className="py-24 bg-card/20 relative border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Grupo <span className="text-primary text-glow">Activo</span>
            </h2>
            <p className="text-muted-foreground">Monitoreo en tiempo real de sujetos en el complejo.</p>
          </div>
          <div className="flex items-center gap-3 bg-background/50 px-4 py-2 rounded-lg border border-border">
            <Users className="text-primary w-5 h-5" />
            <span className="font-display font-bold text-xl">{visitors.length}</span>
            <span className="text-sm text-muted-foreground uppercase">Unidades</span>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 rounded-xl bg-card animate-pulse border border-border" />
            ))}
          </div>
        ) : visitors.length === 0 ? (
          <div className="text-center py-20 bg-background/30 rounded-2xl border border-dashed border-border flex flex-col items-center">
            <Activity className="w-16 h-16 text-muted-foreground mb-4 opacity-20" />
            <h3 className="text-xl font-bold text-gray-400">Sin señales de vida</h3>
            <p className="text-muted-foreground mt-2">No hay visitantes registrados actualmente.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {visitors.map((visitor) => (
                <motion.div
                  key={visitor.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-background border-border hover:border-primary/50 transition-colors overflow-hidden group">
                    <div className="h-1 w-full bg-gradient-to-r from-primary/20 via-primary to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-display font-bold text-xl text-white group-hover:text-primary transition-colors">
                            {visitor.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {format(new Date(visitor.checkedInAt), "HH:mm 'hrs'", { locale: es })}
                          </div>
                        </div>
                        <div className="bg-card px-3 py-1 rounded-full border border-border text-primary font-bold text-sm">
                          {visitor.age} años
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {visitor.preferences.map((pref) => (
                            <span 
                              key={pref} 
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                            >
                              <Tag className="w-3 h-3" />
                              {pref}
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-border mt-auto">
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            className="w-full bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive hover:text-destructive-foreground transition-all"
                            onClick={() => checkout({ id: visitor.id })}
                            disabled={isCheckingOut}
                          >
                            <LogOut className="w-4 h-4 mr-2" />
                            Expulsar del Parque
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
