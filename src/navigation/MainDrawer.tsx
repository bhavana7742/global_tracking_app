import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {DrawerParamList} from '../types/navigation';
import {Colors} from '../constants/colors';
import DrawerContent from '../components/common/DrawerContent';
import DashboardStack from './DashboardStack';
import LiveMapScreen from '../screens/livemap/LiveMapScreen';
import AnalyticsDashboardScreen from '../screens/analytics/AnalyticsDashboardScreen';
import NewVehicleScreen from '../screens/newvehicle/NewVehicleScreen';
import ReportsScreen from '../screens/reports/ReportsScreen';
import GeofenceScreen from '../screens/geofence/GeofenceScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import AnswerTicketScreen from '../screens/support/AnswerTicketScreen';
import ContactUsScreen from '../screens/support/ContactUsScreen';
import PrivacyPolicyScreen from '../screens/about/PrivacyPolicyScreen';

const Drawer = createDrawerNavigator<DrawerParamList>();

const screenOptions = {
  headerStyle: {backgroundColor: Colors.primary},
  headerTintColor: Colors.white,
  headerTitleStyle: {fontWeight: '600' as const, fontSize: 16},
};

const MainDrawer: React.FC = () => (
  <Drawer.Navigator
    drawerContent={props => <DrawerContent {...props} />}
    screenOptions={{
      drawerStyle: {backgroundColor: Colors.white, width: 280},
      ...screenOptions,
    }}>
    <Drawer.Screen
      name="DashboardStack"
      component={DashboardStack}
      options={{headerShown: false, title: 'Dashboard'}}
    />
    <Drawer.Screen name="LiveMap" component={LiveMapScreen} options={{title: 'Live Map'}} />
    <Drawer.Screen
      name="AnalyticsDashboard"
      component={AnalyticsDashboardScreen}
      options={{title: 'Analytics Dashboard'}}
    />
    <Drawer.Screen name="NewVehicle" component={NewVehicleScreen} options={{headerShown: false, title: 'New Vehicle'}} />
    <Drawer.Screen name="Reports" component={ReportsScreen} options={{title: 'Reports'}} />
    <Drawer.Screen name="Geofence" component={GeofenceScreen} options={{title: 'Geofence'}} />
    <Drawer.Screen name="Settings" component={SettingsScreen} options={{title: 'Settings'}} />
    <Drawer.Screen name="AnswerTicket" component={AnswerTicketScreen} options={{title: 'Answer Ticket'}} />
    <Drawer.Screen name="ContactUs" component={ContactUsScreen} options={{title: 'Contact Us'}} />
    <Drawer.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} options={{title: 'Privacy Policy'}} />
  </Drawer.Navigator>
);

export default MainDrawer;
