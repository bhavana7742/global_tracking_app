import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import {DrawerContentComponentProps} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '../../constants/colors';
import {AppConstants} from '../../constants/appConstants';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {signOut} from '../../store/slices/authSlice';

interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  children?: {label: string; route: string}[];
}

const menuItems: MenuItem[] = [
  {label: 'Live Map', icon: 'map', route: 'LiveMap'},
  {label: 'Analytics Dashboard', icon: 'bar-chart', route: 'AnalyticsDashboard'},
  {label: 'New Vehicle', icon: 'add-circle-outline', route: 'NewVehicle'},
  {
    label: 'Reports',
    icon: 'description',
    children: [
      {label: 'Distance Report', route: 'Reports'},
      {label: 'Travel Summary', route: 'Reports'},
      {label: 'Trip Report', route: 'Reports'},
      {label: 'Stoppage Report', route: 'Reports'},
      {label: 'Idle Report', route: 'Reports'},
    ],
  },
  {label: 'Geofence', icon: 'my-location', route: 'Geofence'},
  {label: 'Settings', icon: 'settings', route: 'Settings'},
  {label: 'Answer Ticket', icon: 'question-answer', route: 'AnswerTicket'},
  {label: 'Contact Us', icon: 'phone', route: 'ContactUs'},
  {label: 'Privacy Policy', icon: 'policy', route: 'PrivacyPolicy'},
];

const DrawerContent: React.FC<DrawerContentComponentProps> = ({navigation}) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const handlePress = (item: MenuItem) => {
    if (item.children) {
      setExpandedItem(expandedItem === item.label ? null : item.label);
    } else if (item.route) {
      navigation.navigate(item.route);
    }
  };

  const handleLogout = () => {
    dispatch(signOut());
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/logo.jpg')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.userRow}>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Icon name="arrow-forward" size={20} color={Colors.white} />
        </View>
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuScroll} showsVerticalScrollIndicator={false}>
        {menuItems.map(item => (
          <View key={item.label}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handlePress(item)}
              activeOpacity={0.7}>
              <Icon name={item.icon} size={22} color={Colors.primary} />
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.children && (
                <Icon
                  name={
                    expandedItem === item.label
                      ? 'keyboard-arrow-up'
                      : 'keyboard-arrow-down'
                  }
                  size={22}
                  color={Colors.textTertiary}
                />
              )}
            </TouchableOpacity>

            {item.children && expandedItem === item.label && (
              <View style={styles.subMenu}>
                {item.children.map(child => (
                  <TouchableOpacity
                    key={child.label}
                    style={styles.subItem}
                    onPress={() => navigation.navigate(child.route)}>
                    <Text style={styles.subLabel}>{child.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}

        {/* Logout */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={handleLogout}
          activeOpacity={0.7}>
          <Icon name="logout" size={22} color="#EE5253" />
          <Text style={[styles.menuLabel, {color: '#EE5253'}]}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Version */}
      <View style={styles.footer}>
        <Text style={styles.version}>{AppConstants.VERSION}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    backgroundColor: Colors.primaryDark,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
    borderRadius: 8,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
  },
  menuScroll: {
    flex: 1,
    paddingTop: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginLeft: 16,
  },
  subMenu: {
    backgroundColor: Colors.divider,
    marginLeft: 58,
    marginRight: 20,
    borderRadius: 6,
  },
  subItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  subLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  version: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
});

export default DrawerContent;
