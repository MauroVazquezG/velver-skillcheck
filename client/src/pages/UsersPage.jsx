import React, { useEffect, useMemo, useState, useCallback } from "react";
import {
  useUsersQuery,
  useCreateUserMutation,
  useToggleUserMutation,
} from "@/application/users/users.service.rq";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import UsersTable from "@/presentation/components/users/UsersTable.jsx";
import UserForm from "@/presentation/components/users/UserForm.jsx";
import Modal from "@/presentation/components/common/Modal.jsx";

const LIMIT = 20;

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const debounced = useDebouncedValue(search, 300);

  const { data, isLoading, isFetching, isError, error } = useUsersQuery({
    search: debounced,
    page,
    limit: LIMIT,
  });

  const createMut = useCreateUserMutation();
  const toggleMut = useToggleUserMutation();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / LIMIT)),
    [total]
  );

  const orgCount = useMemo(
    () => items.filter((u) => u.email?.toLowerCase().endsWith(".org")).length,
    [items]
  );

  useEffect(() => {
    setPage(1);
  }, [debounced]);

  const onCreate = useCallback(
    async (payload) => {
      await createMut.mutateAsync(payload);
      setSearch("");
      setPage(1);
      setOpen(false); // cierra modal al crear
    },
    [createMut]
  );

  const onToggle = useCallback((id) => toggleMut.mutate(id), [toggleMut]);

  return (
    <div className="container my-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h3 m-0">Velver Skill-Check</h1>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>
          Nuevo usuario
        </button>
      </div>

      <div className="d-flex align-items-center gap-2 mb-3">
        <input
          className="form-control"
          style={{ maxWidth: 360 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nombre, email o ciudad…"
          aria-label="Buscar usuarios"
        />
        <span className="badge text-bg-secondary">.org: {orgCount}</span>
        {isFetching && (
          <span className="badge text-bg-info">actualizando…</span>
        )}
      </div>

      {isError ? (
        <div className="alert alert-danger" role="alert">
          Error: {String(error?.message || error)}
        </div>
      ) : isLoading ? (
        <p>Cargando...</p>
      ) : (
        <>
          <UsersTable items={items} onToggle={onToggle} />

          <div className="d-flex align-items-center justify-content-center gap-2 my-3">
            <button
              className="btn btn-outline-primary"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1 || isFetching}
              aria-label="Página anterior"
            >
              Prev
            </button>
            <span>
              {" "}
              Página {page} / {totalPages}{" "}
            </span>
            <button
              className="btn btn-outline-primary"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || isFetching}
              aria-label="Página siguiente"
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Modal con el formulario */}
      <Modal open={open} title="Nuevo usuario" onClose={() => setOpen(false)}>
        <UserForm onCreate={onCreate} isSubmitting={createMut.isPending} />
      </Modal>
    </div>
  );
}
