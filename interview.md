# Interview cheat sheet: TypeScript & Next.js (doanh nghiệp)

Tài liệu tổng hợp để ôn phỏng vấn frontend — có thể liên hệ với code trong repo này (`features/users/types.ts`, App Router, RTK Query).

---

## 1. TypeScript — nền tảng

### 1.1 `interface` vs `type`

| | `interface` | `type` |
|---|-------------|--------|
| Mở rộng | `extends`, declaration merge (cùng tên gộp được) | `&` (intersection), không merge tên trùng |
| Union | Không dùng cho `A \| B` trực tiếp | `type Status = 'idle' \| 'loading'` |
| OOP / class | Hay dùng với `implements` | Vẫn dùng được |

**Doanh nghiệp:** model API/DTO thường dùng `interface` hoặc `type` đều được; quan trọng là **một convention** trong team. Union/discriminated union thì bắt buộc `type`.

### 1.2 Kiểu hay gặp

- **Primitive:** `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`
- **Object literal:** `{ id: number; name: string }`
- **Array:** `T[]` hoặc `Array<T>`
- **Tuple:** `[string, number]` — thứ tự và độ dài cố định (khi cần)
- **Literal:** `'pending'`, `404`
- **Unknown vs any:** `unknown` bắt buộc thu hẹp kiểu trước khi dùng; `any` tắt kiểm tra — tránh trong code production
- **Void / never:** `void` = không quan tâm giá trị trả về; `never` = nhánh không bao giờ tới (exhaustive check)

### 1.3 Generics

Tham số hóa kiểu để tái sử dụng an toàn:

```ts
function first<T>(arr: T[]): T | undefined {
  return arr[0]
}

type ApiList<T> = { data: T[]; total: number }
```

**Ràng buộc:** `T extends { id: string }`, `T extends keyof SomeMap`.

### 1.4 Union, intersection, narrowing

- **Union:** `string | number`
- **Intersection:** `A & B` — gộp thuộc tính
- **Discriminated union** (rất hay hỏi):

```ts
type Result =
  | { status: 'success'; data: User }
  | { status: 'error'; message: string }

function handle(r: Result) {
  if (r.status === 'success') return r.data // TS hiểu đúng nhánh
}
```

### 1.5 `typeof`, `keyof`, indexed access

```ts
type User = { id: number; name: string }
type Keys = keyof User // 'id' | 'name'
type Id = User['id']   // number

const config = { api: 'https://x' } as const
type ApiKey = keyof typeof config
```

### 1.6 `as const` và readonly

- `as const` thu hẹp literal, giúp inference chặt (đặc biệt cho object/array).
- `readonly T[]` / `ReadonlyArray<T>` tránh mutate nhầm.

---

## 2. Utility types (built-in) — hay hỏi

| Utility | Ý nghĩa | Ví dụ ngắn |
|---------|---------|------------|
| `Partial<T>` | Tất cả key optional | Form update chỉ gửi field đổi |
| `Required<T>` | Tất cả key bắt buộc | Sau khi validate |
| `Readonly<T>` | Không gán lại field | Immutable view |
| `Pick<T, K>` | Chọn subset key | `Pick<User, 'id' \| 'email'>` (trong repo: `UserTableFields`) |
| `Omit<T, K>` | Bỏ một số key | `Omit<User, 'password'>` cho response API |
| `Record<K, V>` | Map key → type | `Record<string, number>` |
| `Exclude<T, U>` | Loại khỏi union | `Exclude<'a'\|'b'\|'c', 'a'>` → `'b'\|'c'` |
| `Extract<T, U>` | Giữ phần giao union | `Extract<string \| number, string>` → `string` |
| `NonNullable<T>` | Bỏ `null` và `undefined` | Sau `filter` Boolean |
| `ReturnType<typeof fn>` | Kiểu return của hàm | Dùng cho `makeStore` → `AppStore` |
| `Parameters<typeof fn>` | Tuple tham số | Wrapper function |
| `Awaited<T>` | Unwrap Promise (TS 4.5+) | `Awaited<Promise<User>>` → `User` |

