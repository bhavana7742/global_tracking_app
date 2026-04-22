import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface TransporterForm {
  username: string;
  password: string;
  confirmPassword: string;
  companyName: string;
  timezone: string;
  inactiveTime: string;
  language: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  subscriptionStartDate: string;
  subscriptionDueDate: string;
  subscriptionExtendDate: string;
  subscriptionExpiryCount: string;
  maxRadiusPOI: string;
  minDistanceAddress: string;
  dataRestriction: string;
  active: boolean;
  overwriteSubscription: boolean;
  inactiveAfterExpiry: boolean;
}

export interface DeviceForm {
  imei: string;
  simNumber: string;
  simOperator: string;
  secondarySimNumber: string;
  secondarySimOperator: string;
  deviceType: string;
  password: string;
  isVideoDevice: boolean;
  videoDeviceImei: string;
  videoDeviceType: string;
  videoDeviceUsername: string;
  videoDevicePassword: string;
  attendance: boolean;
  attendanceType: 'RFID' | 'IButton' | '';
  timezoneSetting: boolean;
  timezoneSign: '+' | '-';
  timezoneHours: string;
  timezoneMinutes: string;
  active: boolean;
  ignitionWirePositive: boolean;
  ignitionWireNotConnected: boolean;
  airConditionWirePositive: boolean;
}

export interface VehicleForm {
  vehicleNumber: string;
  mileage: string;
  vehicleType: string;
  overspeed: string;
  idleTimeHours: string;
  idleTimeMinutes: string;
  device: string;
  transporter: string;
  attachCoin: string;
  subscriptionStartDate: string;
  subscriptionDueDate: string;
  currentOdometerReading: string;
  vehicleNickname: string;
  remark: string;
  durationOdometer: string;
  remark2: string;
  chassisNumber: string;
  motorNumber: string;
  parkingViolationAlarm: boolean;
  autoRenewal: boolean;
}

export interface PaymentForm {
  type: string;
  transporter: string;
  sellingPrice: string;
  paymentTerm: string;
  installationDate: string;
  rentalDueDate: string;
  technicianName: string;
  rental: string;
  remark: string;
}

export interface VehicleDetailForm {
  transporter: string;
  vehicle: string;
  ownerName: string;
  ownedBy: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleBody: string;
  capacity: string;
  manufactureDate: string;
  purchaseDate: string;
}

interface VehicleCreateState {
  currentStep: number;
  transporter: TransporterForm;
  transporterAccess: Record<string, boolean>;
  device: DeviceForm;
  vehicle: VehicleForm;
  payment: PaymentForm;
  vehicleDetail: VehicleDetailForm;
  customFields: Record<string, string>;
}

const todayStr = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
};
const nextYearStr = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
};

const TRANSPORTER_ACCESS_KEYS = [
  'Analytics dashboard Access',
  'Basic reports',
  'DISTANCE_REPORT_ONLY',
  'Geofence Access Full',
  'Geofence reports',
  'Schedule Parking',
  'User Change Password',
  'Users & group access',
  'Vehicle Lock',
  'Driver Management Access',
  'DRIVER_BEHAVIOUR',
  'EMAIL ACCESS',
  'Fuel full access',
  'Temperature View',
  'View Fuel',
  'E_LOCK_AUTHORITY',
  'Custom_Sensor_Report',
  'Delete Expense',
  'Tour View',
  'Enable Video Device',
  'No Dashboard Access',
  'No Driver Access',
  'No Notification Access',
  'No Parking Access',
  'No Service Reminder Access',
  'No Setting Access',
  'No Share Access',
  'Web Notifications',
];

export {TRANSPORTER_ACCESS_KEYS};

const defaultTransporterAccess = TRANSPORTER_ACCESS_KEYS.reduce(
  (acc, key) => ({...acc, [key]: false}),
  {} as Record<string, boolean>,
);

