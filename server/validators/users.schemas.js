import { z } from "zod"; // Librería para validar/transformar datos

export const PaginateQuerySchema = z.object({
  search: z.string().optional().default(""), // texto opcional; default ""
  page: z.coerce.number().int().min(1).default(1), // convierte a número; entero ≥1; default 1
  limit: z.coerce.number().int().min(1).max(100).default(20), // entero 1..100; default 20
});

export const CreateUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"), // string ≥2
  email: z.string().email("Invalid email"), // email válido
  city: z.string().min(2, "City must be at least 2 characters"), // string ≥2
});

export const IdParamSchema = z.object({
  id: z.coerce.number().int().min(1), // convierte a número; entero ≥1
});
