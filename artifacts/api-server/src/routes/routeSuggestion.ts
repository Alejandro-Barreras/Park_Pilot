import { Router, type IRouter } from "express";
import { db, visitorsTable, attractionsTable } from "@workspace/db";
import { GetSuggestedRouteResponse } from "@workspace/api-zod";

const router: IRouter = Router();

interface Attraction {
  id: number;
  name: string;
  description: string;
  category: string;
  minAge: number;
  thrillLevel: string;
  durationMinutes: number;
  icon: string;
}

function scoreAttraction(attraction: Attraction, groupMinAge: number, preferenceMap: Record<string, number>, totalVisitors: number): number {
  let score = 0;

  if (attraction.minAge > groupMinAge) return -1;

  const catPref = preferenceMap[attraction.category] ?? 0;
  score += catPref * 10;

  const thrillScores: Record<string, number> = {
    Extremo: 4,
    Alto: 3,
    Medio: 2,
    Bajo: 1,
    Ninguno: 0,
  };

  const hasKids = groupMinAge < 8;
  const hasYoungKids = groupMinAge < 5;

  if (hasYoungKids && (thrillScores[attraction.thrillLevel] ?? 0) > 1) {
    score -= 5;
  } else if (hasKids && (thrillScores[attraction.thrillLevel] ?? 0) > 3) {
    score -= 3;
  }

  if (totalVisitors > 4 && attraction.category === "Familiar") {
    score += 5;
  }

  score += (thrillScores[attraction.thrillLevel] ?? 0);

  return score;
}

function getReason(attraction: Attraction, preferences: string[], groupMinAge: number, groupProfile: string): string {
  const reasons: string[] = [];

  if (preferences.includes(attraction.category)) {
    reasons.push(`Coincide con la preferencia de tu grupo: ${attraction.category}`);
  }

  if (attraction.minAge === 0) {
    reasons.push("Apta para todos los integrantes del grupo");
  } else if (attraction.minAge <= groupMinAge) {
    reasons.push(`Recomendada a partir de ${attraction.minAge} años`);
  }

  if (attraction.thrillLevel === "Extremo" && !preferences.includes("Infantil")) {
    reasons.push("¡Máxima emoción garantizada!");
  }

  if (attraction.thrillLevel === "Ninguno" || attraction.thrillLevel === "Bajo") {
    reasons.push("Perfecta para disfrutar en familia sin restricciones");
  }

  if (reasons.length === 0) {
    reasons.push("Seleccionada para complementar tu experiencia en el parque");
  }

  return reasons[0];
}

router.get("/routes/suggest", async (_req, res) => {
  const visitors = await db.select().from(visitorsTable);
  const attractions = await db.select().from(attractionsTable);

  if (visitors.length === 0) {
    res.json(
      GetSuggestedRouteResponse.parse({
        stops: [],
        totalDurationMinutes: 0,
        summary: "Registra visitantes para obtener una ruta personalizada.",
        groupProfile: "Sin visitantes",
      })
    );
    return;
  }

  const ages = visitors.map((v) => v.age);
  const groupMinAge = Math.min(...ages);
  const groupMaxAge = Math.max(...ages);
  const totalVisitors = visitors.length;

  const allPreferences = visitors.flatMap((v) => v.preferences ?? []);
  const preferenceMap: Record<string, number> = {};
  for (const pref of allPreferences) {
    preferenceMap[pref] = (preferenceMap[pref] ?? 0) + 1;
  }

  const topPreferences = Object.entries(preferenceMap)
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k);

  const categoryCounts: Record<string, number> = {};
  const mappings: Record<string, string> = {
    Adrenalina: "Adrenalina",
    Familiar: "Familiar",
    Acuático: "Acuático",
    Shows: "Shows",
    Infantil: "Infantil",
    Aventura: "Aventura",
  };

  for (const pref of allPreferences) {
    const cat = mappings[pref] ?? pref;
    categoryCounts[cat] = (categoryCounts[cat] ?? 0) + 1;
  }

  const scoredAttractions = attractions
    .map((a) => ({
      attraction: a,
      score: scoreAttraction(a, groupMinAge, categoryCounts, totalVisitors),
    }))
    .filter((x) => x.score >= 0)
    .sort((a, b) => b.score - a.score);

  const selectedAttractions = scoredAttractions.slice(0, Math.min(6, scoredAttractions.length));

  const orderedStops = selectedAttractions.sort((a, b) => {
    const order: Record<string, number> = { Shows: 0, Familiar: 1, Infantil: 2, Acuático: 3, Aventura: 4, Adrenalina: 5 };
    return (order[a.attraction.category] ?? 3) - (order[b.attraction.category] ?? 3);
  });

  const stops = orderedStops.map((item, index) => ({
    order: index + 1,
    attraction: item.attraction,
    reason: getReason(item.attraction, topPreferences, groupMinAge, ""),
  }));

  const totalDuration = stops.reduce((sum, s) => sum + s.attraction.durationMinutes, 0);

  let groupProfile = "";
  if (groupMinAge < 5) {
    groupProfile = "Grupo con niños pequeños";
  } else if (groupMinAge < 12) {
    groupProfile = "Grupo familiar con niños";
  } else if (groupMinAge >= 12 && groupMaxAge < 18) {
    groupProfile = "Grupo de jóvenes";
  } else if (groupMinAge >= 18 && totalVisitors <= 2) {
    groupProfile = "Pareja de adultos";
  } else {
    groupProfile = "Grupo mixto de adultos";
  }

  if (topPreferences.length > 0) {
    groupProfile += ` — prefiere ${topPreferences.slice(0, 2).join(" y ")}`;
  }

  const summary = `Ruta optimizada para ${totalVisitors} visitante${totalVisitors > 1 ? "s" : ""} con ${stops.length} atracciones. Duración estimada: ${totalDuration} minutos.`;

  const responseData = GetSuggestedRouteResponse.parse({
    stops,
    totalDurationMinutes: totalDuration,
    summary,
    groupProfile,
  });

  res.json(responseData);
});

export default router;
