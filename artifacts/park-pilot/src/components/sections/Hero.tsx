import { motion } from "framer-motion";
import { ArrowRight, Ticket } from "lucide-react";

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Futuristic Theme Park"
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(26,26,46,0.8)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm text-primary mb-4 text-sm font-medium">
            <Ticket className="w-4 h-4" />
            <span>Sistema de Acceso Neural Activado</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight">
            TU <span className="text-primary text-glow">AVENTURA</span>
            <br />
            EMPIEZA AQUÍ
          </h1>
          
          <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-300 font-sans">
            Registra a tu grupo, analiza variables vitales y permite que nuestro motor de IA 
            trace la ruta perfecta a través de las atracciones de ParkPilot.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#registro"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-none cyber-clip bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 box-glow-hover transition-all duration-300"
            >
              Iniciar Registro <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#atracciones"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-none cyber-clip border-2 border-primary/50 text-white font-bold text-lg hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              Explorar Catálogo
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-xs uppercase tracking-widest text-primary">Scroll</span>
        <div className="w-0.5 h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </div>
  );
}
