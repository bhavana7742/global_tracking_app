import React from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../constants/colors';

const reports = [
  'Distance Report',
  'Travel Summary',
  'Trip Report',
  'Stoppage Report',
  'Idle Report',
  'Geofence Report',
  'Speed Report',
  'Fuel Report',
  'Driving Behaviour',
  'Alert Summary',
  'AC Report',
  'Ignition Report',
];

const ReportsScreen: React.FC = () => (
  <ScrollView style={styles.container}>
    {reports.map(report => (
      <TouchableOpacity key={report} style={styles.item} activeOpacity={0.7}>
        <Icon name="description" size={22} color={Colors.primary} />
        <Text style={styles.label}>{report}</Text>
        <Icon name="chevron-right" size={22} color={Colors.textTertiary} />
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.background},
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  label: {flex: 1, fontSize: 15, color: Colors.textPrimary, marginLeft: 14},
});

export default ReportsScreen;
