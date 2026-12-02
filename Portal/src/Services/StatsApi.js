import api from "./Api";

export const GetStats = async () => {
  const response = await api.get("/stats");
  return response.data;
};