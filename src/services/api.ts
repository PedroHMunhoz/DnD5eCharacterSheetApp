import { API_BASE_URL, API_KEY } from '../config/env';

type RequestOptions = {
  path: string;
  params?: Record<string, string>;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
};

export async function apiRequest({ path, params = {}, method = 'GET' }: RequestOptions) {
  const queryString = new URLSearchParams(params).toString();
  const url = `${API_BASE_URL}${path}${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url, {
    method,
    headers: {
      'x-api-key': API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}
