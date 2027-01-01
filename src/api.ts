export type Customer = { id: string; name: string; account: string; neighborhood: string; last: string };
export type Template = { id: string; name: string; use: string; edited: string; status: "Ready" | "Draft"; body: string };
export type Reference = { id: string; topic: string; value: string; source: string; review: string };

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`/api${path}`);
  if (!response.ok) {
    throw new Error(`API ${path} returned ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export const api = {
  customers: () => get<Customer[]>("/customers"),
  templates: () => get<Template[]>("/templates"),
  references: () => get<Reference[]>("/reference"),
};
