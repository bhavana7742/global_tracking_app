import React from 'react';
import {View, Text, StyleSheet, Linking, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../constants/colors';
import {AppConstants} from '../../constants/appConstants';

const ContactUsScreen: React.FC = () => (
  <View style={styles.container}>
    <Icon name="support-agent" size={64} color={Colors.primary} />
    <Text style={styles.title}>Contact Us</Text>

    <TouchableOpacity
      style={styles.row}
      onPress={() => Linking.openURL(`tel:${AppConstants.SUPPORT_PHONE}`)}>
      <Icon name="phone" size={22} color={Colors.primary} />
      <Text style={styles.value}>{AppConstants.SUPPORT_PHONE}</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.row}
      onPress={() => Linking.openURL(`mailto:${AppConstants.SUPPORT_EMAIL}`)}>
      <Icon name="email" size={22} color={Colors.primary} />
      <Text style={styles.value}>{AppConstants.SUPPORT_EMAIL}</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background, padding: 20},
  title: {fontSize: 20, fontWeight: '600', color: Colors.textPrimary, marginTop: 16, marginBottom: 30},
  row: {flexDirection: 'row', alignItems: 'center', marginBottom: 16},
  value: {fontSize: 16, fontWeight: '600', color: Colors.primary, marginLeft: 10},
});

export default ContactUsScreen;
