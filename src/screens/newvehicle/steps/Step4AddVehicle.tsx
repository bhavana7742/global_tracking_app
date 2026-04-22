import React from 'react';
import {ScrollView, View, Text, StyleSheet} from 'react-native';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {updateVehicle} from '../../../store/slices/vehicleCreateSlice';
import {
  FormTextField,
  FormDropdown,
  FormCheckboxRow,
  Divider,
} from '../components/FormComponents';
import {Colors} from '../../../constants/colors';

const Step4AddVehicle: React.FC = () => {
  const dispatch = useAppDispatch();
  const form = useAppSelector(s => s.vehicleCreate.vehicle);

  const update = (field: any) => dispatch(updateVehicle(field));

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>

      <FormTextField
        label="Vehicle"
        required
        placeholder="Add Vehicle Number"
        value={form.vehicleNumber}
        onChangeText={v => update({vehicleNumber: v})}
        autoCapitalize="characters"
        hint="Only contains [ A-z, 0-9, _, -, *, @ ]"
      />

      <FormTextField
        label="Mileage"
        required
        placeholder="1"
        value={form.mileage}
        onChangeText={v => update({mileage: v})}
        keyboardType="numeric"
      />

      <FormDropdown
        label="Vehicle Type"
        required
        value={form.vehicleType}
        placeholder="Select Vehicle Type"
      />

      <FormTextField
        label="Overspeed"
        required
        placeholder="Add Overspeed"
        value={form.overspeed}
        onChangeText={v => update({overspeed: v})}
        keyboardType="numeric"
      />

      {/* Idle Time */}
      <View style={styles.idleRow}>
        <Text style={styles.idleLabel}>
          Idle Time <Text style={styles.helpIcon}>ⓘ</Text>
        </Text>
        <View style={styles.idleDrops}>
          <View style={styles.idleDrop}>
            <FormDropdown
              label=""
              value={form.idleTimeHours}
              placeholder="Select Hours"
            />
          </View>
          <View style={styles.idleDrop}>
            <FormDropdown
              label=""
              value={form.idleTimeMinutes}
              placeholder="Select Minutes"
            />
          </View>
        </View>
      </View>

      <FormDropdown
        label="Device"
        required
        value={form.device}
        placeholder="Select Device"
      />

      <FormDropdown
        label="Transporter"
        required
        value={form.transporter}
        placeholder="Select Transporter"
      />

      <FormDropdown
        label="Attach Coin"
        required
        value={form.attachCoin}
        placeholder="Select"
      />

      <FormTextField
        label="Subscription Start Date"
        required
        placeholder="DD/MM/YYYY"
        value={form.subscriptionStartDate}
        onChangeText={v => update({subscriptionStartDate: v})}
        isDate
        editable={false}
      />

      <FormTextField
        label="Subscription Due Date"
        required
        placeholder="DD/MM/YYYY"
        value={form.subscriptionDueDate}
        onChangeText={v => update({subscriptionDueDate: v})}
        isDate
        editable={false}
      />

      <FormTextField
        label="Current Odometer Reading"
        placeholder="0"
        value={form.currentOdometerReading}
        onChangeText={v => update({currentOdometerReading: v})}
        keyboardType="numeric"
      />

      <FormTextField
        label="Vehicle Nickname"
        placeholder="Add Vehicle Nickname"
        value={form.vehicleNickname}
        onChangeText={v => update({vehicleNickname: v})}
      />

      <FormTextField
        label="Remark"
        placeholder="Add Remark"
        value={form.remark}
        onChangeText={v => update({remark: v})}
      />

      <FormTextField
        label="Duration Odometer"
        placeholder="0"
        value={form.durationOdometer}
        onChangeText={v => update({durationOdometer: v})}
        keyboardType="numeric"
      />

      <FormTextField
        label="Remark 2"
        placeholder="Add Remark 2"
        value={form.remark2}
        onChangeText={v => update({remark2: v})}
      />

      <FormTextField
        label="Chassis Number"
        placeholder="Add Chassis Number"
        value={form.chassisNumber}
        onChangeText={v => update({chassisNumber: v})}
      />

      <FormTextField
        label="Motor Number"
        placeholder="Add Motor Number"
        value={form.motorNumber}
        onChangeText={v => update({motorNumber: v})}
      />

      <Divider />

      <View style={styles.checks}>
        <FormCheckboxRow
          label="Parking violation alarm on Ignition on"
          value={form.parkingViolationAlarm}
          onPress={() => update({parkingViolationAlarm: !form.parkingViolationAlarm})}
        />
        <FormCheckboxRow
          label="Auto renewal"
          value={form.autoRenewal}
          onPress={() => update({autoRenewal: !form.autoRenewal})}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {flex: 1, backgroundColor: Colors.white},
  content: {padding: 16, paddingBottom: 20},
  idleRow: {marginBottom: 14},
  idleLabel: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
    marginBottom: 6,
  },
  helpIcon: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  idleDrops: {
    flexDirection: 'row',
    gap: 8,
  },
  idleDrop: {flex: 1},
  checks: {marginTop: 8},
});

export default Step4AddVehicle;
