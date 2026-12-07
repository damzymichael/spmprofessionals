import type { Access, AccessArgs, CollectionBeforeChangeHook } from 'payload'

export type UserRole =
  | 'administrator'
  | 'publisher'
  | 'editor'
  | 'contributor'
  | 'journal-editor'
  | 'analyst'

type UserWithRoles = {
  id?: string | number
  roles?: UserRole[] | null
  email?: string | null
  name?: string | null
} | null | undefined

export function getUserRoles(user: UserWithRoles): UserRole[] {
  if (!user || !Array.isArray(user.roles)) return []
  return user.roles
}

export function hasRole(user: UserWithRoles, allowed: UserRole[]): boolean {
  const roles = getUserRoles(user)
  return roles.some((r) => allowed.includes(r))
}

export const isAdministrator: Access = ({ req: { user } }) =>
  hasRole(user as UserWithRoles, ['administrator'])

export const isPublisherOrAdmin: Access = ({ req: { user } }) =>
  hasRole(user as UserWithRoles, ['administrator', 'publisher'])

export const isEditorOrAbove: Access = ({ req: { user } }) =>
  hasRole(user as UserWithRoles, ['administrator', 'publisher', 'editor'])

export const isContentCreatorOrAbove: Access = ({ req: { user } }) =>
  hasRole(user as UserWithRoles, ['administrator', 'publisher', 'editor', 'contributor'])

export const isJournalEditorOrAbove: Access = ({ req: { user } }) =>
  hasRole(user as UserWithRoles, ['administrator', 'publisher', 'journal-editor'])

export const isAnalystOrAbove: Access = ({ req: { user } }) =>
  hasRole(user as UserWithRoles, ['administrator', 'publisher', 'analyst'])

/**
 * Contributors can read/update only their own drafts; Editors, Publishers, and Administrators can access all.
 */
export const contributorOwnOrEditorAbove: Access = ({ req: { user } }) => {
  if (!user) return false
  if (hasRole(user as UserWithRoles, ['administrator', 'publisher', 'editor'])) {
    return true
  }
  if (hasRole(user as UserWithRoles, ['contributor'])) {
    return {
      createdBy: {
        equals: user.id,
      },
    }
  }
  return false
}

/**
 * Public read access: published documents only for unauthenticated visitors,
 * or all documents for authenticated staff (scoped for contributors if needed).
 */
export const publishedOrStaff = (allowedStaffRoles: UserRole[] = ['administrator', 'publisher', 'editor', 'contributor']): Access => {
  return ({ req: { user } }) => {
    if (user && hasRole(user as UserWithRoles, allowedStaffRoles)) {
      return true
    }
    return {
      _status: {
        equals: 'published',
      },
    }
  }
}

/**
 * Server-side publish guard: only Administrator or Publisher may set `_status: 'published'`.
 * Prevents Editors, Contributors, Journal Editors, or Analysts from bypassing UI restrictions.
 */
export const enforcePublishPermission = (
  extraAllowedRoles: UserRole[] = [],
): CollectionBeforeChangeHook => {
  return ({ data, originalDoc, req }) => {
    const incomingStatus = data?._status
    const previousStatus = originalDoc?._status

    if (incomingStatus === 'published' && previousStatus !== 'published') {
      const user = req.user as UserWithRoles
      // Allow system/seed scripts running with overrideAccess when no user is attached
      if (user && !hasRole(user, ['administrator', 'publisher', ...extraAllowedRoles])) {
        throw new Error(
          'Publishing permission denied: only Publishers or Administrators can publish content. Save as Draft and set Approval Status to "In review".',
        )
      }
    }
    return data
  }
}

export function canAccessAdminPanel({ req: { user } }: AccessArgs): boolean {
  return Boolean(user && getUserRoles(user as UserWithRoles).length > 0)
}
