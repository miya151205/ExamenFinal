import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductoUnico } from "../service/productoService";
import "./DetalleProductoPage.css";


const DetalleProductoPage = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [imagenActiva, setImagenActiva] = useState("");

  useEffect(() => {
    const cargarProducto = async () => {
      const data = await getProductoUnico(id);
      setProducto(data);
      setImagenActiva(data.images[0]);
    };
    cargarProducto();
  }, [id]);

  if (!producto) {
    return <p>Cargando producto...</p>;
  }

  return (
    <div className="detalle-page">
      <div className="galeria">
        {producto.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`miniatura-${index}`}
            className={`miniatura ${img === imagenActiva ? "activa" : ""}`}
            onClick={() => setImagenActiva(img)}
          />
        ))}
      </div>

      <div className="imagen-principal">
        <img src={imagenActiva} alt={producto.title} />
      </div>

      <div className="detalle-info">
        <p className="etiqueta">Nuevo</p>
        <h2>{producto.title}</h2>
        <span className="categoria">{producto.category.name}</span>
        <h1 className="precio">${producto.price}</h1>
        <p className="envio">Envío gratis</p>
        <hr />
        <h4>Acerca de este producto</h4>
        <p className="descripcion">{producto.description}</p>
        <button className="btn-comprar">Comprar ahora</button>
        <button className="btn-carrito">Agregar al carrito</button>
      </div>
      

      
      <div className= "descripcion-footer">

        <hr></hr>
        <h4>Descripción:</h4>
        <p> {producto.description}</p>
       </div>
       
    </div>

    
  );
};

export default DetalleProductoPage;