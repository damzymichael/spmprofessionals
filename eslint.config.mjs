import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: ['.next/', 'prototype/', 'graphify-out/', '.claude/', 'next-env.d.ts'],
  },
]

export default eslintConfig
