import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {transporterService} from '../../services/transporterService';
import {deviceService} from '../../services/deviceService';
import {vehicleApiService} from '../../services/vehicleApiService';
import {apiClient} from '../../services/apiClient';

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
  // API state
  createdTransporterId: string | null;
  createdDeviceId: string | null;
  createdVehicleId: string | null;
  isSubmitting: boolean;
  submitError: string | null;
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
  createdTransporterId: null,
  createdDeviceId: null,
  createdVehicleId: null,
  isSubmitting: false,
  submitError: null,
};

// ── Async Thunks for API submission ──────────────────────────────────────────

export const submitTransporter = createAsyncThunk(
  'vehicleCreate/submitTransporter',
  async (_, {getState, rejectWithValue}) => {
    const state = getState() as {vehicleCreate: VehicleCreateState};
    const form = state.vehicleCreate.transporter;
    try {
      const response = await transporterService.createTransporter({
        username: form.username,
        password: form.password,
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        companyName: form.companyName,
        timezone: form.timezone,
        inactiveTime: form.inactiveTime,
        language: form.language,
        subscriptionStartDate: form.subscriptionStartDate,
        subscriptionDueDate: form.subscriptionDueDate,
        subscriptionExtendDate: form.subscriptionExtendDate,
        subscriptionExpiryCount: form.subscriptionExpiryCount,
        maxRadiusPOI: form.maxRadiusPOI,
        minDistanceAddress: form.minDistanceAddress,
        dataRestriction: form.dataRestriction,
        active: form.active,
        overwriteSubscription: form.overwriteSubscription,
        inactiveAfterExpiry: form.inactiveAfterExpiry,
      });
      const id = response?.data?.id ?? response?.id;
      return id as string;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to create transporter');
    }
  },
);

export const submitTransporterAccess = createAsyncThunk(
  'vehicleCreate/submitTransporterAccess',
  async (_, {getState, rejectWithValue}) => {
    const state = getState() as {vehicleCreate: VehicleCreateState};
    const {createdTransporterId, transporterAccess} = state.vehicleCreate;
    if (!createdTransporterId) {
      // No transporter created yet - skip silently
      return;
    }
    try {
      await transporterService.updateTransporterAccess(
        createdTransporterId,
        transporterAccess,
      );
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to update transporter access');
    }
  },
);

export const submitDevice = createAsyncThunk(
  'vehicleCreate/submitDevice',
  async (_, {getState, rejectWithValue}) => {
    const state = getState() as {vehicleCreate: VehicleCreateState};
    const form = state.vehicleCreate.device;
    try {
      const response = await deviceService.createDevice({
        imei: form.imei,
        simNo: form.simNumber,
        operator: form.simOperator,
        secondarySimNumber: form.secondarySimNumber,
        secondarySimOperator: form.secondarySimOperator,
        deviceType: form.deviceType,
        password: form.password,
        isVideoDevice: form.isVideoDevice,
        videoImei: form.videoDeviceImei,
        videoDeviceType: form.videoDeviceType,
        videoDeviceUsername: form.videoDeviceUsername,
        videoDevicePassword: form.videoDevicePassword,
        attendance: form.attendance,
        attendanceType: form.attendanceType,
        timezoneSetting: form.timezoneSetting,
        timezoneSign: form.timezoneSign,
        timezoneHours: form.timezoneHours,
        timezoneMinutes: form.timezoneMinutes,
        active: form.active,
        ignitionWirePositive: form.ignitionWirePositive,
        ignWireNotConnected: form.ignitionWireNotConnected,
        acWire: form.airConditionWirePositive,
      });
      const id = response?.data?.id ?? response?.id;
      return id as string;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to create device');
    }
  },
);

export const submitVehicle = createAsyncThunk(
  'vehicleCreate/submitVehicle',
  async (_, {getState, rejectWithValue}) => {
    const state = getState() as {vehicleCreate: VehicleCreateState};
    const {vehicle, createdTransporterId, createdDeviceId} = state.vehicleCreate;
    try {
      const response = await vehicleApiService.createVehicle({
        vehicleNo: vehicle.vehicleNumber,
        vehicleType: vehicle.vehicleType,
        mileage: vehicle.mileage,
        overspeed: vehicle.overspeed,
        idleTimeHours: vehicle.idleTimeHours,
        idleTimeMinutes: vehicle.idleTimeMinutes,
        deviceId: createdDeviceId ?? vehicle.device,
        transporterId: createdTransporterId ?? vehicle.transporter,
        subscriptionStartDate: vehicle.subscriptionStartDate,
        subscriptionDueDate: vehicle.subscriptionDueDate,
        currentOdometerReading: vehicle.currentOdometerReading,
        vehicleNickname: vehicle.vehicleNickname,
        remark: vehicle.remark,
        durationOdometer: vehicle.durationOdometer,
        chassisNumber: vehicle.chassisNumber,
        motorNumber: vehicle.motorNumber,
        parkingViolationAlarm: vehicle.parkingViolationAlarm,
        autoRenewal: vehicle.autoRenewal,
      });
      const id = response?.data?.id ?? response?.id;
      return id as string;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to create vehicle');
    }
  },
);

