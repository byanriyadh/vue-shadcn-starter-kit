import { apiFetch } from "@/lib/api";

export function useResourceService(resource: string) {
  return {
    get(params?: any) {
      return apiFetch<any>(`/${resource}`, { query: params });
    },
    getById(id: string) {
      return apiFetch<any>(`/${resource}/${id}`);
    },
    getWidget() {
      return apiFetch<any>(`/widget/${resource}`);
    },
    post(payload: any) {
      return apiFetch<any>(`/${resource}`, {
        method: "POST",
        body: payload,
      });
    },
    put(id: string, payload: any) {
      return apiFetch<any>(`/${resource}/${id}`, {
        method: "PUT",
        body: payload,
      });
    },
    patch(id: string, payload: any) {
      return apiFetch<any>(`/${resource}/${id}`, {
        method: "PATCH",
        body: payload,
      });
    },
    delete(id: string) {
      return apiFetch<any>(`/${resource}/${id}`, {
        method: "DELETE",
      });
    },
  };
}
