import { Link } from "react-router-dom";

const ProductoCard = ({ producto }) => {
  return (
    <Link to={`/producto/${producto.id}`} className="producto-card">
      <img
        src={producto.images[0]}
        alt={producto.title}
        className="producto-img"
      />
      <div className="producto-info">
        <h3 className="producto-titulo">{producto.title}</h3>
        <p className="producto-descripcion">{producto.description}</p>
        <p className="producto-precio">${producto.price}</p>
      </div>
    </Link>
  );
};

export default ProductoCard;