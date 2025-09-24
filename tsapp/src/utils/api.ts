export async function apiRequest(
  url: string,
  method: string,
  headers: HeadersInit,
  body?: any
) {
  const options: RequestInit = {
    method,
    headers: {
      ...headers,
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }

  return await response.json();
}
