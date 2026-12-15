import { Router } from "express";
import { InstituicoesController } from "./instituicoes.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { checkRole } from "../../middlewares/authorization.middleware.js";
import { validateZod } from "../../middlewares/validateZod.middleware.js";
import {
  createInstituicaoSchema,
  updateInstituicaoSchema,
  toggleAtivoSchema,
} from "./instituicoes.schema.js";

const router = Router();

router.use(authMiddleware);

router.get(
  "/",
  checkRole("ADMIN", "ADMIN_DEPPI"),
  InstituicoesController.index
);

router.get(
  "/:id",
  checkRole("ADMIN"),
  InstituicoesController.show
);

router.post(
  "/",
  checkRole("ADMIN"),
  validateZod(createInstituicaoSchema, "body"),
  InstituicoesController.create
);

router.patch(
  "/:id",
  checkRole("ADMIN"),
  validateZod(updateInstituicaoSchema, "body"),
  InstituicoesController.update
);

router.patch(
  "/:id/status",
  checkRole("ADMIN"),
  validateZod(toggleAtivoSchema, "body"),
  InstituicoesController.setAtivo
);

router.delete(
  "/:id",
  checkRole("ADMIN"),
  InstituicoesController.remove
);

export { router as InstituicoesRoutes };
