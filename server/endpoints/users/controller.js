import handleCatchErrorAsync from "../../utils/responses&Errors/handleCatchErrorAsync.js";
import globalResponse from "../../utils/responses&Errors/globalResponse.js";
import { etagFor } from "../../utils/cache.js";
import {
  getList as getUsersListService,
  create as createUserService,
  toggleActive as toggleActiveService,
} from "./service.js";

// GET /api/users
export const getAllUsers = handleCatchErrorAsync(async (req, res) => {
  const { search, page, limit } = req.validated?.query ?? {
    search: "",
    page: 1,
    limit: 20,
  };
  const payload = getUsersListService({ search, page, limit });

  const etag = etagFor(payload);
  const inm = req.headers["if-none-match"];
  if (
    inm &&
    inm
      .split(",")
      .map((s) => s.trim())
      .includes(etag)
  )
    return res.status(304).end();

  res.setHeader("ETag", etag);
  res.setHeader("Cache-Control", "no-cache");
  return globalResponse(res, 200, payload);
});

// POST /api/users
export const createUser = handleCatchErrorAsync(async (req, res) => {
  const input = req.validated?.body ?? req.body; // ya validado por Zod
  const user = createUserService(input);
  return globalResponse(res, 201, user);
});

// PATCH /api/users/:id
export const toggleUserActive = handleCatchErrorAsync(async (req, res) => {
  const id = req.validated?.params?.id ?? Number(req.params.id);
  const user = toggleActiveService(id);
  if (!user) return globalResponse(res, 404, { error: "User not found" });
  return globalResponse(res, 200, user);
});
