import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../../constants/colors';

const STEP_NAMES = [
  'Add Transporter',
  'Transporter Acce..',
  'Add Device',
  'Add Vehicle',
  'Payment Details',
  'Add Vehicle Detail',
  'Custom Fields',
];

const STEP_LABELS = [
  'Add Transporter',
  'Transporter Access Manage',
  'Add Device',
  'Add Vehicle',
  'Payment Details',
  'Add Vehicle Detail',
  'Custom Fields',
];

interface Props {
  step: number;
  totalSteps?: number;
  onBack: () => void;
  onSkip: () => void;
}

const WizardHeader: React.FC<Props> = ({step, totalSteps = 7, onBack, onSkip}) => {
  const progress = step / totalSteps;
  const prevLabel = step > 1 ? STEP_LABELS[step - 2] : null;
  const nextLabel = step < totalSteps ? STEP_LABELS[step] : null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={onBack} style={styles.headerBackBtn}>
          <Icon name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Vehicle</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.stepNav}>
        <TouchableOpacity onPress={onBack} style={styles.navBtn}>
          {step > 1 && (
            <>
              <Icon name="arrow-back" size={16} color={Colors.textPrimary} />
              <Text style={styles.navBtnText}>Back</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.stepInfo}>
          <Text style={styles.stepTitle}>{STEP_NAMES[step - 1]}</Text>
          <Text style={styles.stepCount}>Step {step}/{totalSteps}</Text>
        </View>

        <TouchableOpacity onPress={onSkip} style={[styles.navBtn, styles.navRight]}>
          <Text style={styles.skipText}>Skip</Text>
          <Icon name="arrow-forward" size={16} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, {width: `${progress * 100}%`}]} />
      </View>

      <View style={styles.stepLabels}>
        <View style={styles.labelLeft}>
          {prevLabel && (
            <>
              <Text style={styles.labelName}>{prevLabel}</Text>
              <Text style={styles.labelMeta}>Previous</Text>
            </>
          )}
        </View>
        <View style={styles.labelRight}>
          {nextLabel && (
            <>
              <Text style={[styles.labelName, styles.labelNameRight]}>{nextLabel}</Text>
              <Text style={[styles.labelMeta, styles.labelMetaRight]}>Next</Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
};

const TOP_PADDING = Platform.OS === 'ios' ? 50 : 16;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.white,
  },
  topHeader: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: TOP_PADDING,
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  headerBackBtn: {
    padding: 4,
    marginRight: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
  },
  headerSpacer: {
    width: 30,
  },
  stepNav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 60,
  },
  navRight: {
    justifyContent: 'flex-end',
  },
  navBtnText: {
    fontSize: 14,
    color: Colors.textPrimary,
    marginLeft: 2,
  },
  skipText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
    marginRight: 2,
  },
  stepInfo: {
    flex: 1,
    alignItems: 'center',
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  stepCount: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  progressTrack: {
    height: 4,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 16,
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  stepLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 4,
  },
  labelLeft: {
    alignItems: 'flex-start',
    flex: 1,
  },
  labelRight: {
    alignItems: 'flex-end',
    flex: 1,
  },
  labelName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  labelNameRight: {
    textAlign: 'right',
  },
  labelMeta: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
  labelMetaRight: {
    textAlign: 'right',
  },
});

export default WizardHeader;
