import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {updateDevice} from '../../../store/slices/vehicleCreateSlice';
import {
  FormTextField,
  FormDropdown,
  FormToggleRow,
  FormCheckboxRow,
  FormRadioRow,
  Divider,
} from '../components/FormComponents';
import {Colors} from '../../../constants/colors';

const Step3AddDevice: React.FC = () => {
  const dispatch = useAppDispatch();
  const form = useAppSelector(s => s.vehicleCreate.device);
  const [showPass, setShowPass] = useState(false);
  const [showVidPass, setShowVidPass] = useState(false);

  const update = (field: any) => dispatch(updateDevice(field));

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>

      <FormTextField
        label="Imei"
        required
        placeholder="Add Imei"
        value={form.imei}
        onChangeText={v => update({imei: v})}
        keyboardType="numeric"
        isScan
        topRight={
          <TouchableOpacity>
            <Text style={styles.importLink}>Import From Inventory</Text>
          </TouchableOpacity>
        }
      />

      <FormTextField
        label="Sim Number"
        required
        placeholder="Add Sim Number"
        value={form.simNumber}
        onChangeText={v => update({simNumber: v})}
        keyboardType="numeric"
        hint="Only contains 24 digits"
      />

      <FormDropdown
        label="Sim Operator"
        required
        value={form.simOperator}
        placeholder="Select Sim Operator"
      />

      <FormTextField
        label="Secondary Sim Number"
        placeholder="Add Secondary Sim Number"
        value={form.secondarySimNumber}
        onChangeText={v => update({secondarySimNumber: v})}
        keyboardType="numeric"
        hint="Only contains 24 digits"
      />

      <FormDropdown
        label="Secondary Sim Operator"
        value={form.secondarySimOperator}
        placeholder="Select Secondary Sim Operator"
      />

      <FormDropdown
        label="Device Type"
        required
        value={form.deviceType}
        placeholder="Select Device Type"
      />

      <FormTextField
        label="Password"
        placeholder="Add Password"
        value={form.password}
        onChangeText={v => update({password: v})}
        isPassword
        showPass={showPass}
        onTogglePass={() => setShowPass(!showPass)}
      />

      <Divider />

      <FormToggleRow
        label="IsVideoDevice"
        value={form.isVideoDevice}
        onValueChange={v => update({isVideoDevice: v})}
      />

      {form.isVideoDevice && (
        <>
          <View style={styles.subFields}>
            <FormTextField
              label="Video Device Imei"
              required
              placeholder="Add Video Device Imei"
              value={form.videoDeviceImei}
              onChangeText={v => update({videoDeviceImei: v})}
            />
            <FormDropdown
              label="Video Device Type"
              required
              value={form.videoDeviceType}
              placeholder="Select Video Device Type"
            />
            <FormTextField
              label="Video Device Username"
              placeholder="Add Video Device Username"
              value={form.videoDeviceUsername}
              onChangeText={v => update({videoDeviceUsername: v})}
            />
            <FormTextField
              label="Video Device Password"
              placeholder="Add Video Device Password"
              value={form.videoDevicePassword}
              onChangeText={v => update({videoDevicePassword: v})}
              isPassword
              showPass={showVidPass}
              onTogglePass={() => setShowVidPass(!showVidPass)}
            />
          </View>
        </>
      )}

      <Divider />

      <FormToggleRow
        label="Attendance"
        value={form.attendance}
        onValueChange={v => update({attendance: v, attendanceType: ''})}
      />

      {form.attendance && (
        <View style={styles.radioGroup}>
          <FormRadioRow
            label="RFID"
            selected={form.attendanceType === 'RFID'}
            onPress={() => update({attendanceType: 'RFID'})}
          />
          <FormRadioRow
            label="IButton"
            selected={form.attendanceType === 'IButton'}
            onPress={() => update({attendanceType: 'IButton'})}
          />
        </View>
      )}

      <Divider />

      <FormToggleRow
        label="Timezone Setting"
        value={form.timezoneSetting}
        onValueChange={v => update({timezoneSetting: v})}
      />

      {form.timezoneSetting && (
        <View style={styles.timezoneRow}>
          <FormDropdown
            label=""
            value={form.timezoneSign}
            placeholder="+"
          />
          <View style={styles.tzInput}>
            <FormTextField
              label=""
              placeholder="Hours"
              value={form.timezoneHours}
              onChangeText={v => update({timezoneHours: v})}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.tzInput}>
            <FormTextField
              label=""
              placeholder="Minutes"
              value={form.timezoneMinutes}
              onChangeText={v => update({timezoneMinutes: v})}
              keyboardType="numeric"
            />
          </View>
        </View>
      )}

      <Divider />

      <View style={styles.checks}>
        <FormCheckboxRow
          label="Active"
          value={form.active}
          onPress={() => update({active: !form.active})}
        />
        <FormCheckboxRow
          label="Ignition wire connected in (+)ve"
          value={form.ignitionWirePositive}
          onPress={() => update({ignitionWirePositive: !form.ignitionWirePositive})}
        />
        <FormCheckboxRow
          label="Ignition wire not connected"
          value={form.ignitionWireNotConnected}
          onPress={() => update({ignitionWireNotConnected: !form.ignitionWireNotConnected})}
        />
        <FormCheckboxRow
          label="Air condition wire connected in (+)ve"
          value={form.airConditionWirePositive}
          onPress={() => update({airConditionWirePositive: !form.airConditionWirePositive})}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {flex: 1, backgroundColor: Colors.white},
  content: {padding: 16, paddingBottom: 20},
  importLink: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  subFields: {
    paddingLeft: 8,
    marginTop: 8,
  },
  radioGroup: {
    paddingLeft: 8,
    paddingTop: 4,
  },
  timezoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    marginTop: 8,
  },
  tzInput: {flex: 1},
  checks: {marginTop: 8},
});

export default Step3AddDevice;
