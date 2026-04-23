import axios from "axios";

const API = "http://localhost/backend-resep/api/resep.php";

export const getRecipes = () => axios.get(API);

export const addRecipe = (data) =>
  axios.post(API, data, {
    headers: { "Content-Type": "application/json" }
  });