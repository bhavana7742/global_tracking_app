export const Colors = {
  primary: '#4B0E8C',
  primaryDark: '#3D0A6E',
  primaryLight: '#6C3483',
  primaryBackground: '#F4ECF7',

  white: '#FFFFFF',
  background: '#F5F5F5',
  card: '#FFFFFF',
  border: '#E0E0E0',
  divider: '#F0F0F0',

  textPrimary: '#333333',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textOnPrimary: '#FFFFFF',
  textLink: '#1565C0',

  statusRunning: '#34A853',
  statusStopped: '#EE5253',
  statusOverspeed: '#F39C12',
  statusIdle: '#FFC107',
  statusUnreachable: '#00ACC1',
  statusNew: '#95A5A6',
  statusAll: '#3BA2E3',
  statusInactive: '#333333',

  error: '#F44336',
  success: '#4CAF50',
  warning: '#FFC107',
  info: '#2196F3',

  drawerBackground: '#5B2C6F',
  drawerText: '#FFFFFF',
  drawerActiveItem: '#7D3C98',
  drawerDivider: '#7D3C98',

  inputBorder: '#D5D8DC',
  inputBackground: '#F8F8F8',
  placeholder: '#BDC3C7',
} as const;

export const StatusColorMap: Record<string, string> = {
  Running: Colors.statusRunning,
  Stopped: Colors.statusStopped,
  Idle: Colors.statusIdle,
  Overspeed: Colors.statusOverspeed,
  Unreachable: Colors.statusUnreachable,
  New: Colors.statusNew,
};
