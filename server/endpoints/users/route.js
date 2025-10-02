// endpoints/users/route.js
import express from "express";
import {
  validateQuery,
  validateBody,
  validateParams,
} from "../../middlewares/validate.js";
import {
  PaginateQuerySchema,
  CreateUserSchema,
  IdParamSchema,
} from "../../validators/users.schemas.js";
import { getAllUsers, createUser, toggleUserActive } from "./controller.js";

const router = express.Router();

router.get("/", validateQuery(PaginateQuerySchema), getAllUsers);
router.post("/", validateBody(CreateUserSchema), createUser);
router.patch("/:id", validateParams(IdParamSchema), toggleUserActive);

export default router;
