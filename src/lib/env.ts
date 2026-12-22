import { z } from 'zod'

const optional = <T extends z.ZodType>(type: T) =>
  z.preprocess((value) => (value === '' ? undefined : value), type.optional())

const schema = z.object({
  CMS_URL: optional(z.string().url()),
  CMS_PUBLIC_URL: optional(z.string().url()),
  REVALIDATE_SECRET: optional(z.string().min(32)),
  CMS_CONTACT_API_KEY: optional(z.string().min(32)),
  SITE_URL: optional(z.string().url()),
})

const parsed = schema.safeParse(process.env)
export const env = parsed.success ? parsed.data : {}