**Mẹo phỏng vấn:** Nói được **khi nào dùng `Pick`/`Omit`** để không duplicate DTO, và **discriminated union** cho state async (loading/success/error).

---

## 3. TypeScript trong dự án thực tế (enterprise)

1. **Model theo tầng:** Request DTO / Response DTO / Entity UI — có thể `Pick`/`Omit` từ một `User` gốc.
2. **Không tin JSON tuyệt đối:** Type chỉ compile-time; nên có **runtime validation** (Zod, valibot) ở boundary (API route, form submit).
3. **Typed hooks Redux:** `RootState`, `AppDispatch`, `useAppSelector` để selector không mất type (xem `lib/store.ts`).
4. **Strict mode:** `strict`, `noImplicitAny`, `strictNullChecks` — giảm bug null/undefined.
5. **Tránh `any`:** Dùng `unknown` + parse/narrow.

---

## 4. Next.js App Router — góc nhìn doanh nghiệp

### 4.1 Server Components vs Client Components

- **Mặc định là Server Component:** fetch trên server, ít JS gửi client, tốt SEO.
- **`'use client'`:** khi cần hooks (`useState`, `useEffect`), event handlers, browser API, Redux Provider.
- **Quy tắc:** Đẩy `'use client'` **xuống lá** càng nhỏ càng tốt (leaf components).

### 4.2 Data fetching (App Router)

| Cách | Khi dùng |
|------|----------|
| `fetch` trong Server Component | SEO, dữ liệu ít thay đổi hoặc revalidate |
| `cache: 'no-store'` | Luôn mới (dashboard private, session) |
| `next: { revalidate: n }` | ISR — cân bằng tải và độ mới |
| RTK Query / SWR / TanStack Query (client) | Tương tác nhiều, cache client, refetch, optimistic UI |

**Dedupe:** Cùng URL `fetch` trong một request render có thể gộp (Next).

### 4.3 Routing & file convention

- **`app/page.tsx`:** segment `/`
- **`app/dashboard/page.tsx`:** `/dashboard`
- **Dynamic:** `app/users/[slug]/page.tsx` — `params.slug` (string)
- **`loading.tsx`:** UI chờ (Suspense boundary)
- **`error.tsx`:** Client boundary, cần `reset()`
- **`not-found.tsx` + `notFound()`:** 404 có kiểm soát
- **`generateMetadata`:** SEO động theo params/data

### 4.4 Slug / dynamic segment

- URL param **luôn string** — parse `Number(slug)` / UUID validate trước khi gọi API.
- **Catch-all:** `[...slug]`, **optional:** `[[...slug]]`.

### 4.5 `next/image`

- Tối ưu resize/format; cần **cấu hình remote domain** (`images.remotePatterns` trong `next.config.js`).
- `fill` + `sizes` + container `position: relative` cho layout responsive.
- `priority` cho LCP; `alt` đầy đủ cho a11y.

### 4.6 Môi trường & bảo mật

- **`NEXT_PUBLIC_*`:** lộ ra browser — chỉ cho giá trị public.
- **Secret / token:** chỉ dùng trên server (Server Component, Route Handler, `process.env` không prefix).
- **CORS / cookie HttpOnly:** API nội bộ thường **proxy** qua `app/api/...` hoặc BFF.

### 4.7 Auth (pattern thường gặp)

- Session/JWT: kiểm tra trên **middleware** hoặc layout server; redirect nếu chưa đăng nhập.
- Phân quyền theo role: guard ở server (layout/page) + ẩn UI ở client (không thay thế kiểm tra server).

### 4.8 Hiệu năng & vận hành

- **Streaming + Suspense:** chia nhỏ UI, hiển thị dần.
- **Partial Prerender / static khi có thể:** giảm TTFB (tùy phiên bản Next).
- **Monitoring:** Sentry, logging phía server; Web Vitals trên client.
- **Error boundary + retry:** UX khi API lỗi (trong repo: `error.tsx`, nút Retry RTK Query).

### 4.9 Middleware (`middleware.ts`)