const initialState: VehicleCreateState = {
  currentStep: 1,
  transporter: {
    username: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    timezone: '(GMT+5:30) Asia/Calcutta',
    inactiveTime: '12',
    language: 'English',
    name: '',
    email: '',
    phone: '',
    address: '',
    subscriptionStartDate: todayStr(),
    subscriptionDueDate: nextYearStr(),
    subscriptionExtendDate: nextYearStr(),
    subscriptionExpiryCount: '10',
    maxRadiusPOI: '',
    minDistanceAddress: '',
    dataRestriction: '',
    active: true,
    overwriteSubscription: false,
    inactiveAfterExpiry: false,
  },
  transporterAccess: defaultTransporterAccess,
  device: {
    imei: '',
    simNumber: '',
    simOperator: 'Airtel Gprs (airtelgprs.com)',
    secondarySimNumber: '',
    secondarySimOperator: 'Airtel Gprs (airtelgprs.com)',
    deviceType: 'Concox (8500)',
    password: '',
    isVideoDevice: false,
    videoDeviceImei: '',
    videoDeviceType: '',
    videoDeviceUsername: '',
    videoDevicePassword: '',
    attendance: false,
    attendanceType: '',
    timezoneSetting: false,
    timezoneSign: '+',
    timezoneHours: '',
    timezoneMinutes: '',
    active: true,
    ignitionWirePositive: false,
    ignitionWireNotConnected: false,
    airConditionWirePositive: false,
  },
  vehicle: {
    vehicleNumber: '',
    mileage: '1',
    vehicleType: '',
    overspeed: '',
    idleTimeHours: '',
    idleTimeMinutes: '',
    device: '',
    transporter: '',
    attachCoin: '',
    subscriptionStartDate: todayStr(),
    subscriptionDueDate: nextYearStr(),
    currentOdometerReading: '0',
    vehicleNickname: '',
    remark: '',
    durationOdometer: '0',
    remark2: '',
    chassisNumber: '',
    motorNumber: '',
    parkingViolationAlarm: false,
    autoRenewal: true,
  },
  payment: {
    type: '',
    transporter: '',
    sellingPrice: '0',
    paymentTerm: '',
    installationDate: todayStr(),
    rentalDueDate: todayStr(),
    technicianName: '',
    rental: '',
    remark: '',
  },
  vehicleDetail: {
    transporter: '',
    vehicle: '',
    ownerName: '',
    ownedBy: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleBody: '',
    capacity: '0',
    manufactureDate: todayStr(),
    purchaseDate: todayStr(),
  },
  customFields: {},
};

const vehicleCreateSlice = createSlice({
  name: 'vehicleCreate',
  initialState,
  reducers: {
    setStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    nextStep: state => {
      if (state.currentStep < 7) {
        state.currentStep += 1;
      }
    },
    prevStep: state => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    updateTransporter: (state, action: PayloadAction<Partial<TransporterForm>>) => {
      state.transporter = {...state.transporter, ...action.payload};
    },
    setTransporterAccess: (
      state,
      action: PayloadAction<{key: string; value: boolean}>,
    ) => {
      state.transporterAccess[action.payload.key] = action.payload.value;
    },
    updateDevice: (state, action: PayloadAction<Partial<DeviceForm>>) => {
      state.device = {...state.device, ...action.payload};
    },
    updateVehicle: (state, action: PayloadAction<Partial<VehicleForm>>) => {
      state.vehicle = {...state.vehicle, ...action.payload};
    },
    updatePayment: (state, action: PayloadAction<Partial<PaymentForm>>) => {
      state.payment = {...state.payment, ...action.payload};
    },
    updateVehicleDetail: (
      state,
      action: PayloadAction<Partial<VehicleDetailForm>>,
    ) => {
      state.vehicleDetail = {...state.vehicleDetail, ...action.payload};
    },
    setCustomField: (
      state,
      action: PayloadAction<{key: string; value: string}>,
    ) => {
      state.customFields[action.payload.key] = action.payload.value;
    },
    resetVehicleCreate: () => initialState,
  },
});

export const {
  setStep,
  nextStep,
  prevStep,
  updateTransporter,
  setTransporterAccess,
  updateDevice,
  updateVehicle,
  updatePayment,
  updateVehicleDetail,
  setCustomField,
  resetVehicleCreate,
} = vehicleCreateSlice.actions;

export default vehicleCreateSlice.reducer;
