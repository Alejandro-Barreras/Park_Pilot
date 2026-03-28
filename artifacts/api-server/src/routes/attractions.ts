import { Router, type IRouter } from "express";
import { db, attractionsTable } from "@workspace/db";
import { GetAttractionsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const SEED_ATTRACTIONS = [
  {
    name: "Montaña Rusa Infernal",
    description: "La atracción más veloz del parque con loopings y giros a 120 km/h.",
    category: "Adrenalina",
    minAge: 12,
    thrillLevel: "Extremo",
    durationMinutes: 5,
    icon: "🎢",
  },
  {
    name: "Río Salvaje",
    description: "Un emocionante recorrido en balsa por rápidos y cascadas.",
    category: "Acuático",
    minAge: 8,
    thrillLevel: "Alto",
    durationMinutes: 10,
    icon: "🌊",
  },
  {
    name: "Casa del Terror",
    description: "Laberinto de horror lleno de sustos y efectos especiales.",
    category: "Adrenalina",
    minAge: 14,
    thrillLevel: "Extremo",
    durationMinutes: 15,
    icon: "👻",
  },
  {
    name: "Tiovivo Mágico",
    description: "El clásico carrusel familiar con caballos de colores y música.",
    category: "Infantil",
    minAge: 0,
    thrillLevel: "Bajo",
    durationMinutes: 5,
    icon: "🎠",
  },
  {
    name: "Show de Acrobacias",
    description: "Espectáculo acrobático de 30 minutos con artistas internacionales.",
    category: "Shows",
    minAge: 0,
    thrillLevel: "Ninguno",
    durationMinutes: 30,
    icon: "🎭",
  },
  {
    name: "Tobogán Tsunami",
    description: "El tobogán de agua más alto del parque, ¡prepárate para mojarte!",
    category: "Acuático",
    minAge: 10,
    thrillLevel: "Alto",
    durationMinutes: 3,
    icon: "💦",
  },
  {
    name: "Safari en Jeep",
    description: "Aventura off-road por el circuito de tierra con giros y baches.",
    category: "Aventura",
    minAge: 7,
    thrillLevel: "Medio",
    durationMinutes: 12,
    icon: "🚙",
  },
  {
    name: "Torre de la Caída Libre",
    description: "Sube 60 metros y cae en picado en segundos, ¡adrenalina pura!",
    category: "Adrenalina",
    minAge: 12,
    thrillLevel: "Extremo",
    durationMinutes: 4,
    icon: "⬇️",
  },
  {
    name: "Mundo Submarino",
    description: "Túnel acuático con tiburones, rayas y miles de peces tropicales.",
    category: "Familiar",
    minAge: 0,
    thrillLevel: "Ninguno",
    durationMinutes: 20,
    icon: "🐠",
  },
  {
    name: "Noria Panorámica",
    description: "Rueda gigante con vistas espectaculares del parque y sus alrededores.",
    category: "Familiar",
    minAge: 0,
    thrillLevel: "Bajo",
    durationMinutes: 8,
    icon: "🎡",
  },
  {
    name: "Mini Karts",
    description: "Pista de kartings para los más pequeños con coches seguros y divertidos.",
    category: "Infantil",
    minAge: 4,
    thrillLevel: "Bajo",
    durationMinutes: 8,
    icon: "🏎️",
  },
  {
    name: "Show de Magia",
    description: "Ilusionista de fama internacional con trucos increíbles para toda la familia.",
    category: "Shows",
    minAge: 0,
    thrillLevel: "Ninguno",
    durationMinutes: 25,
    icon: "🪄",
  },
];

async function seedAttractions() {
  const existing = await db.select().from(attractionsTable);
  if (existing.length === 0) {
    await db.insert(attractionsTable).values(SEED_ATTRACTIONS);
  }
}

router.get("/attractions", async (_req, res) => {
  await seedAttractions();
  const attractions = await db.select().from(attractionsTable).orderBy(attractionsTable.id);
  const data = GetAttractionsResponse.parse(attractions);
  res.json(data);
});

export default router;
