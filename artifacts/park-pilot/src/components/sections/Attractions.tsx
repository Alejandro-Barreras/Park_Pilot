import { useAttractions } from "@/hooks/use-park-data";
import { Activity, Clock, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Attractions() {
  const { data: attractions = [], isLoading } = useAttractions();

  return (
    <section id="atracciones" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Catálogo de <span className="text-primary text-glow">Instalaciones</span>
          </h2>
          <p className="text-muted-foreground">Base de datos completa de las atracciones operativas en el complejo.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-64 bg-card animate-pulse rounded-xl border border-border" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {attractions.map((attr) => (
              <div 
                key={attr.id} 
                className="group relative bg-card rounded-xl border border-border p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,255,0,0.05)] flex flex-col h-full overflow-hidden"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl bg-background w-12 h-12 rounded-lg flex items-center justify-center border border-border group-hover:border-primary/50 transition-colors">
                    {attr.icon}
                  </div>
                  <Badge variant="outline" className="bg-background text-gray-300 border-border">
                    {attr.category}
                  </Badge>
                </div>
                
                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {attr.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow">
                  {attr.description}
                </p>
                
                <div className="grid grid-cols-2 gap-2 text-xs pt-4 border-t border-border">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-500 flex items-center gap-1"><Activity className="w-3 h-3"/> Nivel</span>
                    <span className="font-bold text-gray-300">{attr.thrillLevel}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-500 flex items-center gap-1"><ShieldAlert className="w-3 h-3"/> Edad Min.</span>
                    <span className="font-bold text-gray-300">{attr.minAge} años</span>
                  </div>
                  <div className="flex flex-col gap-1 col-span-2 mt-2">
                    <span className="text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3"/> Duración</span>
                    <span className="font-bold text-primary">{attr.durationMinutes} minutos</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
