import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UserPlus, ShieldAlert } from "lucide-react";
import { useRegisterNewVisitor } from "@/hooks/use-park-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";

const PREFERENCES = [
  { id: "Adrenalina", label: "Adrenalina" },
  { id: "Familiar", label: "Familiar" },
  { id: "Acuático", label: "Acuático" },
  { id: "Shows", label: "Shows" },
  { id: "Infantil", label: "Infantil" },
  { id: "Aventura", label: "Aventura" },
] as const;

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  age: z.coerce.number().min(1, "La edad es requerida.").max(120, "Edad inválida."),
  preferences: z.array(z.string()).min(1, "Selecciona al menos una preferencia."),
});

export function Registration() {
  const { mutate: registerVisitor, isPending } = useRegisterNewVisitor();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: undefined,
      preferences: [],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    registerVisitor(
      { data: values },
      {
        onSuccess: () => {
          form.reset();
        }
      }
    );
  }

  return (
    <section id="registro" className="py-24 relative">
      <div className="absolute inset-0 bg-[url('/images/pattern-overlay.png')] opacity-5 mix-blend-overlay pointer-events-none" />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Añadir <span className="text-primary text-glow">Sujeto</span>
            </h2>
            <p className="text-muted-foreground">Ingresa los datos del visitante para calibrar el algoritmo de sugerencias.</p>
          </div>

          <Card className="bg-card/50 backdrop-blur-lg border-primary/20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-primary to-transparent" />
            
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-display">
                <UserPlus className="text-primary w-5 h-5" />
                Terminal de Registro
              </CardTitle>
              <CardDescription>Escaneo de perfil biométrico y preferencias de entretenimiento.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Identificador (Nombre)</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Ej. Alex Vance" 
                              {...field} 
                              className="bg-background/50 border-border focus-visible:ring-primary focus-visible:border-primary text-white"
                            />
                          </FormControl>
                          <FormMessage className="text-destructive" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Ciclos Solares (Edad)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="Ej. 28" 
                              {...field} 
                              className="bg-background/50 border-border focus-visible:ring-primary focus-visible:border-primary text-white"
                            />
                          </FormControl>
                          <FormMessage className="text-destructive" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="preferences"
                    render={() => (
                      <FormItem>
                        <div className="mb-4">
                          <FormLabel className="text-base text-gray-300">Parámetros de Estímulo</FormLabel>
                          <FormDescription>
                            Selecciona los tipos de atracciones deseados.
                          </FormDescription>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {PREFERENCES.map((item) => (
                            <FormField
                              key={item.id}
                              control={form.control}
                              name="preferences"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-border bg-background/30 p-4 hover:border-primary/50 transition-colors cursor-pointer"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, item.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== item.id
                                                )
                                              )
                                        }}
                                        className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground border-primary/50"
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal cursor-pointer w-full text-gray-200">
                                      {item.label}
                                    </FormLabel>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage className="text-destructive" />
                      </FormItem>
                    )}
                  />

                  <div className="pt-4 flex items-center justify-between border-t border-border">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ShieldAlert className="w-4 h-4" />
                      Datos encriptados
                    </div>
                    <Button 
                      type="submit" 
                      disabled={isPending}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold cyber-clip px-8 rounded-none box-glow-hover transition-all"
                    >
                      {isPending ? "Procesando..." : "Inicializar Sujeto"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
