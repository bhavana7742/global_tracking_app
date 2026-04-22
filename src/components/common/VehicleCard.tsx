import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Vehicle} from '../../types/vehicle';
import {StatusColorMap, Colors} from '../../constants/colors';
import VehicleImage from './VehicleImage';

interface Props {
  vehicle: Vehicle;
  onPress?: (id: number) => void;
}

const VehicleCard: React.FC<Props> = ({vehicle, onPress}) => {
  const statusColor = StatusColorMap[vehicle.currentStatus] || Colors.textTertiary;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress?.(vehicle.id)}
      activeOpacity={0.7}>
      {/* Top section: image + info + actions */}
      <View style={styles.topRow}>
        {/* Vehicle image */}
        <View style={styles.imageContainer}>
          <VehicleImage vType={vehicle.vType} status={vehicle.currentStatus} size={70} />
          <View style={styles.plateRow}>
            <View style={[styles.statusDot, {backgroundColor: statusColor}]} />
            <Text style={styles.plateText} numberOfLines={1}>
              {vehicle.vehicleNo}
            </Text>
          </View>
          <Text style={styles.typeText}>({vehicle.vType.toUpperCase()})</Text>
        </View>

        {/* Data grid */}
        <View style={styles.dataGrid}>
          <DataRow label="Last Updated" value={vehicle.lu} dotColor={statusColor} />
          <DataRow label="Today km" value={`${vehicle.km}  km`} dotColor="#EE5253" />
          <DataRow label="Speed" value={`${vehicle.spd} km/h`} dotColor={Colors.statusRunning} />
          <DataRow
            label="Fuel Used"
            value={vehicle.extPower}
            dotColor={Colors.statusIdle}
          />
          <DataRow label="Since" value={vehicle.since} dotColor={Colors.primary} />
        </View>

        {/* Right action icons */}
        <View style={styles.actions}>
          <Icon name="settings" size={18} color={Colors.textTertiary} />
          <Icon name="description" size={18} color={Colors.statusRunning} style={styles.actionIcon} />
          <Icon name="bar-chart" size={18} color={Colors.statusRunning} style={styles.actionIcon} />
          <View style={styles.calendarBadge}>
            <Icon name="event" size={18} color={Colors.textTertiary} />
            <View style={styles.badgeCircle}>
              <Text style={styles.badgeText}>14</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Address */}
      <View style={styles.addressRow}>
        <View style={[styles.addressDot, {backgroundColor: statusColor}]} />
        <Text style={styles.addressText} numberOfLines={2}>
          {vehicle.address}, Democratic Republic of the Congo
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const DataRow: React.FC<{label: string; value: string; dotColor: string}> = ({
  label,
  value,
  dotColor,
}) => (
  <View style={styles.dataRow}>
    <Text style={styles.dataLabel}>{label}</Text>
    <View style={styles.dataValueRow}>
      <View style={[styles.dataDot, {backgroundColor: dotColor}]} />
      <Text style={styles.dataValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 0,
    marginVertical: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  imageContainer: {
    alignItems: 'center',
    width: 90,
    marginRight: 4,
  },
  plateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  plateText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  typeText: {
    fontSize: 10,
    color: Colors.textTertiary,
    marginTop: 1,
  },
  dataGrid: {
    flex: 1,
    marginLeft: 4,
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  dataLabel: {
    fontSize: 11,
    color: Colors.textTertiary,
    width: 80,
  },
  dataValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dataDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  dataValue: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textPrimary,
    flex: 1,
  },
  actions: {
    alignItems: 'center',
    paddingLeft: 6,
  },
  actionIcon: {
    marginTop: 10,
  },
  calendarBadge: {
    marginTop: 10,
    position: 'relative',
  },
  badgeCircle: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: Colors.textTertiary,
    borderRadius: 7,
    width: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: Colors.white,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    paddingTop: 6,
  },
  addressDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 4,
    marginRight: 6,
  },
  addressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: 16,
  },
});

export default VehicleCard;
