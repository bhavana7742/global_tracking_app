import React, {useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../constants/colors';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {
  prevStep,
  resetVehicleCreate,
  clearSubmitError,
  submitTransporter,
  submitTransporterAccess,
  submitDevice,
  submitVehicle,
  submitPaymentDetails,
  submitVehicleDetail,
  submitCustomFields,
} from '../../store/slices/vehicleCreateSlice';
import Step1AddTransporter from './steps/Step1AddTransporter';
import Step2TransporterAccess from './steps/Step2TransporterAccess';
import Step3AddDevice from './steps/Step3AddDevice';
import Step4AddVehicle from './steps/Step4AddVehicle';
import Step5PaymentDetails from './steps/Step5PaymentDetails';
import Step6VehicleDetail from './steps/Step6VehicleDetail';
import Step7CustomFields from './steps/Step7CustomFields';

const TOTAL_STEPS = 7;

const STEP_TITLES = [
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

const STEP_COMPONENTS = [
  Step1AddTransporter,
  Step2TransporterAccess,
  Step3AddDevice,
  Step4AddVehicle,
  Step5PaymentDetails,
  Step6VehicleDetail,
  Step7CustomFields,
];

const NewVehicleScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector(s => s.vehicleCreate.currentStep);
  const isSubmitting = useAppSelector(s => s.vehicleCreate.isSubmitting);
  const submitError = useAppSelector(s => s.vehicleCreate.submitError);

  // Show error alert when submit fails
  useEffect(() => {
    if (submitError) {
      Alert.alert('Error', submitError, [
        {text: 'OK', onPress: () => dispatch(clearSubmitError())},
      ]);
    }
  }, [submitError, dispatch]);

  const StepContent = STEP_COMPONENTS[currentStep - 1];
  const progress = currentStep / TOTAL_STEPS;
  const prevLabel = currentStep > 1 ? STEP_LABELS[currentStep - 2] : null;
  const nextLabel = currentStep < TOTAL_STEPS ? STEP_LABELS[currentStep] : null;

  const handleBack = () => {
    if (currentStep === 1) {
      Alert.alert('Exit', 'Discard vehicle creation?', [
        {text: 'Cancel'},
        {
          text: 'Exit',
          onPress: () => {
            dispatch(resetVehicleCreate());
            navigation.goBack();
          },
        },
      ]);
    } else {
      dispatch(prevStep());
    }
  };

  const handleSkip = () => {
    if (currentStep < TOTAL_STEPS) {
      // Skip advances step without API call
      dispatch({type: 'vehicleCreate/nextStep'});
    } else {
      handleFinish();
    }
  };

  const handleSave = async () => {
    switch (currentStep) {
      case 1:
        dispatch(submitTransporter());
        break;
      case 2:
        dispatch(submitTransporterAccess());
        break;
      case 3:
        dispatch(submitDevice());
        break;
      case 4:
        dispatch(submitVehicle());
        break;
      case 5:
        dispatch(submitPaymentDetails());
        break;
      case 6:
        dispatch(submitVehicleDetail());
        break;
      case 7:
        await dispatch(submitCustomFields());
        handleFinish();
        break;
      default:
        break;
    }
  };

  const handleFinish = () => {
    Alert.alert('Success', 'Vehicle created successfully!', [
      {
        text: 'OK',
        onPress: () => {
          dispatch(resetVehicleCreate());
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Top Purple Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={handleBack} style={styles.headerBack}>
          <Icon name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Vehicle</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Step Navigation */}
      <View style={styles.stepNav}>
        <TouchableOpacity onPress={handleBack} style={styles.navSide}>
          {currentStep > 1 && (
            <>
              <Icon name="arrow-back" size={16} color={Colors.textPrimary} />
              <Text style={styles.navBackText}>Back</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.stepCenter}>
          <Text style={styles.stepTitle}>{STEP_TITLES[currentStep - 1]}</Text>
          <Text style={styles.stepCount}>
            Step {currentStep}/{TOTAL_STEPS}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleSkip}
          style={[styles.navSide, styles.navRight]}
          disabled={isSubmitting}>
          <Text style={styles.skipText}>Skip</Text>
          <Icon name="arrow-forward" size={16} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, {width: `${progress * 100}%`}]} />
      </View>

      {/* Step Breadcrumbs */}
      <View style={styles.breadcrumbs}>
        <View style={styles.crumbLeft}>
          {prevLabel && (
            <>
              <Text style={styles.crumbName}>{prevLabel}</Text>
              <Text style={styles.crumbMeta}>Previous</Text>
            </>
          )}
        </View>
        <View style={styles.crumbRight}>
          {nextLabel && (
            <>
              <Text style={[styles.crumbName, styles.crumbNameRight]}>
                {nextLabel}
              </Text>
              <Text style={[styles.crumbMeta, styles.crumbMetaRight]}>
                Next
              </Text>
            </>
          )}
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Step Content */}
      <View style={styles.content}>
        <StepContent />
      </View>

      {/* Save / Next Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.saveBtn, isSubmitting && styles.saveBtnDisabled]}
          onPress={handleSave}
          activeOpacity={0.8}
          disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Text style={styles.saveBtnText}>
              {currentStep === TOTAL_STEPS ? 'Finish' : 'Save'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const TOP_PADDING = Platform.OS === 'ios' ? 50 : 16;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  headerBack: {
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
  navSide: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 64,
  },
  navRight: {
    justifyContent: 'flex-end',
  },
  navBackText: {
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
  stepCenter: {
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
  breadcrumbs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 2,
  },
  crumbLeft: {
    alignItems: 'flex-start',
    flex: 1,
  },
  crumbRight: {
    alignItems: 'flex-end',
    flex: 1,
  },
  crumbName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  crumbNameRight: {
    textAlign: 'right',
  },
  crumbMeta: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
  crumbMetaRight: {
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  footer: {
    padding: 16,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnDisabled: {
    opacity: 0.7,
  },
  saveBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default NewVehicleScreen;
