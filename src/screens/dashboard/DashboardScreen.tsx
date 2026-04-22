import React, {useState, useMemo, useCallback} from 'react';
import {View, FlatList, ScrollView, StyleSheet, RefreshControl} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {DrawerParamList} from '../../types/navigation';
import {Vehicle, StatusFilterKey} from '../../types/vehicle';
import {Colors} from '../../constants/colors';
import {mockVehicles, statusCounts} from '../../data/mockVehicles';
import HeaderBar from '../../components/common/HeaderBar';
import StatusFilterChip from '../../components/common/StatusFilterChip';
import VehicleCard from '../../components/common/VehicleCard';

const STATUS_CHIPS: {key: StatusFilterKey; label: string; color: string}[] = [
  {key: 'all', label: 'All', color: Colors.statusAll},
  {key: 'overspeed', label: 'Overspeed', color: Colors.statusOverspeed},
  {key: 'running', label: 'Running', color: Colors.statusRunning},
  {key: 'idle', label: 'Idle', color: Colors.statusIdle},
  {key: 'stopped', label: 'Stop', color: Colors.statusStopped},
  {key: 'unreachable', label: 'Unreachable', color: Colors.statusUnreachable},
  {key: 'new', label: 'New', color: Colors.statusNew},
];

const STATUS_MAP: Record<string, string> = {
  running: 'Running',
  stopped: 'Stopped',
  idle: 'Idle',
  overspeed: 'Overspeed',
  unreachable: 'Unreachable',
  new: 'New',
};

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const [activeStatus, setActiveStatus] = useState<StatusFilterKey>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filteredVehicles = useMemo(() => {
    if (activeStatus === 'all' || activeStatus === 'inactive') {
      return mockVehicles;
    }
    const statusName = STATUS_MAP[activeStatus];
    return mockVehicles.filter(v => v.currentStatus === statusName);
  }, [activeStatus]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const renderVehicle = useCallback(
    ({item}: {item: Vehicle}) => <VehicleCard vehicle={item} />,
    [],
  );

  const keyExtractor = useCallback((item: Vehicle) => item.id.toString(), []);

  return (
    <View style={styles.container}>
      <HeaderBar
        title="Dashboard"
        onMenuPress={() => navigation.openDrawer()}
        onSearchPress={() => {}}
        onFilterPress={() => {}}
      />

      {/* Status filter chips */}
      <View style={styles.chipContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipScroll}>
          {STATUS_CHIPS.map(chip => (
            <StatusFilterChip
              key={chip.key}
              label={chip.label}
              count={statusCounts[chip.key]}
              color={chip.color}
              active={activeStatus === chip.key}
              onPress={() => setActiveStatus(chip.key)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Vehicle list */}
      <FlatList
        data={filteredVehicles}
        renderItem={renderVehicle}
        keyExtractor={keyExtractor}
        style={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  chipContainer: {
    backgroundColor: Colors.white,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  chipScroll: {
    paddingHorizontal: 12,
  },
  list: {
    flex: 1,
  },
});

export default DashboardScreen;
