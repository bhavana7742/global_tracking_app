import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {DashboardStackParamList} from '../types/navigation';
import DashboardScreen from '../screens/dashboard/DashboardScreen';

const Stack = createNativeStackNavigator<DashboardStackParamList>();

const DashboardStack: React.FC = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Dashboard" component={DashboardScreen} />
  </Stack.Navigator>
);

export default DashboardStack;
