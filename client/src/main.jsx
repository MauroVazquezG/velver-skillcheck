// src/main.jsx

// TODO: Importa React y createRoot desde 'react-dom/client'

// TODO: Importa QueryClient y QueryClientProvider desde '@tanstack/react-query'

// TODO: Importa el componente App

// TODO: Importa los estilos globales (styles.css)

// TODO: Crea una instancia de QueryClient

// TODO: Renderiza la aplicación en el elemento con id 'root'
// - Debe envolver <App /> dentro de <QueryClientProvider client={qc}>

import React from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from "@/infrastructure/config/queryClient";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);
