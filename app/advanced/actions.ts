'use server'

import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'

export type DemoActionState = { ok: boolean; message: string }

/**
 * Server Actions: hàm chạy trên server, gọi từ form hoặc gọi trực tiếp (transition).
 * Dùng cho mutation, set cookie HttpOnly-side, revalidate cache sau khi đổi dữ liệu.
 */
export async function submitDemoMessage(
  formData: FormData,
): Promise<DemoActionState> {
  const raw = formData.get('message')
  const message = typeof raw === 'string' ? raw.trim() : ''

  if (!message) {
    return { ok: false, message: 'Nhập nội dung (demo).' }
  }

  cookies().set('learn-demo', message.slice(0, 200), {
    path: '/',
    maxAge: 60 * 60,
    sameSite: 'lax',
  })

  revalidatePath('/advanced')
  return { ok: true, message: 'Đã lưu vào cookie + revalidatePath("/advanced").' }
}

export async function clearDemoCookie() {
  cookies().delete('learn-demo')
  revalidatePath('/advanced')
}
