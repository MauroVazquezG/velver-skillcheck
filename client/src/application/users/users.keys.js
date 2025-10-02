export const usersKeys = {
  all: ["users"],
  list: (params) => ["users", "list", params], // lista paginada con filtros
  detail: (id) => ["users", "detail", id], // si se pierde 1 usuario
};
