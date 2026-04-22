import {NavigatorScreenParams} from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
};

export type DashboardStackParamList = {
  Dashboard: undefined;
  VehicleDetail: {vehicleId: number};
};

export type DrawerParamList = {
  DashboardStack: NavigatorScreenParams<DashboardStackParamList>;
  LiveMap: undefined;
  AnalyticsDashboard: undefined;
  NewVehicle: undefined;
  Reports: undefined;
  Geofence: undefined;
  Settings: undefined;
  AnswerTicket: undefined;
  ContactUs: undefined;
  PrivacyPolicy: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<DrawerParamList>;
};
