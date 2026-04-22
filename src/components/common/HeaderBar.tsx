import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../constants/colors';

interface Props {
  title: string;
  onMenuPress: () => void;
  onSearchPress?: () => void;
  onFilterPress?: () => void;
}

const HeaderBar: React.FC<Props> = ({
  title,
  onMenuPress,
  onSearchPress,
  onFilterPress,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.outerContainer, {paddingTop: insets.top}]}>
      <StatusBar backgroundColor="transparent" barStyle="light-content" translucent />
      <View style={styles.container}>
        <TouchableOpacity onPress={onMenuPress} style={styles.iconBtn}>
          <Icon name="menu" size={26} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.rightIcons}>
          {onSearchPress && (
            <TouchableOpacity onPress={onSearchPress} style={styles.iconBtn}>
              <Icon name="search" size={24} color={Colors.white} />
            </TouchableOpacity>
          )}
          {onFilterPress && (
            <TouchableOpacity onPress={onFilterPress} style={styles.iconBtn}>
              <Icon name="filter-list" size={24} color={Colors.white} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: Colors.primary,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    paddingHorizontal: 8,
  },
  iconBtn: {
    padding: 8,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginLeft: 12,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default HeaderBar;
