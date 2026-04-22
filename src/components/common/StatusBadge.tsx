import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {StatusColorMap, Colors} from '../../constants/colors';

interface Props {
  status: string;
}

const StatusBadge: React.FC<Props> = ({status}) => {
  const color = StatusColorMap[status] || Colors.textTertiary;

  return (
    <View style={[styles.badge, {backgroundColor: color + '22', borderColor: color}]}>
      <View style={[styles.dot, {backgroundColor: color}]} />
      <Text style={[styles.text, {color}]}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  text: {
    fontSize: 10,
    fontWeight: '600',
  },
});

export default StatusBadge;
