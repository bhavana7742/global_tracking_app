import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../../constants/colors';

// ─── Text Input Field ────────────────────────────────────────────────────────

interface TextFieldProps extends TextInputProps {
  label: string;
  required?: boolean;
  hint?: string;
  isPassword?: boolean;
  showPass?: boolean;
  onTogglePass?: () => void;
  isDate?: boolean;
  isScan?: boolean;
  topRight?: React.ReactNode;
}

export const FormTextField: React.FC<TextFieldProps> = ({
  label,
  required,
  hint,
  isPassword,
  showPass,
  onTogglePass,
  isDate,
  isScan,
  topRight,
  ...inputProps
}) => (
  <View style={ff.container}>
    <View style={ff.labelRow}>
      <Text style={ff.label}>
        {label}
        {required && <Text style={ff.required}> *</Text>}
      </Text>
      {topRight}
    </View>
    <View style={ff.inputBox}>
      <TextInput
        style={ff.input}
        placeholderTextColor={Colors.placeholder}
        secureTextEntry={isPassword && !showPass}
        {...inputProps}
      />
      {isDate && <Icon name="calendar-today" size={20} color={Colors.textTertiary} />}
      {isPassword && (
        <TouchableOpacity onPress={onTogglePass} style={ff.iconBtn}>
          <Icon name={showPass ? 'visibility' : 'visibility-off'} size={20} color={Colors.textTertiary} />
        </TouchableOpacity>
      )}
      {isScan && <Icon name="qr-code-scanner" size={20} color={Colors.textTertiary} />}
      {!isDate && !isPassword && !isScan && (
        <Icon name="edit" size={18} color={Colors.textTertiary} />
      )}
    </View>
    {hint && <Text style={ff.hint}>{hint}</Text>}
  </View>
);

// ─── Dropdown Field ──────────────────────────────────────────────────────────

interface DropdownProps {
  label: string;
  required?: boolean;
  value: string;
  placeholder: string;
  onPress?: () => void;
}

export const FormDropdown: React.FC<DropdownProps> = ({
  label,
  required,
  value,
  placeholder,
  onPress,
}) => (
  <View style={ff.container}>
    <Text style={ff.label}>
      {label}
      {required && <Text style={ff.required}> *</Text>}
    </Text>
    <TouchableOpacity style={ff.inputBox} onPress={onPress} activeOpacity={0.7}>
      <Text style={[ff.dropText, !value && ff.placeholder]}>
        {value || placeholder}
      </Text>
      <Icon name="keyboard-arrow-down" size={22} color={Colors.textTertiary} />
    </TouchableOpacity>
  </View>
);

// ─── Toggle Row ──────────────────────────────────────────────────────────────

interface ToggleRowProps {
  label: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}

export const FormToggleRow: React.FC<ToggleRowProps> = ({label, value, onValueChange}) => (
  <View style={tf.row}>
    <Text style={tf.label}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{false: '#D0D0D0', true: Colors.primary}}
      thumbColor={Colors.white}
      ios_backgroundColor="#D0D0D0"
    />
  </View>
);

// ─── Checkbox Row ────────────────────────────────────────────────────────────

interface CheckboxRowProps {
  label: string;
  value: boolean;
  onPress: () => void;
}

export const FormCheckboxRow: React.FC<CheckboxRowProps> = ({label, value, onPress}) => (
  <TouchableOpacity style={cb.row} onPress={onPress} activeOpacity={0.7}>
    <View style={[cb.box, value && cb.boxChecked]}>
      {value && <Icon name="check" size={14} color={Colors.white} />}
    </View>
    <Text style={cb.label}>{label}</Text>
  </TouchableOpacity>
);

// ─── Radio Row ───────────────────────────────────────────────────────────────

interface RadioRowProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export const FormRadioRow: React.FC<RadioRowProps> = ({label, selected, onPress}) => (
  <TouchableOpacity style={cb.row} onPress={onPress} activeOpacity={0.7}>
    <View style={[rb.circle, selected && rb.circleSelected]}>
      {selected && <View style={rb.dot} />}
    </View>
    <Text style={cb.label}>{label}</Text>
  </TouchableOpacity>
);

// ─── Section Divider ─────────────────────────────────────────────────────────

export const Divider: React.FC = () => <View style={styles.divider} />;

// ─── Styles ──────────────────────────────────────────────────────────────────

const ff = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  required: {
    color: Colors.error,
  },
  hint: {
    fontSize: 11,
    color: Colors.textTertiary,
    marginTop: 3,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 50,
    backgroundColor: Colors.white,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    padding: 0,
  },
  dropText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  placeholder: {
    color: Colors.placeholder,
  },
  iconBtn: {
    padding: 4,
  },
});

const tf = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  label: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
    flex: 1,
    paddingRight: 12,
  },
});

const cb = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  box: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  boxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});

const rb = StyleSheet.create({
  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  circleSelected: {
    borderColor: Colors.primary,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
});

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 6,
  },
});
