const UsuarioCard = ({ usuario }) => {
  return (
    <div className="usuario-card">
      <img
        src={usuario.avatar}
        alt={usuario.name}
        className="usuario-avatar"
      />
      <div className="usuario-info">
        <h4 className="usuario-nombre">{usuario.name}</h4>
        <p className="usuario-email">{usuario.email}</p>
      </div>
    </div>
  );
};

export default UsuarioCard;