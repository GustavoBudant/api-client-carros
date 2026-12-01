export type Carro = {
  id: string;
  marca: string;
  modelo: string;
};

export type CarroInput = Pick<Carro, "marca" | "modelo">;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 0) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

async function request<T>(path = "", init?: RequestInit): Promise<T> {
  if (!API_URL) {
    throw new ApiError(
      "A variável NEXT_PUBLIC_API_URL não foi configurada. Defina a URL do recurso no mockapi.io (ex.: https://seu-projeto.mockapi.io/api/v1/carros).",
    );
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init?.headers,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Não foi possível conectar à API. Verifique sua conexão e a URL configurada.",
    );
  }

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new ApiError(
      details
        ? `A API respondeu ${response.status}: ${details}`
        : `A API respondeu com o status ${response.status}.`,
      response.status,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function listCarros(): Promise<Carro[]> {
  return request<Carro[]>();
}

export function createCarro(data: CarroInput): Promise<Carro> {
  return request<Carro>("", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateCarro(id: string, data: CarroInput): Promise<Carro> {
  return request<Carro>(`/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteCarro(id: string): Promise<Carro> {
  return request<Carro>(`/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Ocorreu um erro inesperado.";
}
