export const ROLES = Object.freeze({
  SUPER_ADMIN: 'super_admin',
  MESS_MANAGER: 'mess_manager',
  MEMBER: 'member'
});

export const ROLE_LABELS = Object.freeze({
  [ROLES.SUPER_ADMIN]: 'Super Admin',
  [ROLES.MESS_MANAGER]: 'Mess Manager',
  [ROLES.MEMBER]: 'Member'
});

export const roleValues = Object.values(ROLES);

export const PERMISSIONS = Object.freeze({
  USERS_READ: 'users:read',
  USERS_WRITE: 'users:write',
  MESSES_READ: 'messes:read',
  MESSES_WRITE: 'messes:write',
  MEALS_WRITE: 'meals:write',
  EXPENSES_WRITE: 'expenses:write',
  PAYMENTS_VERIFY: 'payments:verify',
  REPORTS_EXPORT: 'reports:export',
  SETTINGS_WRITE: 'settings:write'
});
