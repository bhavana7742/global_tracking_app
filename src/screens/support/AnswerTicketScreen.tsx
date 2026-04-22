import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../constants/colors';

const AnswerTicketScreen: React.FC = () => (
  <View style={styles.container}>
    <Icon name="question-answer" size={64} color={Colors.primary} />
    <Text style={styles.title}>Answer Ticket</Text>
    <Text style={styles.subtitle}>Coming Soon</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background},
  title: {fontSize: 20, fontWeight: '600', color: Colors.textPrimary, marginTop: 16},
  subtitle: {fontSize: 14, color: Colors.textTertiary, marginTop: 4},
});

export default AnswerTicketScreen;
