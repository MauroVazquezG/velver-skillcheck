// cache.js

// TODO: Importa el módulo 'crypto'

// TODO: Crea una función etagFor(obj)
// - Recibir un objeto
// - Convertirlo a string (JSON.stringify)
// - Generar un hash (por ejemplo sha1) a partir del string
// - Retornar el hash en formato de ETag débil (prefijo W/)

import crypto from "crypto";

export function etagFor(obj) {
  const json = JSON.stringify(obj);
  const hash = crypto.createHash("sha1").update(json).digest("base64");
  return `W/"${hash}"`;
}
