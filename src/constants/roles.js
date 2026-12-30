// User roles in the taxi system
export const ROLES = {
  SUPER_ADMIN: 'super_admin',      // Government-level admin
  ROUTE_ADMIN: 'route_admin',      // Zone/controller admin
  SHUFER: 'shufer',                // Driver
  REDAT: 'redat',                  // Conductor
  PASSENGER: 'passenger'           // Regular passenger
};

// Role permissions mapping
export const ROLE_PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: {
    canManageRoutes: true,
    canManageEmployees: true,
    canManageTrackers: true,
    canViewAllData: true,
    canApproveDeviations: true,
    canGenerateReports: true,
    canConfigureSystem: true
  },
  [ROLES.ROUTE_ADMIN]: {
    canManageRoutes: true,
    canManageEmployees: false,
    canManageTrackers: true,
    canViewAllData: false,
    canApproveDeviations: true,
    canGenerateReports: true,
    canConfigureSystem: false
  },
  [ROLES.SHUFER]: {
    canManageRoutes: false,
    canManageEmployees: false,
    canManageTrackers: false,
    canViewAllData: false,
    canApproveDeviations: false,
    canGenerateReports: false,
    canConfigureSystem: false
  },
  [ROLES.REDAT]: {
    canManageRoutes: false,
    canManageEmployees: false,
    canManageTrackers: false,
    canViewAllData: false,
    canApproveDeviations: false,
    canGenerateReports: false,
    canConfigureSystem: false
  },
  [ROLES.PASSENGER]: {
    canManageRoutes: false,
    canManageEmployees: false,
    canManageTrackers: false,
    canViewAllData: false,
    canApproveDeviations: false,
    canGenerateReports: false,
    canConfigureSystem: false
  }
};

// Role display names
export const ROLE_NAMES = {
  [ROLES.SUPER_ADMIN]: 'Super Admin',
  [ROLES.ROUTE_ADMIN]: 'Route Admin',
  [ROLES.SHUFER]: 'Shufer (Driver)',
  [ROLES.REDAT]: 'Redat (Conductor)',
  [ROLES.PASSENGER]: 'Passenger'
};

// Role colors for UI
export const ROLE_COLORS = {
  [ROLES.SUPER_ADMIN]: '#8b5cf6',
  [ROLES.ROUTE_ADMIN]: '#3b82f6',
  [ROLES.SHUFER]: '#10b981',
  [ROLES.REDAT]: '#f59e0b',
  [ROLES.PASSENGER]: '#6b7280'
};
