import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProductosPage from "./features/producto/pages/ProductosPage";
import DetalleProductoPage from "./features/producto/pages/DetalleProductoPage";
import UsuariosPage from "./features/usuarios/pages/UsuariosPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <span className="menu-icono">☰</span>
        <span className="navbar-titulo">0192605 - Keiner Durán | 0192662 Miryian Cristancho</span>
      </header>

      <div className="contenido">
        <aside className="sidebar">
          <Link to="/" className="sidebar-link">Product</Link>
          <Link to="/usuarios" className="sidebar-link">Users</Link>
        </aside>

        <main className="main-area">
          <Routes>
            <Route path="/" element={<ProductosPage />} />
            <Route path="/producto/:id" element={<DetalleProductoPage />} />
            <Route path="/usuarios" element={<UsuariosPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;