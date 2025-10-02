// data.js

// TODO: Define un arreglo USERS con datos en memoria para pruebas
// - Debe tener 120 usuarios generados automáticamente
// - Cada usuario debe incluir:
//   - id (numérico incremental)
//   - name (ejemplo: "User 1")
//   - email (algunos terminados en .org, otros en .com)
//   - city (ejemplo: "Monterrey", "CDMX", "Guadalajara", "León")
//   - active (booleano, alternando entre true/false)

/* Ciudades disponibles (se rotan en orden) */
const CITIES = ["Monterrey", "CDMX", "Guadalajara", "León"];

/* Mezcla simple de dominios: cada 3er usuario usa .org, el resto .com */
function domainFor(id) {
  return id % 3 === 0 ? "org" : "com";
}

/* Alterna true/false: impares activos, pares inactivos */
function activeFor(id) {
  return id % 2 === 1;
}

/*Rota ciudades: 1→Monterrey, 2→CDMX, 3→Guadalajara, 4→León, 5→Monterrey, ... */
function cityFor(index) {
  return CITIES[index % CITIES.length];
}

/**
 * Genera usuarios de forma predecible.
 * @param {number} count - cantidad de usuarios a generar
 * @returns {{id:number, name:string, email:string, city:string, active:boolean}[]}
 */
function createUsers(count) {
  const list = [];

  for (let id = 1; id <= count; id++) {
    const name = `User ${id}`;
    const email = `user${id}@example.${domainFor(id)}`;
    const city = cityFor(id - 1);
    const active = activeFor(id);

    list.push({ id, name, email, city, active });
  }

  return list;
}

/* Exporta los 120 usuarios en memoria */
export const USERS = createUsers(120);
