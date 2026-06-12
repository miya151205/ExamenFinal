import { useEffect, useState } from "react";
import { getUsuarios } from "../service/usuarioService";
import UsuarioCard from "../components/UsuarioCard";
import "./UsuariosPage.css";

const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const cargarUsuarios = async () => {
      const data = await getUsuarios();
      setUsuarios(data);
    };
    cargarUsuarios();
  }, []);

  return (
    <div className="usuarios-page">
      <h2 className="titulo-pagina">Users Available</h2>
      <div className="usuarios-grid">
        {usuarios.map((usuario) => (
          <UsuarioCard key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </div>
  );
};

export default UsuariosPage;