import React, {useRef} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MapView from 'react-native-map-clustering';
import {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {useNavigation} from '@react-navigation/native';
import {Colors, StatusColorMap} from '../../constants/colors';
import {mockVehicles} from '../../data/mockVehicles';

const INITIAL_REGION = {
  latitude: -11.668,
  longitude: 27.479,
  latitudeDelta: 4,
  longitudeDelta: 4,
};

const HeaderBar: React.FC<{title: string}> = ({title}) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  return (
    <View style={[styles.headerContainer, {paddingTop: insets.top}]}>
      <StatusBar backgroundColor="transparent" barStyle="light-content" translucent />
      <View style={styles.headerContent}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Icon name="arrow-back" size={26} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Icon name="search" size={24} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Icon name="filter-alt" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// Function from react-native-map-clustering to render custom clusters
const renderCluster = (cluster: any) => {
  const { id, geometry, onPress, properties } = cluster;
  const points = properties.point_count;

  // Determine color closely approximating the user's screenshot
  let bgColor = Colors.statusRunning; // Green
  if (points >= 5 && points < 15) bgColor = Colors.statusUnreachable; // Tealish
  if (points >= 15) bgColor = '#A04000'; // Brown

  return (
    <Marker
      key={`cluster-${id}`}
      coordinate={{
        longitude: geometry.coordinates[0],
        latitude: geometry.coordinates[1],
      }}
      onPress={onPress}
      tracksViewChanges={false}
    >
      <View style={[styles.clusterOuter, { backgroundColor: bgColor }]}>
        <Text style={styles.clusterText}>{points}+</Text>
      </View>
    </Marker>
  );
};

const LiveMapScreen: React.FC = () => {
  const mapRef = useRef<any>(null);

  return (
    <View style={styles.container}>
      <HeaderBar title="Live Map" />
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={INITIAL_REGION}
        provider={PROVIDER_GOOGLE}
        renderCluster={renderCluster}
        clusterTextColor={Colors.white}
      >
        {mockVehicles.map(vehicle => {
          // Filter out missing coordinates just in case
          if (!vehicle.lat || !vehicle.lng) return null;
          return (
            <Marker
              key={vehicle.id}
              coordinate={{latitude: vehicle.lat, longitude: vehicle.lng}}
              tracksViewChanges={false}
            >
              <View style={styles.markerContainer}>
                {/* Vehicle icon shape approximation */}
                <View style={[styles.vehicleArrow, { backgroundColor: StatusColorMap[vehicle.currentStatus] || Colors.statusStopped }]} />
                <View style={styles.pillContainer}>
                  <Text style={styles.pillText}>{vehicle.vehicleNo}</Text>
                </View>
              </View>
            </Marker>
          );
        })}
      </MapView>

      <View style={styles.mapButtonsOverlay}>
        <TouchableOpacity style={styles.mapFloatingBtn}>
          <Icon name="my-location" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.mapFloatingBtn}>
          <Icon name="settings" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.background},
  headerContainer: {
    backgroundColor: Colors.primaryDark,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    paddingHorizontal: 8,
  },
  iconBtn: {padding: 8},
  headerTitle: {flex: 1, fontSize: 20, fontWeight: '700', color: Colors.white, marginLeft: 12},
  headerRight: {flexDirection: 'row', alignItems: 'center'},
  map: {flex: 1},
  clusterOuter: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  clusterText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehicleArrow: {
    width: 14,
    height: 28,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.white,
    marginBottom: 4,
    transform: [{ rotate: '45deg' }],
  },
  pillContainer: {
    backgroundColor: '#5B2C6F',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.white,
  },
  pillText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '600',
  },
  mapButtonsOverlay: {
    position: 'absolute',
    top: 100, // Accounting for header height approx + safe area
    right: 16,
    gap: 12,
  },
  mapFloatingBtn: {
    backgroundColor: Colors.white,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
});

export default LiveMapScreen;
