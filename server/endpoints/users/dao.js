import { USERS } from "../../data.js";

/** Devuelve todos los usuarios que cumplan el predicado (o todos si no se pasa). */
export function findMany(predicate = () => true) {
  return USERS.filter(predicate);
}

/** Busca un usuario por id. */
export function findById(id) {
  return USERS.find((u) => u.id === id);
}

/** Busca un usuario por email (case-insensitive). */
export function findByEmail(email) {
  if (!email) return undefined;
  const target = email.toLowerCase();
  return USERS.find((u) => u.email.toLowerCase() === target);
}

/** Calcula el próximo id incremental. */
export function nextId() {
  return USERS.reduce((max, u) => Math.max(max, u.id), 0) + 1;
}

/** Inserta un usuario en el arreglo (mutación controlada). */
export function insert(user) {
  USERS.push(user);
  return user;
}

/** Actualiza un usuario existente; devuelve el actualizado o null si no existe. */
export function update(user) {
  const idx = USERS.findIndex((u) => u.id === user.id);
  if (idx === -1) return null;
  USERS[idx] = user;
  return user;
}

// (Opcional) Eliminar por id
// export function removeById(id) {
//   const idx = USERS.findIndex(u => u.id === id);
//   if (idx === -1) return false;
//   USERS.splice(idx, 1);
//   return true;
// }
