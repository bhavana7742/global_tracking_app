export type VehicleStatus =
  | 'Running'
  | 'Stopped'
  | 'Idle'
  | 'Overspeed'
  | 'Unreachable'
  | 'New';

export type VehicleType =
  | 'Truck'
  | 'Personal Car'
  | 'Car'
  | 'MPV'
  | 'Jeep'
  | 'Bike'
  | 'Service Van'
  | 'Van'
  | 'Machinery'
  | 'Tempo'
  | 'Minibus'
  | 'Bus';

export interface Vehicle {
  id: number;
  vehicleNo: string;
  branch: string;
  vehicle: string;
  trip: string;
  tour: string;
  currentStatus: VehicleStatus;
  tripKm: string;
  address: string;
  tripDelay: string;
  lu: string;
  parking: string;
  spd: number;
  km: number;
  since: string;
  ac: string;
  btr: string;
  gsm: string;
  gps: string;
  driverName: string;
  soc: string;
  extPower: string;
  panic: string;
  vType: string;
  transporter: string;
  company: string;
  lat: number;
  lng: number;
  imei: string;
  sim: string;
  iccid: string;
  lockStatus: string;
  state: string;
  dType: string;
  operator: string;
  lastUpdated: string;
  vStatus: string;
  dStatus: string;
  elBatt: string;
  elLock: string;
  elMode: string;
  elBy: string;
  poi: string;
  tripEta: string;
}

export interface StatusCount {
  all: number;
  running: number;
  stopped: number;
  overspeed: number;
  idle: number;
  unreachable: number;
  new: number;
  inactive: number;
}

export type StatusFilterKey = keyof StatusCount;

export interface StatusBadgeConfig {
  key: StatusFilterKey;
  label: string;
  color: string;
  count: number;
}
