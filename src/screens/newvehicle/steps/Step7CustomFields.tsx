import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../../constants/colors';

const Step7CustomFields: React.FC = () => (
  <View style={styles.container}>
    <Icon name="tune" size={56} color={Colors.border} />
    <Text style={styles.title}>No Custom Fields</Text>
    <Text style={styles.subtitle}>
      Custom fields can be configured in Settings
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: Colors.white,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textTertiary,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default Step7CustomFields;
