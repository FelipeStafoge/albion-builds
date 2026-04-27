import { useQuery } from "@tanstack/react-query";

type QueryWrapperOptions<TData> = {
  queryKey: unknown[];
  queryFn: () => Promise<TData>;

  enabled?: boolean;
  staleTime?: number;
  refetchOnWindowFocus?: boolean;
};

export function useQueryWrapper<TData = unknown>(
  options: QueryWrapperOptions<TData>,
) {
  return useQuery({
    queryKey: options.queryKey,
    queryFn: options.queryFn,

    enabled: options.enabled ?? true,
    staleTime: options.staleTime ?? 1000 * 60 * 5,
    refetchOnWindowFocus: options.refetchOnWindowFocus ?? false,
  });
}
