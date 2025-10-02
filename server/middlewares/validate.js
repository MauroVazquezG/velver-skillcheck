export const validateQuery = (schema) => (req, res, next) => {
  const r = schema.safeParse(req.query);
  if (!r.success) return res.status(400).json({ errors: r.error.flatten() });

  req.validated ??= {};
  req.validated.query = r.data; // <- se guardara aca no en req.query por un errer que me dio
  next();
};

export const validateBody = (schema) => (req, res, next) => {
  const r = schema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ errors: r.error.flatten() });

  req.validated ??= {};
  req.validated.body = r.data;
  next();
};

export const validateParams = (schema) => (req, res, next) => {
  const r = schema.safeParse(req.params);
  if (!r.success) return res.status(400).json({ errors: r.error.flatten() });

  req.validated ??= {};
  req.validated.params = r.data;
  next();
};