- Chạy trên **Edge** trước khi request vào App Router; dùng **matcher** để giới hạn route.
- Thường gặp: redirect (auth), rewrite, gắn header cho downstream (`NextResponse.next({ request: { headers } })`), rate limit, i18n locale prefix.
- Server Component đọc header qua `headers()` từ `next/headers` (ví dụ header `x-middleware-pathname` trong repo).

### 4.10 Route Handlers (`app/api/.../route.ts`)

- Thay `pages/api`: export `GET`, `POST`, … nhận `Request`, trả `NextResponse.json(...)`.
- Dùng làm **BFF**, proxy API nội bộ (ẩn secret), webhook, health check.
- **Segment config** trên file route: `export const dynamic = 'force-dynamic'` để không cache response (demo `/api/time`).

### 4.11 Server Actions (`'use server'`)

- Hàm async chạy trên server; gọi từ form `action` hoặc từ client (RPC).
- Cần bật trong Next 13: `experimental.serverActions: true` trong `next.config.js`.
- Thường kết hợp: `cookies()` / `headers()`, `revalidatePath` / `revalidateTag` sau mutation, redirect từ server.

### 4.12 `generateStaticParams` + `dynamicParams`

- Với dynamic segment `[id]`, `generateStaticParams` trả danh sách `{ id: '...' }` để **SSG** các path đó lúc build.
- `dynamicParams = false`: mọi `id` không nằm trong danh sách → **404** (không generate on-demand). So sánh với `true` (mặc định): id lạ vẫn có thể render runtime.

### 4.13 `cookies()` và `headers()` (Server)

- Chỉ dùng trong Server Component hoặc Server Actions / Route Handlers — không phải client.
- Cookie: đọc/ghi phía server (form mutation, session). Nhớ quy ước `path`, `httpOnly`, `sameSite` trong app thật.

### 4.14 Các chủ đề nâng cao khác (ôn thêm)

| Chủ đề | Ý chính |
|--------|---------|
| **Parallel routes** (`@slot`) | Bố cục nhiều vùng động cùng lúc (modal + page). |
| **Intercepting routes** `(.)` | Mở modal từ URL mà không mất context list. |
| **Route groups** `(folder)` | Gom layout, không đổi URL. |
| **draftMode** | Preview CMS (bypass static cache). |
| **unstable_cache** / `fetch` cache | Gom cache server, tag + `revalidateTag`. |

---

## 5. Cách trả lời phỏng vấn (STAR ngắn)

Khi hỏi “xử lý lỗi API / loading state”:

1. **Phân tách** server state (cache, refetch) vs UI state (modal, page).
2. **Trạng thái rõ:** loading đầu tiên vs background refetch (`isLoading` vs `isFetching`).
3. **Lỗi:** thông báo có hành động (retry), log/monitor, không nuốt lỗi.
4. **Edge case:** empty list, 404, unauthorized — mỗi case một UI hoặc redirect.

---

## 6. Liên hệ nhanh với repo này

| Chủ đề | File / pattern |
|--------|----------------|
| `Pick`, DTO user | `features/users/types.ts` — `UserTableFields` |
| `ReturnType` store | `lib/store.ts` — `AppStore`, `RootState` |
| RTK Query, cache theo `page` | `features/users/usersApi.ts` |
| URL `?page=` + client | `components/dashboard/DashboardClient.tsx` |
| Dynamic `[slug]`, `fetch` + `revalidate` | `app/dashboard/users/[slug]/page.tsx`, `lib/reqres-fetch.ts` |
| `Image`, `notFound`, `loading` | cùng thư mục `[slug]` + `UserTable.tsx` |
| Middleware | `middleware.ts` |
| Route Handlers | `app/api/health/route.ts`, `app/api/time/route.ts` |
| Server Actions, cookie, `revalidatePath` | `app/advanced/actions.ts`, `ServerActionForm.tsx` |
| SSG `generateStaticParams` | `app/advanced/ssg/[id]/page.tsx` |
| Trang tổng hợp demo | `app/advanced/page.tsx` |

---

*Bạn có thể bổ sung phần “Câu hỏi hay gặp” theo JD (banking, e-commerce, admin tool) để drill sâu thêm.*
