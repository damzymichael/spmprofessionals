import zod from 'zod'

const envSchema = zod
  .object({
    DATABASE_URL: zod.string().nonempty(),
    PAYLOAD_SECRET: zod.string().nonempty(),
    // ADMIN_EMAIL: zod.string().nonempty(),
    // ADMIN_PASSWORD: zod.string().nonempty(),
    APP_ENV: zod.enum(['development', 'production']).default('development'),
    CLOUDINARY_API_KEY: zod.string().optional(),
    CLOUDINARY_API_SECRET: zod.string().optional(),
    CLOUDINARY_CLOUD_NAME: zod.string().optional(),
    // Sends career application emails and receives HR's copy. Optional so the site builds without it.
    GMAIL_USER: zod.string().nonempty(),
    GMAIL_APP_PASSWORD: zod.string().nonempty(),
    NEXT_PUBLIC_SERVER_URL: zod.string().default('http://localhost:3000'),
  })
  .superRefine((data, ctx) => {
    if (data.APP_ENV === 'production') {
      const cloudinaryKeys = [
        'CLOUDINARY_API_KEY',
        'CLOUDINARY_API_SECRET',
        'CLOUDINARY_CLOUD_NAME',
      ] as const

      for (const key of [...cloudinaryKeys]) {
        if (!data[key]) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            message: `${key} is required in production`,
            path: [key],
          })
        }
      }
    }
  })

export const env = envSchema.parse(process.env)
