import axios from "axios";

const BASE_URL = "https://gameinfo.albiononline.com/api/gameinfo";

const api = axios.create({
  timeout: 60000,
  baseURL: BASE_URL,
});

export default async function request<T = any>(config: any) {
  if (config.method === "GET") {
    config.data = "";
  }

  config.baseURL = config.customUrl;

  return await api.request<T>(config);
}
