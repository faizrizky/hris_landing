import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'

import { safeEqual } from '@/lib/server/timing-safe'

const REVALIDATE_SECRET_HEADER = 'x-revalidate-secret'
const BEARER_PREFIX = 'Bearer '

const revalidateBodySchema = z.object({
  paths: z.array(z.string().regex(/^\//)).default([]),
  tags: z.array(z.string().min(1)).default([]),
})

function readSecret(request: NextRequest): string {
  const authorization = request.headers.get('authorization') ?? ''
  if (authorization.startsWith(BEARER_PREFIX)) return authorization.slice(BEARER_PREFIX.length)
  return request.headers.get(REVALIDATE_SECRET_HEADER) ?? ''
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret || !safeEqual(readSecret(request), secret)) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  let body: z.infer<typeof revalidateBodySchema>
  try {
    body = revalidateBodySchema.parse(await request.json())
  } catch {
    return NextResponse.json({ message: 'Invalid body' }, { status: 400 })
  }

  body.paths.forEach((path) => revalidatePath(path))
  body.tags.forEach((tag) => revalidateTag(tag, { expire: 0 }))

  return NextResponse.json({ revalidated: true, paths: body.paths, tags: body.tags })
}
