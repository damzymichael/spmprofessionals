import { ValidationError } from 'payload'
import type { CollectionBeforeChangeHook, GlobalBeforeChangeHook } from 'payload'

const PLACEHOLDER_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'bracketed placeholder ([...])', regex: /\[[^\]\n]{1,120}\]/ },
  { label: '"lorem ipsum"', regex: /\blorem\s+ipsum\b/i },
  { label: '"TBD"', regex: /\bTBD\b/ },
  { label: '"TBC"', regex: /\bTBC\b/ },
  { label: '"XXX"', regex: /\bXXX\b/ },
]

// Fields that are internal/technical or intentionally contain brackets (e.g. URLs, slugs, internal notes)
const IGNORED_FIELD_NAMES = new Set([
  'id',
  '_id',
  'slug',
  'url',
  'customUrl',
  'ojsUrl',
  'submissionUrl',
  'reviewerRegistrationUrl',
  'mapEmbedUrl',
  'evidenceReference',
  'cloudinaryPublicId',
  'createdAt',
  'updatedAt',
  'publishedAt',
  'lastEditedBy',
  'createdBy',
])

function extractTextFromLexical(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  const record = node as Record<string, unknown>
  let text = ''
  if (typeof record.text === 'string') {
    text += record.text + ' '
  }
  if (Array.isArray(record.children)) {
    for (const child of record.children) {
      text += extractTextFromLexical(child)
    }
  }
  if (record.root) {
    text += extractTextFromLexical(record.root)
  }
  return text
}

function findPlaceholderInValue(
  value: unknown,
  path: string,
): { fieldPath: string; match: string; rule: string } | null {
  if (value === null || value === undefined) return null

  if (typeof value === 'string') {
    // Allow {{year}} token in copyright text, but block [Year] or [anything]
    for (const { label, regex } of PLACEHOLDER_PATTERNS) {
      const m = value.match(regex)
      if (m) {
        return { fieldPath: path, match: m[0], rule: label }
      }
    }
    return null
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const found = findPlaceholderInValue(value[i], `${path}[${i}]`)
      if (found) return found
    }
    return null
  }

  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>
    // Lexical richText root detection
    if ('root' in obj && typeof obj.root === 'object') {
      const text = extractTextFromLexical(obj)
      for (const { label, regex } of PLACEHOLDER_PATTERNS) {
        const m = text.match(regex)
        if (m) {
          return { fieldPath: path, match: m[0], rule: label }
        }
      }
      return null
    }

    for (const [key, val] of Object.entries(obj)) {
      if (IGNORED_FIELD_NAMES.has(key)) continue
      const nextPath = path ? `${path}.${key}` : key
      const found = findPlaceholderInValue(val, nextPath)
      if (found) return found
    }
  }

  return null
}

/**
 * Blocks publishing (not drafting) if any public text field contains bracket placeholders,
 * "lorem ipsum", "TBD", "TBC", "XXX", or "[Year]".
 */
export const placeholderGuardCollectionHook: CollectionBeforeChangeHook = ({ data }) => {
  if (data?._status !== 'published') {
    return data
  }

  const violation = findPlaceholderInValue(data, '')
  if (violation) {
    throw new ValidationError({
      errors: [
        {
          message: `Cannot publish: field "${violation.fieldPath}" contains ${violation.rule} (${violation.match}). Remove or complete all placeholder text before publishing.`,
          path: violation.fieldPath.split('.')[0] || 'title',
        },
      ],
    })
  }

  return data
}

export const placeholderGuardGlobalHook: GlobalBeforeChangeHook = ({ data }) => {
  // Globals without _status or when published are checked immediately if _status is absent or 'published'
  if (data?._status && data._status !== 'published') {
    return data
  }

  const violation = findPlaceholderInValue(data, '')
  if (violation) {
    throw new ValidationError({
      errors: [
        {
          message: `Cannot save/publish: field "${violation.fieldPath}" contains ${violation.rule} (${violation.match}). Remove or complete all placeholder text.`,
          path: violation.fieldPath.split('.')[0] || 'root',
        },
      ],
    })
  }

  return data
}
