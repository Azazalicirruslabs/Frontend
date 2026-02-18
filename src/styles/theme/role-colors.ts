/**
 * Role color mappings for the frontend theme
 * These colors are managed by the frontend and should not come from backend data
 */

type RoleColorConfig = {
  color: string;
  bgColor: string;
};

export const roleColors: Record<string, RoleColorConfig> = {
  administrator: {
    color: '#7c3aed',
    bgColor: '#f3e8ff',
  },
  'governance-lead': {
    color: '#0891b2',
    bgColor: '#cffafe',
  },
  'data-scientist': {
    color: '#10b981',
    bgColor: '#d1fae5',
  },
  auditor: {
    color: '#f59e0b',
    bgColor: '#fef3c7',
  },
  viewer: {
    color: '#64748b',
    bgColor: '#f1f5f9',
  },
};

/**
 * Get role colors by role ID
 * Falls back to default gray if role not found
 */
export const getRoleColors = (
  roleId: string,
): RoleColorConfig => {
  return (
    roleColors[roleId] || {
      color: '#64748b',
      bgColor: '#f1f5f9',
    }
  );
};

/**
 * Get role colors by role name
 * Falls back to default gray if role not found
 */
export const getRoleColorsByName = (
  roleName: string,
): RoleColorConfig => {
  const roleId = roleName
    .toLowerCase()
    .replace(/\s+/g, '-');
  return getRoleColors(roleId);
};
