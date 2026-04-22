import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';

interface Props {
  label: string;
  count: number;
  color: string;
  active: boolean;
  onPress: () => void;
}

const StatusFilterChip: React.FC<Props> = ({
  label,
  count,
  color,
  active,
  onPress,
}) => (
  <TouchableOpacity
    style={[
      styles.chip,
      active
        ? {backgroundColor: color}
        : {backgroundColor: '#FFFFFF', borderColor: color, borderWidth: 1.5},
    ]}
    onPress={onPress}
    activeOpacity={0.7}>
    <Text
      style={[
        styles.count,
        {color: active ? '#FFFFFF' : color},
      ]}>
      {count}
    </Text>
    <Text
      style={[
        styles.label,
        {color: active ? '#FFFFFF' : color},
      ]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 8,
    minWidth: 60,
  },
  count: {
    fontSize: 16,
    fontWeight: '800',
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 1,
  },
});

export default StatusFilterChip;
