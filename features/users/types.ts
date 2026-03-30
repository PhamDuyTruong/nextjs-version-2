/** Shape returned by ReqRes GET /api/users */
export interface ReqResUser {
  id: number
  email: string
  first_name: string
  last_name: string
  avatar: string
}

export interface PaginatedListMeta {
  page: number
  per_page: number
  total: number
  total_pages: number
}

export type ReqResUsersResponse = PaginatedListMeta & {
  data: ReqResUser[]
}

/** ReqRes GET /api/users/:id */
export interface ReqResUserSingleResponse {
  data: ReqResUser
}

/** Row fields we render in the table (Pick avoids duplicating field names) */
export type UserTableFields = Pick<
  ReqResUser,
  'id' | 'email' | 'first_name' | 'last_name' | 'avatar'
>
