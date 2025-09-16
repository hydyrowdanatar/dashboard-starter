/* eslint-disable @typescript-eslint/no-explicit-any */


import { TOKEN_HEADER } from '~shared/utils/constant';

const BASE_URL = import.meta.env.VITE_API_URL;

class ApiFetcher {
  private prefix: string;

  constructor(prefix: string) {
    this.prefix = prefix;
  }

  private getAccessToken(): string | null {
    const token = localStorage.getItem(TOKEN_HEADER);
    return token;
  }

  private async request<T>(endpoint: string, options: RequestInit): Promise<T> {
    const url = `${this.prefix}${endpoint}`;
    const accessToken = this.getAccessToken();

    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      let errorMessage = `HTTP error! Status: ${response.status}`;

      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage = errorData.message;
        }
      } catch {
        // ignore JSON parsing errors
      }

      // Only redirect for auth errors
      if (response.status === 401 || response.status === 403) {
        if (window.location.pathname !== '/login') {
          localStorage.removeItem(TOKEN_HEADER);
          window.location.href = '/login';
        }
      }

      throw new Error(errorMessage);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data: T = await response.json();
      return data;
    } else {
      return response as unknown as T;
    }
  }

  // GET request
  public async get<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  // POST request
  public async post<T>(
    endpoint: string,
    body: any,
    options: RequestInit = {},
  ): Promise<T> {
    const isFormData = body instanceof FormData;

    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      headers: isFormData
        ? { ...options.headers }
        : { 'Content-Type': 'application/json', ...options.headers },
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  // PUT request
  public async put<T>(
    endpoint: string,
    body: any,
    options: RequestInit = {},
  ): Promise<T> {
    const isFormData = body instanceof FormData;

    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      headers: isFormData
        ? options.headers
        : { 'Content-Type': 'application/json', ...options.headers },

      body: isFormData ? body : JSON.stringify(body),
    });
  }

  // PATCH request
  public async patch<T>(
    endpoint: string,
    body: any,
    options: RequestInit = {},
  ): Promise<T> {
    const isFormData = body instanceof FormData;

    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      headers: isFormData
        ? { ...options.headers }
        : { 'Content-Type': 'application/json', ...options.headers },
      body: isFormData ? body : JSON.stringify(body),
    });
  }

  // DELETE request
  public async delete<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

export const api = new ApiFetcher(BASE_URL ? BASE_URL : '');

export default ApiFetcher;
