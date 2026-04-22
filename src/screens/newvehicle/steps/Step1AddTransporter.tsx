import React, {useState} from 'react';
import {ScrollView, View, StyleSheet} from 'react-native';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {updateTransporter} from '../../../store/slices/vehicleCreateSlice';
import {
  FormTextField,
  FormDropdown,
  FormCheckboxRow,
} from '../components/FormComponents';
import {Colors} from '../../../constants/colors';

const TIMEZONES = [
  '(GMT+5:30) Asia/Calcutta',
  '(GMT+0:00) UTC',
  '(GMT+1:00) Europe/London',
  '(GMT+3:00) Africa/Kinshasa',
];

const INACTIVE_TIMES = ['1', '2', '3', '6', '12', '24'];
const LANGUAGES = ['English', 'French', 'Arabic'];

const Step1AddTransporter: React.FC = () => {
  const dispatch = useAppDispatch();
  const form = useAppSelector(s => s.vehicleCreate.transporter);
  const [showPass, setShowPass] = useState(false);
  const [showConfPass, setShowConfPass] = useState(false);

  const update = (field: any) => dispatch(updateTransporter(field));

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>

      <FormTextField
        label="Username"
        required
        placeholder="Add Username"
        value={form.username}
        onChangeText={v => update({username: v})}
        autoCapitalize="none"
        hint="Only contains [ A-z, 0-9, _, -, *, @ ]"
      />

      <FormTextField
        label="Password"
        required
        placeholder="Add Password"
        value={form.password}
        onChangeText={v => update({password: v})}
        isPassword
        showPass={showPass}
        onTogglePass={() => setShowPass(!showPass)}
      />

      <FormTextField
        label="Confirm Password"
        required
        placeholder="Add Confirm Password"
        value={form.confirmPassword}
        onChangeText={v => update({confirmPassword: v})}
        isPassword
        showPass={showConfPass}
        onTogglePass={() => setShowConfPass(!showConfPass)}
      />

      <FormTextField
        label="Company Name"
        required
        placeholder="Add Company Name"
        value={form.companyName}
        onChangeText={v => update({companyName: v})}
      />

      <FormDropdown
        label="Timezone"
        required
        value={form.timezone}
        placeholder="Select Timezone"
      />

      <FormDropdown
        label="Inactive Time"
        required
        value={form.inactiveTime}
        placeholder="Select Inactive Time"
      />

      <FormDropdown
        label="Language"
        required
        value={form.language}
        placeholder="Select Language"
      />

      <FormTextField
        label="Name"
        placeholder="Add Name"
        value={form.name}
        onChangeText={v => update({name: v})}
      />

      <FormTextField
        label="Email"
        placeholder="Add Email"
        value={form.email}
        onChangeText={v => update({email: v})}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <FormTextField
        label="Phone"
        placeholder="Add Phone"
        value={form.phone}
        onChangeText={v => update({phone: v})}
        keyboardType="phone-pad"
      />

      <FormTextField
        label="Address"
        placeholder="Add Address"
        value={form.address}
        onChangeText={v => update({address: v})}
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
        label="Subscription Extend Date"
        placeholder="DD/MM/YYYY"
        value={form.subscriptionExtendDate}
        onChangeText={v => update({subscriptionExtendDate: v})}
        isDate
        editable={false}
      />

      <FormTextField
        label="Subscription Expiry Count"
        placeholder="10"
        value={form.subscriptionExpiryCount}
        onChangeText={v => update({subscriptionExpiryCount: v})}
        keyboardType="numeric"
      />

      <FormTextField
        label="Maximum Radius for Nearest POI(KM)"
        placeholder="Add Maximum Radius for Nearest POI(KM)"
        value={form.maxRadiusPOI}
        onChangeText={v => update({maxRadiusPOI: v})}
        keyboardType="numeric"
      />

      <FormTextField
        label="Minimum Distance For Address (KM)"
        placeholder="Add Minimum Distance For Address (KM)"
        value={form.minDistanceAddress}
        onChangeText={v => update({minDistanceAddress: v})}
        keyboardType="numeric"
      />

      <FormTextField
        label="Data Restriction (in Days)"
        placeholder=""
        value={form.dataRestriction}
        onChangeText={v => update({dataRestriction: v})}
        keyboardType="numeric"
      />

      <View style={styles.checks}>
        <FormCheckboxRow
          label="Active"
          value={form.active}
          onPress={() => update({active: !form.active})}
        />
        <FormCheckboxRow
          label="Overwrite Subscription for all vehicles"
          value={form.overwriteSubscription}
          onPress={() => update({overwriteSubscription: !form.overwriteSubscription})}
        />
        <FormCheckboxRow
          label="Should vehicle inactive after subscription expire"
          value={form.inactiveAfterExpiry}
          onPress={() => update({inactiveAfterExpiry: !form.inactiveAfterExpiry})}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {flex: 1, backgroundColor: Colors.white},
  content: {padding: 16, paddingBottom: 20},
  checks: {marginTop: 8},
});

export default Step1AddTransporter;