export const submitPaymentDetails = createAsyncThunk(
  'vehicleCreate/submitPaymentDetails',
  async (_, {getState, rejectWithValue}) => {
    const state = getState() as {vehicleCreate: VehicleCreateState};
    const {createdVehicleId, payment} = state.vehicleCreate;
    if (!createdVehicleId) {
      return rejectWithValue('No vehicle created yet');
    }
    try {
      await vehicleApiService.updateVehicle(createdVehicleId, {
        paymentType: payment.type,
        sellingPrice: payment.sellingPrice,
        paymentTerm: payment.paymentTerm,
        installationDate: payment.installationDate,
        rentalDueDate: payment.rentalDueDate,
        technicianName: payment.technicianName,
        rental: payment.rental,
        paymentRemark: payment.remark,
      });
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to save payment details');
    }
  },
);

export const submitVehicleDetail = createAsyncThunk(
  'vehicleCreate/submitVehicleDetail',
  async (_, {getState, rejectWithValue}) => {
    const state = getState() as {vehicleCreate: VehicleCreateState};
    const {createdVehicleId, vehicleDetail} = state.vehicleCreate;
    if (!createdVehicleId) {
      return rejectWithValue('No vehicle created yet');
    }
    try {
      await vehicleApiService.updateVehicle(createdVehicleId, {
        ownerName: vehicleDetail.ownerName,
        ownedBy: vehicleDetail.ownedBy,
        vehicleBrand: vehicleDetail.vehicleBrand,
        vehicleModel: vehicleDetail.vehicleModel,
        vehicleBody: vehicleDetail.vehicleBody,
        capacity: vehicleDetail.capacity,
        manufactureDate: vehicleDetail.manufactureDate,
        purchaseDate: vehicleDetail.purchaseDate,
      });
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to save vehicle details');
    }
  },
);

export const submitCustomFields = createAsyncThunk(
  'vehicleCreate/submitCustomFields',
  async (_, {getState, rejectWithValue}) => {
    const state = getState() as {vehicleCreate: VehicleCreateState};
    const {createdVehicleId, customFields} = state.vehicleCreate;
    if (!createdVehicleId || Object.keys(customFields).length === 0) {
      return;
    }
    try {
      await apiClient(`/api/v1/vehicles/${createdVehicleId}`, {
        method: 'PATCH',
        body: JSON.stringify({customFields}),
      });
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to save custom fields');
    }
  },
);

// ── Slice ──────────────────────────────────────────────────────────────────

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
    clearSubmitError: state => {
      state.submitError = null;
    },
    resetVehicleCreate: () => initialState,
  },
  extraReducers: builder => {
    // submitTransporter
    builder
      .addCase(submitTransporter.pending, state => {
        state.isSubmitting = true;
        state.submitError = null;
      })
      .addCase(submitTransporter.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.createdTransporterId = action.payload ?? null;
        state.currentStep = 2;
      })
      .addCase(submitTransporter.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = (action.payload as string) || 'Failed to create transporter';
      });

    // submitTransporterAccess
    builder
      .addCase(submitTransporterAccess.pending, state => {
        state.isSubmitting = true;
        state.submitError = null;
      })
      .addCase(submitTransporterAccess.fulfilled, state => {
        state.isSubmitting = false;
        state.currentStep = 3;
      })
      .addCase(submitTransporterAccess.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = (action.payload as string) || 'Failed to update access';
      });

    // submitDevice
    builder
      .addCase(submitDevice.pending, state => {
        state.isSubmitting = true;
        state.submitError = null;
      })
      .addCase(submitDevice.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.createdDeviceId = action.payload ?? null;
        state.currentStep = 4;
      })
      .addCase(submitDevice.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = (action.payload as string) || 'Failed to create device';
      });

    // submitVehicle
    builder
      .addCase(submitVehicle.pending, state => {
        state.isSubmitting = true;
        state.submitError = null;
      })
      .addCase(submitVehicle.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.createdVehicleId = action.payload ?? null;
        state.currentStep = 5;
      })
      .addCase(submitVehicle.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = (action.payload as string) || 'Failed to create vehicle';
      });

    // submitPaymentDetails
    builder
      .addCase(submitPaymentDetails.pending, state => {
        state.isSubmitting = true;
        state.submitError = null;
      })
      .addCase(submitPaymentDetails.fulfilled, state => {
        state.isSubmitting = false;
        state.currentStep = 6;
      })
      .addCase(submitPaymentDetails.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = (action.payload as string) || 'Failed to save payment';
      });

    // submitVehicleDetail
    builder
      .addCase(submitVehicleDetail.pending, state => {
        state.isSubmitting = true;
        state.submitError = null;
      })
      .addCase(submitVehicleDetail.fulfilled, state => {
        state.isSubmitting = false;
        state.currentStep = 7;
      })
      .addCase(submitVehicleDetail.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = (action.payload as string) || 'Failed to save vehicle detail';
      });

    // submitCustomFields
    builder
      .addCase(submitCustomFields.pending, state => {
        state.isSubmitting = true;
        state.submitError = null;
      })
      .addCase(submitCustomFields.fulfilled, state => {
        state.isSubmitting = false;
      })
      .addCase(submitCustomFields.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError = (action.payload as string) || 'Failed to save custom fields';
      });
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
  clearSubmitError,
  resetVehicleCreate,
} = vehicleCreateSlice.actions;

export default vehicleCreateSlice.reducer;
