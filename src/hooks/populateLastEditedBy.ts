import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Automatically records the user who last edited or created the document.
 */
export const populateLastEditedBy: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (req.user) {
    data.lastEditedBy = req.user.id
    if (operation === 'create' && !data.createdBy) {
      data.createdBy = req.user.id
    }
  }
  return data
}
