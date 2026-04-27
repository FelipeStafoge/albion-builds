import request from "../../utils/request";
import { useQueryWrapper } from "../../hooks/useQueryWrapper";

export type AlbionSearchParams = {
  q?: string;
};

export const getAlbionItems = async (params?: { q?: string }) => {
  try {
    const { data } = await request({
      url: `/albion/search`,
      method: "GET",
      customUrl: "http://localhost:3001",
      params,
    });

    console.log("✅ DATA BACK:", data);

    return data;
  } catch (err) {
    console.error("❌ ERRO REAL:", err);
    throw err; // MUITO IMPORTANTE
  }
};

export function useAlbionItems(params?: AlbionSearchParams) {
  return useQueryWrapper<any[]>({
    queryKey: ["albion-items", params?.q],
    queryFn: () => {
      console.log("🔥 QUERY EXECUTANDO");
      return getAlbionItems(params);
    },
    enabled: true,
  });
}
