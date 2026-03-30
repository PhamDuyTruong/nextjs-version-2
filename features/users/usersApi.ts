import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ReqResUsersResponse } from './types'

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://reqres.in/api/',
  }),
  tagTypes: ['User'],
  endpoints: (builder) => ({
    getUsers: builder.query<ReqResUsersResponse, number>({
      query: (page) => `users?page=${page}`,
      providesTags: (_result, _err, page) => [{ type: 'User', id: `PAGE_${page}` }],
    }),
  }),
})

export const { useGetUsersQuery } = usersApi
