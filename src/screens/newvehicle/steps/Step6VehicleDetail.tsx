import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {updateVehicleDetail} from '../../../store/slices/vehicleCreateSlice';
import {FormTextField, FormDropdown} from '../components/FormComponents';
import {Colors} from '../../../constants/colors';

const Step6VehicleDetail: React.FC = () => {
  const dispatch = useAppDispatch();
  const form = useAppSelector(s => s.vehicleCreate.vehicleDetail);

  const update = (field: any) => dispatch(updateVehicleDetail(field));

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>

      <FormDropdown
        label="Transporter"
        required
        value={form.transporter}
        placeholder="Select Transporter"
      />

      <FormDropdown
        label="Vehicle"
        required
        value={form.vehicle}
        placeholder="Select Vehicle"
      />

      <FormTextField
        label="Owner Name"
        placeholder="Add Owner Name"
        value={form.ownerName}
        onChangeText={v => update({ownerName: v})}
      />

      <FormDropdown
        label="Owned By"
        required
        value={form.ownedBy}
        placeholder="Select Owned By"
      />

      <FormTextField
        label="Vehicle Brand"
        placeholder="Add Vehicle Brand"
        value={form.vehicleBrand}
        onChangeText={v => update({vehicleBrand: v})}
      />

      <FormTextField
        label="Vehicle Model"
        placeholder="Add Vehicle Model"
        value={form.vehicleModel}
        onChangeText={v => update({vehicleModel: v})}
      />

      <FormDropdown
        label="Vehicle Body"
        required
        value={form.vehicleBody}
        placeholder="Select Vehicle Body"
      />

      <FormTextField
        label="Capacity"
        placeholder="0"
        value={form.capacity}
        onChangeText={v => update({capacity: v})}
        keyboardType="numeric"
      />

      <FormTextField
        label="Manufacture Date"
        placeholder="DD/MM/YYYY"
        value={form.manufactureDate}
        onChangeText={v => update({manufactureDate: v})}
        isDate
        editable={false}
      />

      <FormTextField
        label="Purchase Date"
        placeholder="DD/MM/YYYY"
        value={form.purchaseDate}
        onChangeText={v => update({purchaseDate: v})}
        isDate
        editable={false}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {flex: 1, backgroundColor: Colors.white},
  content: {padding: 16, paddingBottom: 20},
});

export default Step6VehicleDetail;
