const BASE_URL = "http://localhost:3001";

class ApiError extends Error {
  public response: Response;
  constructor(response: Response) {
    super(`API Error: ${response.status} ${response.statusText}`);
  }
}

export const jsonServerApi = async <T>(
  url: string,
  init: RequestInit & { json?: unknown }
) => {
  const headers = init?.headers ?? {};

  if (init?.json) {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(init.json);
  }

  const result = await fetch(`${BASE_URL}${url}`, { headers, ...init });

  if (!result.ok) {
    throw new ApiError(result);
  }

  const data = (await result.json()) as Promise<T>;

  return data;
};
