import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import axios, { isAxiosError } from 'axios'

export class HttpError extends Error {
  private readonly __type = 'http'
  public readonly summary: string

  constructor(summary: string) {
    super(summary)
    this.name = 'HttpError'
    this.summary = summary
  }
}

interface HttpRequestConfig extends AxiosRequestConfig {
  /**
   * If true if request failed with 401 status code it won't try to refresh token
   */
  ignoreRefresh?: boolean
}

class HttpClient {
  private instance: AxiosInstance

  private token: string | null = null
  private refresh: (() => Promise<void>) | null = null

  private isRefreshing = false
  private failedQueue: {
    resolve: (token: string) => void
    reject: (error: unknown) => void
  }[] = []

  constructor() {
    this.instance = axios.create({
      baseURL: import.meta.env.VITE_API_URL,
    })
    this.instance.interceptors.request.use(this.authInterceptor.bind(this))
    this.instance.interceptors.response.use(null, this.refreshTokenInterceptor.bind(this))
  }

  private processQueue(error: unknown, token: string | null) {
    this.failedQueue.forEach((promise) => {
      if (error) {
        promise.reject(error)
      }
      else {
        promise.resolve(token!)
      }
    })
    this.failedQueue = []
  }

  private async refreshTokenInterceptor(error: AxiosError) {
    const originalRequest = error.config as HttpRequestConfig & { _retry?: boolean }
    const canRefresh = !originalRequest.ignoreRefresh && error.response?.status === 401 && !originalRequest._retry

    if (canRefresh) {
      if (this.isRefreshing) {
        return new Promise((resolve, reject) => {
          this.failedQueue.push({
            resolve: (token) => {
              originalRequest.headers!.Authorization = `Bearer ${token}`

              resolve(this.instance.request(originalRequest))
            },
            reject,
          })
        })
      }

      originalRequest._retry = true
      this.isRefreshing = true

      try {
        await this.refresh!()
        this.processQueue(null, this.token)

        return this.instance.request(originalRequest)
      }
      catch (refreshError) {
        this.processQueue(refreshError, null)
        this.token = null

        return Promise.reject(new HttpError(
          refreshError instanceof Error
            ? refreshError.message
            : 'Unknown error',
        ))
      }
      finally {
        this.isRefreshing = false
      }
    }

    return Promise.reject(this.extractError(error))
  }

  private authInterceptor(config: InternalAxiosRequestConfig) {
    if (config.headers.Authorization) {
      return config
    }

    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`
    }

    return config
  }

  private extract(response: AxiosResponse) {
    return response.data
  }

  public setToken(token: string) {
    this.token = token
  }

  public setRefreshFn(refresh: () => Promise<void>) {
    this.refresh = refresh
  }

  public extractError(error: unknown): HttpError {
    if (isAxiosError(error)) {
      if (typeof error.response?.data === 'object' && 'summary' in error.response?.data) {
        return new HttpError(error.response?.data.summary)
      }
    }

    if (error instanceof Error) {
      return new HttpError(error.message)
    }

    return new HttpError('Unknown error')
  }

  public async get<T = unknown>(url: string, options?: HttpRequestConfig) {
    return this.instance.get<T>(url, options).then(this.extract)
  }

  public async post<T = unknown>(url: string, options?: HttpRequestConfig & { data?: unknown }) {
    return this.instance.post<T>(url, options?.data, options).then(this.extract)
  }
}

export const httpClient = new HttpClient()
