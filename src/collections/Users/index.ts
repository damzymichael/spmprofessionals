import type { CollectionConfig } from 'payload'

import { canAccessAdminPanel, isAdministrator } from '@/access/roles'
import { auditAfterChange, auditAfterDelete, auditAfterLogin } from '@/hooks/auditLogHook'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: canAccessAdminPanel,
    create: isAdministrator,
    delete: isAdministrator,
    read: ({ req: { user } }) => {
      if (!user) return false
      const roles = (user as { roles?: string[] }).roles || []
      if (roles.includes('administrator')) return true
      return { id: { equals: user.id } }
    },
    update: ({ req: { user } }) => {
      if (!user) return false
      const roles = (user as { roles?: string[] }).roles || []
      if (roles.includes('administrator')) return true
      return { id: { equals: user.id } }
    },
  },
  admin: {
    group: 'Settings',
    defaultColumns: ['name', 'email', 'roles'],
    useAsTitle: 'name',
    description: 'Staff accounts and editorial roles. Only Administrators can create or modify user roles.',
  },
  auth: {
    tokenExpiration: 7200, // 2 hours
    maxLoginAttempts: 5,
    lockTime: 600 * 1000, // 10 minutes
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['contributor'],
      saveToJWT: true,
      access: {
        update: ({ req: { user } }) => {
          const roles = (user as { roles?: string[] } | undefined)?.roles || []
          return roles.includes('administrator')
        },
      },
      options: [
        { label: 'Administrator (Full access)', value: 'administrator' },
        { label: 'Publisher (Can publish & unpublish)', value: 'publisher' },
        { label: 'Editor (Create, edit, review, schedule)', value: 'editor' },
        { label: 'Contributor (Create & edit own drafts)', value: 'contributor' },
        { label: 'Journal Editor (Journal settings & editorial board)', value: 'journal-editor' },
        { label: 'Analyst / Data Manager (Indices, releases & impact)', value: 'analyst' },
      ],
      admin: {
        description:
          'Assign one or more roles. Only Administrators and Publishers can publish content live.',
      },
    },
  ],
  hooks: {
    afterLogin: [auditAfterLogin],
    afterChange: [auditAfterChange],
    afterDelete: [auditAfterDelete],
  },
  timestamps: true,
}
