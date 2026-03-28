import { Router, type IRouter } from "express";
import { db, visitorsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { RegisterVisitorBody, GetVisitorsResponse, RemoveVisitorResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/visitors", async (_req, res) => {
  const visitors = await db.select().from(visitorsTable).orderBy(visitorsTable.checkedInAt);
  const data = GetVisitorsResponse.parse(
    visitors.map((v) => ({
      id: v.id,
      name: v.name,
      age: v.age,
      preferences: v.preferences ?? [],
      checkedInAt: v.checkedInAt.toISOString(),
    }))
  );
  res.json(data);
});

router.post("/visitors", async (req, res) => {
  const body = RegisterVisitorBody.parse(req.body);
  const [visitor] = await db
    .insert(visitorsTable)
    .values({
      name: body.name,
      age: body.age,
      preferences: body.preferences,
    })
    .returning();
  res.status(201).json({
    id: visitor.id,
    name: visitor.name,
    age: visitor.age,
    preferences: visitor.preferences ?? [],
    checkedInAt: visitor.checkedInAt.toISOString(),
  });
});

router.delete("/visitors/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const [deleted] = await db.delete(visitorsTable).where(eq(visitorsTable.id, id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Visitor not found" });
    return;
  }
  const data = RemoveVisitorResponse.parse({
    id: deleted.id,
    name: deleted.name,
    age: deleted.age,
    preferences: deleted.preferences ?? [],
    checkedInAt: deleted.checkedInAt.toISOString(),
  });
  res.json(data);
});

export default router;
