import {configureStore} from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import vehicleCreateReducer from './slices/vehicleCreateSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    vehicleCreate: vehicleCreateReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
