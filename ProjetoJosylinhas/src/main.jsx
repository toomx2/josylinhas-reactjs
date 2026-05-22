import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

//Rota dinâmica
import Produtos from './routes/Produtos.jsx';

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Sobre from "./routes/Sobre.jsx";
import Home from "./routes/Home.jsx";
import Blog from './routes/Blog.jsx';
import Login from './routes/Login.jsx';
import PainelAdmin from './routes/PainelAdmin.jsx';
import Parcerias from './routes/Parcerias.jsx';

// Website Routes

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "sobre",
        element: <Sobre />
      },
      {
        path: "produtos/:id",
        element: <Produtos />
      },
      {
        path: "blog",
        element: <Blog />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "paineladmin",
        element: <PainelAdmin />
      },
      {
        path: "parcerias",
        element: <Parcerias />
      }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
);