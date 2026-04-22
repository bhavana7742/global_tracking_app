import React from 'react';
import {Image, StyleSheet, ImageSourcePropType} from 'react-native';
import {getVehicleImageKey} from '../../constants/vehicleTypes';

const VEHICLE_IMAGES: Record<string, ImageSourcePropType> = {
  truck_running: require('../../assets/images/vehicles/truck_running.png'),
  truck_stop: require('../../assets/images/vehicles/truck_stop.png'),
  truck_idle: require('../../assets/images/vehicles/truck_idle.png'),
  truck_nodata: require('../../assets/images/vehicles/truck_nodata.png'),
  truck_overspeed: require('../../assets/images/vehicles/truck_overspeed.png'),
  truck_inactive: require('../../assets/images/vehicles/truck_inactive.png'),
  car_running: require('../../assets/images/vehicles/car_running.png'),
  car_stop: require('../../assets/images/vehicles/car_stop.png'),
  car_idle: require('../../assets/images/vehicles/car_idle.png'),
  car_nodata: require('../../assets/images/vehicles/car_nodata.png'),
  car_overspeed: require('../../assets/images/vehicles/car_overspeed.png'),
  car_inactive: require('../../assets/images/vehicles/car_inactive.png'),
  bike_running: require('../../assets/images/vehicles/bike_running.png'),
  bike_stop: require('../../assets/images/vehicles/bike_stop.png'),
  bike_idle: require('../../assets/images/vehicles/bike_idle.png'),
  bike_nodata: require('../../assets/images/vehicles/bike_nodata.png'),
  bike_overspeed: require('../../assets/images/vehicles/bike_overspeed.png'),
  bike_inactive: require('../../assets/images/vehicles/bike_inactive.png'),
  bus_running: require('../../assets/images/vehicles/bus_running.png'),
  bus_stop: require('../../assets/images/vehicles/bus_stop.png'),
  bus_idle: require('../../assets/images/vehicles/bus_idle.png'),
  bus_nodata: require('../../assets/images/vehicles/bus_nodata.png'),
  bus_overspeed: require('../../assets/images/vehicles/bus_overspeed.png'),
  bus_inactive: require('../../assets/images/vehicles/bus_inactive.png'),
  jeep_running: require('../../assets/images/vehicles/jeep_running.png'),
  jeep_stop: require('../../assets/images/vehicles/jeep_stop.png'),
  jeep_idle: require('../../assets/images/vehicles/jeep_idle.png'),
  jeep_nodata: require('../../assets/images/vehicles/jeep_nodata.png'),
  jeep_overspeed: require('../../assets/images/vehicles/jeep_overspeed.png'),
  jeep_inactive: require('../../assets/images/vehicles/jeep_inactive.png'),
  van_running: require('../../assets/images/vehicles/van_running.png'),
  van_stop: require('../../assets/images/vehicles/van_stop.png'),
  van_idle: require('../../assets/images/vehicles/van_idle.png'),
  van_nodata: require('../../assets/images/vehicles/van_nodata.png'),
  van_overspeed: require('../../assets/images/vehicles/van_overspeed.png'),
  van_inactive: require('../../assets/images/vehicles/van_inactive.png'),
  tempo_running: require('../../assets/images/vehicles/tempo_running.png'),
  tempo_stop: require('../../assets/images/vehicles/tempo_stop.png'),
  tempo_idle: require('../../assets/images/vehicles/tempo_idle.png'),
  tempo_nodata: require('../../assets/images/vehicles/tempo_nodata.png'),
  tempo_overspeed: require('../../assets/images/vehicles/tempo_overspeed.png'),
  tempo_inactive: require('../../assets/images/vehicles/tempo_inactive.png'),
  buldozer_running: require('../../assets/images/vehicles/buldozer_running.png'),
  buldozer_stop: require('../../assets/images/vehicles/buldozer_stop.png'),
  buldozer_idle: require('../../assets/images/vehicles/buldozer_idle.png'),
  buldozer_nodata: require('../../assets/images/vehicles/buldozer_nodata.png'),
  buldozer_overspeed: require('../../assets/images/vehicles/buldozer_overspeed.png'),
  buldozer_inactive: require('../../assets/images/vehicles/buldozer_inactive.png'),
  muv_running: require('../../assets/images/vehicles/muv_running.png'),
  muv_stop: require('../../assets/images/vehicles/muv_stop.png'),
  muv_idle: require('../../assets/images/vehicles/muv_idle.png'),
  muv_nodata: require('../../assets/images/vehicles/muv_nodata.png'),
  muv_overspeed: require('../../assets/images/vehicles/muv_overspeed.png'),
  muv_inactive: require('../../assets/images/vehicles/muv_inactive.png'),
};

const FALLBACK = require('../../assets/images/vehicles/car_stop.png');

interface Props {
  vType: string;
  status: string;
  size?: number;
}

const VehicleImage: React.FC<Props> = ({vType, status, size = 60}) => {
  const key = getVehicleImageKey(vType, status);
  const source = VEHICLE_IMAGES[key] || FALLBACK;

  return (
    <Image
      source={source}
      style={[styles.image, {width: size, height: size * 0.75}]}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: 60,
    height: 45,
  },
});

export default VehicleImage;
