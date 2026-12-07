import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionAfterLoginHook,
} from 'payload'

function getDocTitle(doc: Record<string, unknown> | undefined): string {
  if (!doc) return ''
  return String(
    doc.title || doc.headline || doc.name || doc.acronym || doc.label || doc.email || doc.slug || doc.id || '',
  )
}

export const auditAfterChange: CollectionAfterChangeHook = async ({
  collection,
  doc,
  previousDoc,
  operation,
  req,
}) => {
  if ((collection.slug as string) === 'audit-log') return doc
  if (req.context?.skipAudit) return doc

  try {
    let action: 'create' | 'update' | 'publish' | 'unpublish' =
      operation === 'create' ? 'create' : 'update'

    const prevStatus = (previousDoc as Record<string, unknown> | undefined)?._status
    const nextStatus = (doc as Record<string, unknown> | undefined)?._status

    if (nextStatus === 'published' && prevStatus !== 'published') {
      action = 'publish'
    } else if (prevStatus === 'published' && nextStatus !== 'published') {
      action = 'unpublish'
    }

    const title = getDocTitle(doc as Record<string, unknown>)
    const actorEmail = (req.user as { email?: string } | undefined)?.email || 'system'

    await req.payload.create({
      collection: 'audit-log' as never,
      overrideAccess: true,
      data: {
        summary: `${action.toUpperCase()} ${collection.slug}: ${title}`.slice(0, 200),
        action,
        collectionSlug: collection.slug,
        documentId: String(doc.id ?? ''),
        documentTitle: title.slice(0, 200),
        actor: req.user?.id,
        actorEmail,
      } as never,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Failed to write audit-log entry (afterChange)' })
  }

  return doc
}

export const auditAfterDelete: CollectionAfterDeleteHook = async ({ collection, doc, req }) => {
  if ((collection.slug as string) === 'audit-log') return doc
  if (req.context?.skipAudit) return doc

  try {
    const title = getDocTitle(doc as Record<string, unknown>)
    const actorEmail = (req.user as { email?: string } | undefined)?.email || 'system'

    await req.payload.create({
      collection: 'audit-log' as never,
      overrideAccess: true,
      data: {
        summary: `DELETE ${collection.slug}: ${title}`.slice(0, 200),
        action: 'delete',
        collectionSlug: collection.slug,
        documentId: String(doc.id ?? ''),
        documentTitle: title.slice(0, 200),
        actor: req.user?.id,
        actorEmail,
      } as never,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Failed to write audit-log entry (afterDelete)' })
  }

  return doc
}

export const auditAfterLogin: CollectionAfterLoginHook = async ({ req, user }) => {
  try {
    const actorEmail = (user as { email?: string } | undefined)?.email || ''
    await req.payload.create({
      collection: 'audit-log' as never,
      overrideAccess: true,
      data: {
        summary: `LOGIN: ${actorEmail}`,
        action: 'login',
        collectionSlug: 'users',
        documentId: String(user?.id ?? ''),
        documentTitle: actorEmail,
        actor: user?.id,
        actorEmail,
      } as never,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Failed to write audit-log entry (afterLogin)' })
  }
  return user
}
