import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { http } from "@/infrastructure/http/fetchClient";
import { usersKeys } from "./users.keys";

const api = {
  list: ({ search = "", page = 1, limit = 20 } = {}) => {
    const qs = new URLSearchParams({
      search,
      page: String(page),
      limit: String(limit),
    }).toString();
    return http(`/users?${qs}`);
  },
  create: ({ name, email, city }) =>
    http("/users", { method: "POST", body: { name, email, city } }),
  toggle: (id) => http(`/users/${id}`, { method: "PATCH" }),
};

export function useUsersQuery(params, options) {
  return useQuery({
    queryKey: usersKeys.list(params),
    queryFn: () => api.list(params),
    keepPreviousData: true,
    staleTime: 5000,
    gcTime: 300_000,
    ...options,
  });
}

export function useCreateUserMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.create,
    onSuccess: () => {
      // refresca todas las listas de usuarios
      qc.invalidateQueries({ queryKey: usersKeys.all, exact: false });
    },
  });
}

export function useToggleUserMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: api.toggle,

    // --- Optimistic Update ---
    onMutate: async (id) => {
      // 1) Cancelar fetches en curso para evitar sobrescribir caché
      await qc.cancelQueries({ queryKey: usersKeys.all, exact: false });

      // 2) Tomar snapshot previo de todas las listas
      const queries = qc.getQueriesData({ queryKey: usersKeys.all });
      const previous = queries.map(([key, data]) => [key, data]);

      // 3) Actualizar cada lista paginada en caché
      queries.forEach(([key, data]) => {
        // esperamos claves del tipo ['users','list', {search,page,limit}]
        if (!Array.isArray(key) || key[0] !== "users" || key[1] !== "list")
          return;
        if (!data?.items) return;

        const next = {
          ...data,
          items: data.items.map((u) =>
            u.id === id ? { ...u, active: !u.active } : u
          ),
        };
        qc.setQueryData(key, next);
      });

      // 4) Devolver contexto para poder hacer rollback si falla
      return { previous };
    },

    // Si falla, restaurar snapshot
    onError: (_err, _id, ctx) => {
      ctx?.previous?.forEach(([key, data]) => qc.setQueryData(key, data));
    },

    // Siempre, al final, revalidar para quedar 100% en sync
    onSettled: (_data, _err, id) => {
      qc.invalidateQueries({ queryKey: usersKeys.all, exact: false });
      qc.invalidateQueries({ queryKey: usersKeys.detail(id) });
    },
  });
}
