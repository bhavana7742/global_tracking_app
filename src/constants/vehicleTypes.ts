export const TYPE_MAP: Record<string, string> = {
  truck: 'truck',
  'personal car': 'car',
  car: 'car',
  mpv: 'muv',
  muv: 'muv',
  jeep: 'jeep',
  bike: 'bike',
  motorcycle: 'bike',
  moto: 'bike',
  'service van': 'van',
  van: 'van',
  machinery: 'buldozer',
  machine: 'buldozer',
  tempo: 'tempo',
  minibus: 'bus',
  bus: 'bus',
};

export const STATUS_SUFFIX: Record<string, string> = {
  Running: 'running',
  Stopped: 'stop',
  Idle: 'idle',
  Unreachable: 'nodata',
  Overspeed: 'overspeed',
};

export function getVehicleImageKey(vType: string, status: string): string {
  const typeName = TYPE_MAP[(vType || '').toLowerCase().trim()] || 'car';
  const statusSuffix = STATUS_SUFFIX[status] || 'inactive';
  return `${typeName}_${statusSuffix}`;
}
