import axios from "axios";

const API_URL = "https://api.escuelajs.co/api/v1/users";

// Trae todos los usuarios
export const getUsuarios = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data;
};