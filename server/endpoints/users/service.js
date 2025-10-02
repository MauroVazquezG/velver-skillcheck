// endpoints/users/service.js
import * as repo from "./dao.js";

export function getList({ search = "", page, limit }) {
  const q = search.toLowerCase();
  const all = repo.findMany(
    (u) =>
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q)
  );

  const total = all.length;
  const start = (page - 1) * limit;
  const items = all.slice(start, start + limit);

  return { page, limit, total, items };
}

export function create({ name, email, city }) {
  if (repo.findByEmail(email)) {
    const err = new Error("duplicate email");
    err.code = "EMAIL_EXISTS";
    throw err;
  }
  const user = { id: repo.nextId(), name, email, city, active: true };
  return repo.insert(user);
}

export function toggleActive(id) {
  const user = repo.findById(id);
  if (!user) return null;
  user.active = !user.active;
  return repo.update(user);
}
