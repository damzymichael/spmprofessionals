import { describe, it, expect } from 'vitest'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { enforcePublishPermission } from '@/access/roles'
import { resolveLinkHref } from '@/utilities/resolveLink'
import { checkRateLimit } from '@/lib/rateLimit'

describe('SPM Content & Security Guards', () => {
  it('blocks publishing when bracketed placeholder text is present', () => {
    expect(() =>
      placeholderGuardCollectionHook({
        data: {
          _status: 'published',
          title: 'Test Page',
          overview: 'Contact us at [Confirm official email]',
        },
      } as never),
    ).toThrow(/Cannot publish/)
  })

  it('blocks publishing when TBD or lorem ipsum is present', () => {
    expect(() =>
      placeholderGuardCollectionHook({
        data: {
          _status: 'published',
          title: 'Lorem ipsum dolor sit amet',
        },
      } as never),
    ).toThrow(/Cannot publish/)

    expect(() =>
      placeholderGuardCollectionHook({
        data: {
          _status: 'published',
          title: 'Release TBD',
        },
      } as never),
    ).toThrow(/Cannot publish/)
  })

  it('allows saving drafts with placeholder text', () => {
    const res = placeholderGuardCollectionHook({
      data: {
        _status: 'draft',
        title: '[Draft title]',
      },
    } as never)
    expect(res).toBeDefined()
  })

  it('enforces publish permission server-side (blocks editor/contributor)', () => {
    const hook = enforcePublishPermission()
    expect(() =>
      hook({
        data: { _status: 'published' },
        originalDoc: { _status: 'draft' },
        req: { user: { id: '1', roles: ['editor'] } },
      } as never),
    ).toThrow(/Publishing permission denied/)

    const allowed = hook({
      data: { _status: 'published' },
      originalDoc: { _status: 'draft' },
      req: { user: { id: '2', roles: ['publisher'] } },
    } as never)
    expect(allowed).toBeDefined()
  })

  it('resolves internal and custom links accurately', () => {
    expect(resolveLinkHref({ type: 'custom', url: '/contact', label: 'Contact' })).toBe('/contact')
    expect(
      resolveLinkHref({
        type: 'reference',
        reference: { relationTo: 'services', value: { slug: 'policy-advisory' } },
      }),
    ).toBe('/services/policy-advisory')
    expect(
      resolveLinkHref({
        type: 'reference',
        reference: {
          relationTo: 'pages',
          value: {
            slug: 'vision-mission-values',
            breadcrumbs: [{ url: '/about' }, { url: '/about/vision-mission-values' }],
          },
        },
      }),
    ).toBe('/about/vision-mission-values')
  })

  it('rate limits excessive requests', () => {
    const key = `test-${Date.now()}`
    expect(checkRateLimit(key, 2, 60_000)).toBe(true)
    expect(checkRateLimit(key, 2, 60_000)).toBe(true)
    expect(checkRateLimit(key, 2, 60_000)).toBe(false)
  })
})
