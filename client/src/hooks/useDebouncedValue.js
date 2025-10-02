// useDebouncedValue.js

// TODO: Importa los hooks necesarios de React (useState, useEffect)

// TODO: Crea un custom hook llamado useDebouncedValue
// - Debe recibir un value y un delay (por defecto 300ms)
// - Debe mantener un estado local con el valor
// - Usar useEffect para:
//   - Iniciar un timeout que actualice el estado después del delay
//   - Limpiar el timeout en cada render
// - Retornar el valor debounced

import { useEffect, useState } from "react";

/**
 * Retorna el valor "value" debounced después de "delay" ms.
 *  para evitar refetch en cada keypress (búsquedas, filtros, etc).
 */
export function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // si el delay es 0 o negativo, actualiza de inmediato
    if (delay <= 0) {
      setDebounced(value);
      return;
    }

    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // limpia el timeout en cambios/unmount
  }, [value, delay]);

  return debounced;
}
