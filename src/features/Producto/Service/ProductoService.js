import axios from "axios";

const API_URL = "https://api.escuelajs.co/api/v1/products";

// Trae todos los productos
export const getProductos = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data;
};

// Trae un producto por su id
export const getProductoUnico = async (id) => {
  const respuesta = await axios.get(API_URL + "/" + id);
  return respuesta.data;
};