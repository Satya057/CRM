/**
 * Application Constants
 */

export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  SALES_EXECUTIVE: 'sales_executive',
}

export const LEAD_STATUS = {
  NEW: 'new',
  CONTACTED: 'contacted',
  QUALIFIED: 'qualified',
  PROPOSAL: 'proposal',
  NEGOTIATION: 'negotiation',
  WON: 'won',
  LOST: 'lost',
}

export const LEAD_STATUS_LABELS = {
  [LEAD_STATUS.NEW]: 'New',
  [LEAD_STATUS.CONTACTED]: 'Contacted',
  [LEAD_STATUS.QUALIFIED]: 'Qualified',
  [LEAD_STATUS.PROPOSAL]: 'Proposal',
  [LEAD_STATUS.NEGOTIATION]: 'Negotiation',
  [LEAD_STATUS.WON]: 'Won',
  [LEAD_STATUS.LOST]: 'Lost',
}

export const LEAD_STATUS_COLORS = {
  [LEAD_STATUS.NEW]: 'bg-blue-100 text-blue-800',
  [LEAD_STATUS.CONTACTED]: 'bg-yellow-100 text-yellow-800',
  [LEAD_STATUS.QUALIFIED]: 'bg-green-100 text-green-800',
  [LEAD_STATUS.PROPOSAL]: 'bg-purple-100 text-purple-800',
  [LEAD_STATUS.NEGOTIATION]: 'bg-orange-100 text-orange-800',
  [LEAD_STATUS.WON]: 'bg-emerald-100 text-emerald-800',
  [LEAD_STATUS.LOST]: 'bg-red-100 text-red-800',
}

export const ACTIVITY_TYPES = {
  NOTE: 'note',
  CALL: 'call',
  MEETING: 'meeting',
  EMAIL: 'email',
  STATUS_CHANGE: 'status_change',
}

export const ACTIVITY_TYPE_LABELS = {
  [ACTIVITY_TYPES.NOTE]: 'Note',
  [ACTIVITY_TYPES.CALL]: 'Call',
  [ACTIVITY_TYPES.MEETING]: 'Meeting',
  [ACTIVITY_TYPES.EMAIL]: 'Email',
  [ACTIVITY_TYPES.STATUS_CHANGE]: 'Status Change',
}

export const ACTIVITY_TYPE_ICONS = {
  [ACTIVITY_TYPES.NOTE]: '📝',
  [ACTIVITY_TYPES.CALL]: '📞',
  [ACTIVITY_TYPES.MEETING]: '🤝',
  [ACTIVITY_TYPES.EMAIL]: '✉️',
  [ACTIVITY_TYPES.STATUS_CHANGE]: '🔄',
}

export const NOTIFICATION_TYPES = {
  LEAD_ASSIGNED: 'lead_assigned',
  LEAD_UPDATED: 'lead_updated',
  ACTIVITY_ADDED: 'activity_added',
  STATUS_CHANGED: 'status_changed',
  NEW_LEAD: 'new_lead',
}

export const INTEGRATION_TYPES = {
  HUBSPOT: 'hubspot',
  SLACK: 'slack',
  ZAPIER: 'zapier',
}

