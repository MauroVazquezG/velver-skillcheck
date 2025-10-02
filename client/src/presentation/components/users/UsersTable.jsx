// UsersTable.jsx

// TODO: Importa React y los hooks necesarios (useMemo, useCallback)

// TODO: Crea un componente UsersTable que reciba props:
// - items (lista de usuarios)
// - onToggle (función para alternar estado activo/inactivo)

// TODO: Memoriza la lista de filas con useMemo
// - Evita renders innecesarios

// TODO: Define una función handleToggle con useCallback
// - Debe llamar a onToggle con el id del usuario

// TODO: Renderiza una tabla con las siguientes columnas:
// - ID
// - Nombre
// - Email
// - Ciudad
// - Activo (mostrar "Sí" o "No")
// - Acciones (botón para alternar el estado del usuario)

import React, { useMemo, useCallback } from "react";
import PropTypes from "prop-types";

export default function UsersTable({ items = [], onToggle }) {
  const rows = useMemo(() => items, [items]);
  const handleToggle = useCallback((id) => onToggle?.(id), [onToggle]);

  if (!rows.length)
    return (
      <div className="alert alert-info" role="alert">
        No hay usuarios para mostrar.
      </div>
    );

  return (
    <div className="table-responsive border rounded bg-white">
      <table className="table table-striped table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Ciudad</th>
            <th>Activo</th>
            <th className="text-end">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.city}</td>
              <td>{u.active ? "Sí" : "No"}</td>
              <td className="text-end">
                <button
                  onClick={() => handleToggle(u.id)}
                  className="btn btn-outline-secondary btn-sm"
                >
                  Toggle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

UsersTable.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string,
      email: PropTypes.string,
      city: PropTypes.string,
      active: PropTypes.bool,
    })
  ),
  onToggle: PropTypes.func,
};
