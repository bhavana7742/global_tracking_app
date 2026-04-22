import React from 'react';
import {ScrollView, View, Text, StyleSheet} from 'react-native';
import {useAppDispatch, useAppSelector} from '../../../store/hooks';
import {
  setTransporterAccess,
  TRANSPORTER_ACCESS_KEYS,
} from '../../../store/slices/vehicleCreateSlice';
import {FormToggleRow} from '../components/FormComponents';
import {Colors} from '../../../constants/colors';

const Step2TransporterAccess: React.FC = () => {
  const dispatch = useAppDispatch();
  const access = useAppSelector(s => s.vehicleCreate.transporterAccess);

  return (
    <ScrollView
      style={styles.scroll}
      showsVerticalScrollIndicator={false}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        <Text style={styles.headerLabel}>Role Name</Text>
        <Text style={styles.headerAssign}>Assign</Text>
      </View>

      <View style={styles.list}>
        {TRANSPORTER_ACCESS_KEYS.map(key => (
          <FormToggleRow
            key={key}
            label={key}
            value={!!access[key]}
            onValueChange={v =>
              dispatch(setTransporterAccess({key, value: v}))
            }
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {flex: 1, backgroundColor: Colors.white},
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  headerAssign: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: 16,
  },
});

export default Step2TransporterAccess;
