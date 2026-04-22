import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {updatePayment} from '../../../store/slices/vehicleCreateSlice';
import {FormTextField, FormDropdown} from '../components/FormComponents';
import {Colors} from '../../../constants/colors';

const Step5PaymentDetails: React.FC = () => {
  const dispatch = useAppDispatch();
  const form = useAppSelector(s => s.vehicleCreate.payment);

  const update = (field: any) => dispatch(updatePayment(field));

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>

      <FormDropdown
        label="Type"
        required
        value={form.type}
        placeholder="Select Type"
      />

      <FormDropdown
        label="Transporter"
        required
        value={form.transporter}
        placeholder="Select Transporter"
      />

      <FormTextField
        label="Selling Price"
        placeholder="0"
        value={form.sellingPrice}
        onChangeText={v => update({sellingPrice: v})}
        keyboardType="numeric"
      />

      <FormDropdown
        label="Payment Term"
        required
        value={form.paymentTerm}
        placeholder="Select Payment Term"
      />

      <FormTextField
        label="Installation Date"
        placeholder="DD/MM/YYYY"
        value={form.installationDate}
        onChangeText={v => update({installationDate: v})}
        isDate
        editable={false}
      />

      <FormTextField
        label="Rental Due Date"
        placeholder="DD/MM/YYYY"
        value={form.rentalDueDate}
        onChangeText={v => update({rentalDueDate: v})}
        isDate
        editable={false}
      />

      <FormTextField
        label="Technician Name"
        placeholder="Add Technician Name"
        value={form.technicianName}
        onChangeText={v => update({technicianName: v})}
      />

      <FormTextField
        label="Rental"
        placeholder="Add Rental"
        value={form.rental}
        onChangeText={v => update({rental: v})}
        keyboardType="numeric"
      />

      <FormTextField
        label="Remark"
        placeholder="Add Remark"
        value={form.remark}
        onChangeText={v => update({remark: v})}
        maxLength={50}
        hint="Max 50 chars"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {flex: 1, backgroundColor: Colors.white},
  content: {padding: 16, paddingBottom: 20},
});

export default Step5PaymentDetails;
