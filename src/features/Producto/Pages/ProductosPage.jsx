import { useEffect, useState } from "react";
import { getProductos } from "../service/productoService";
import ProductoCard from "../components/ProductoCard";
import "./ProductosPage.css";

const ProductosPage = () => {
  const [productos, setProductos] = useState([]);

  // Se ejecuta una sola vez, cuando la página carga
  useEffect(() => {
    const cargarProductos = async () => {
      const data = await getProductos();
      setProductos(data);
    };
    cargarProductos();
  }, []);

  return (
    <div className="productos-page">
      <h2 className="titulo-pagina">Products Available</h2>
      <div className="productos-grid">
        {productos.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
};

export default ProductosPage;