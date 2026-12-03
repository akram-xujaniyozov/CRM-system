import {
  useMutation,
  useQuery,
  type UseQueryResult,
} from '@tanstack/react-query'
import type { AxiosError } from 'axios'

import { API, type EditData, type EnabledQuery } from '@/shared/lib/api'

export const useGet = <T>(
  key: readonly [string] | readonly [string, string | Record<string, string>],
  url: string,
  options?: EnabledQuery,
): UseQueryResult<T> => {
  const params = new URLSearchParams(key[1] ?? '')
  return useQuery<T>({
    queryKey: key,
    queryFn: async (): Promise<T> => {
      const { data } = await API.get<T>(url, { params })
      return data
    },
    enabled: options?.enabledLoad && !!url,
    ...(options?.staleTime !== undefined && { staleTime: options.staleTime }),
  })
}

export const useGetOne = <T>(
  key: readonly [string, string] | readonly [string, string, string],
  url: string,
  enabled?: boolean,
): UseQueryResult<T> => {
  const isEnabled = enabled ?? !!url
  const params = new URLSearchParams(key[2] ?? '')
  return useQuery<T>({
    queryKey: key,
    queryFn: async (): Promise<T> => {
      const { data } = await API.get<T>(url, { params })
      return data
    },
    enabled: isEnabled,
  })
}

export const useGetSelect = <T, R, U = Error>(
  key: readonly [string] | readonly [string, string | Record<string, string>],
  url: string,
  selectFn: (data: T) => R,
  params?: Record<string, string>,
  enabled?: boolean,
  staleTime?: number,
): UseQueryResult<R> => {
  const isEnabled = enabled ?? !!url
  const get = async (): Promise<T> => {
    const { data } = await API.get<T>(url, { params })
    return data
  }

  return useQuery<T, AxiosError<U>, R>({
    queryKey: key,
    queryFn: get,
    select: selectFn,
    enabled: isEnabled,
    staleTime: staleTime ?? 5 * 60 * 1000,
  })
}

export const useCreate = <T, U, V = Error>(url: string) => {
  return useMutation<U, AxiosError<V>, T>({
    mutationFn: async (body: T) => {
      const { data } = await API.post<U>(url, body)
      return data
    },
  })
}

export const useCreateByUrl = <T, U, V = Error>() => {
  return useMutation<U, AxiosError<V>, EditData<T>>({
    mutationFn: async ({ url, item }) => {
      const { data } = await API.post<U>(url, item)
      return data
    },
  })
}

export const useUpdatePatch = <T, U, V = Error>() => {
  return useMutation<U, AxiosError<V>, EditData<T>>({
    mutationFn: async ({ url, item }) => {
      const { data } = await API.patch<U>(url, item)
      return data
    },
  })
}

export const useUpdatePut = <T, U, V = Error>() => {
  return useMutation<U, AxiosError<V>, EditData<T>>({
    mutationFn: async ({ url, item }) => {
      const { data } = await API.put<U>(url, item)
      return data
    },
  })
}

export const useDelete = <T, V = Error>() => {
  return useMutation<T, AxiosError<V>, string>({
    mutationFn: async (url: string) => {
      const { data } = await API.delete<T>(url)
      return data
    },
  })
}

export const useCreateMedia = <T, U, V = Error>(url: string) => {
  return useMutation<U, AxiosError<V>, T>({
    mutationFn: async (body: T) => {
      const { data } = await API.post<U>(url, body, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return data
    },
  })
}

export const useUpdatePatchMedia = <T, U>() => {
  return useMutation<U, Error, EditData<T>>({
    mutationFn: async ({ url, item }) => {
      const { data } = await API.patch<U>(url, item, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return data
    },
  })
}
