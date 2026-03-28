import { Router, type IRouter } from "express";
import healthRouter from "./health";
import visitorsRouter from "./visitors";
import attractionsRouter from "./attractions";
import routeSuggestionRouter from "./routeSuggestion";

const router: IRouter = Router();

router.use(healthRouter);
router.use(visitorsRouter);
router.use(attractionsRouter);
router.use(routeSuggestionRouter);

export default router;
