import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import {
  AntDesign,
  Ionicons,
  FontAwesome5,
  MaterialIcons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { ParamListBase } from '@react-navigation/native';
import { useSelectedRoute } from '../../../context/RouteContext';

const { width, height } = Dimensions.get('window');

interface MenuItem {
  path: string;
  icon: string;
  iconSet:
    | 'AntDesign'
    | 'Ionicons'
    | 'FontAwesome'
    | 'MaterialIcons'
    | 'MaterialCommunityIcons';
  label: string;
}

interface SidebarProps {
  isVisible: boolean;
  onClose: () => void;
  navigation: StackNavigationProp<ParamListBase>;
  currentRoute?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  isVisible,
  onClose,
  navigation,
  currentRoute,
}) => {
  const slideAnim = React.useRef(new Animated.Value(-300)).current;

  // Dropdown states
  const [isEarnCoinsDropdownOpen, setIsEarnCoinsDropdownOpen] = React.useState(false);
  const [isCampaignDropdownOpen, setIsCampaignDropdownOpen] = React.useState(false);
  const [isShopDropdownOpen, setIsShopDropdownOpen] = React.useState(false);
  const [isActivityDropdownOpen, setIsActivityDropdownOpen] = React.useState(false);

  const { selectedRoute, setSelectedRoute } = useSelectedRoute();

  React.useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isVisible ? 0 : -300,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isVisible]);

  const menuItems: MenuItem[] = [
    { path: 'dashboard', icon: 'dashboard', iconSet: 'AntDesign', label: 'Dashboard' },
    { path: 'campaign', icon: 'megaphone-outline', iconSet: 'Ionicons', label: 'Campaign' },
    { path: 'earn-coins', icon: 'coins', iconSet: 'FontAwesome', label: 'Earn Coins' },
    { path: 'buy-worker', icon: 'storefront-outline', iconSet: 'Ionicons', label: 'Shop' },
    { path: 'activity', icon: 'stats-chart-outline', iconSet: 'Ionicons', label: 'Activity' },
    { path: 'affiliates', icon: 'account-network', iconSet: 'MaterialCommunityIcons', label: 'Affiliates' },
    { path: 'Extension', icon: 'extension', iconSet: 'MaterialIcons', label: 'Extension' },
    { path: 'support', icon: 'people-outline', iconSet: 'Ionicons', label: 'Support' },
  ];

  // Dropdown lists
  const earnCoinsDropdown = [
    { label: 'Buy Coins', path: 'earn-coins' },
    { label: 'Membership', path: 'membership' },
    { label: 'Add Balance', path: 'topup-balance' },
  ];

  const campaignDropdown = [
    { label: 'My Campaign', path: 'my-capmaign' },
    { label: 'Add Campaign', path: 'create-capmaign' },
  ];

  const shopDropdown = [
    { label: 'Buy Worker', path: 'buy-worker' },
    { label: 'Buy Boostup', path: 'buy-boostep' },
    { label: 'Buy Monetize Channel', path: 'buy-monetized' },
    { label: 'Sell Your Points', path: 'sell-your-points' },
  ];

  const activityDropdown = [
    { label: 'Analytical Report', path: 'analytical-report' },
    { label: 'Redeem Coupons', path: 'redeem-coupons' },
    { label: 'Rewards', path: 'rewards' },
  ];

  const renderIcon = (
    iconSet: MenuItem['iconSet'],
    iconName: string,
    isActive: boolean
  ): JSX.Element | null => {
    const color = isActive ? '#EF4444' : '#FFFFFF';
    const size = 25;

    switch (iconSet) {
      case 'AntDesign': return <AntDesign name={iconName as any} size={size} color={color} />;
      case 'Ionicons': return <Ionicons name={iconName as any} size={size} color={color} />;
      case 'FontAwesome': return <FontAwesome5 name={iconName as any} size={size} color={color} />;
      case 'MaterialIcons': return <MaterialIcons name={iconName as any} size={size} color={color} />;
      case 'MaterialCommunityIcons': return <MaterialCommunityIcons name={iconName as any} size={size} color={color} />;
      default: return null;
    }
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />

      {/* Sidebar */}
      <Animated.View
        style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
          {menuItems.map((item: MenuItem, index: number) => {
            const isActive = currentRoute === item.path;

            return (
              <View key={index}>
                <TouchableOpacity
                  style={[styles.menuItem, isActive && styles.menuItemActive]}
                  onPress={() => {
                    // Dropdown toggling logic
                    setIsEarnCoinsDropdownOpen(item.path === 'earn-coins' ? !isEarnCoinsDropdownOpen : false);
                    setIsCampaignDropdownOpen(item.path === 'campaign' ? !isCampaignDropdownOpen : false);
                    setIsShopDropdownOpen(item.path === 'buy-worker' ? !isShopDropdownOpen : false);
                    setIsActivityDropdownOpen(item.path === 'activity' ? !isActivityDropdownOpen : false);

                    // Navigate if not a dropdown parent
                    if (!['earn-coins', 'campaign', 'buy-worker', 'activity'].includes(item.path)) {
                      setSelectedRoute(item.path);
                      navigation.navigate('Dashboard', { screen: item.path });
                      onClose();
                    }
                  }}
                >
                  <View style={styles.menuContent}>
                    {renderIcon(item.iconSet, item.icon, isActive)}
                    <Text style={[styles.menuText, isActive && styles.menuTextActive]}>
                      {item.label}
                    </Text>
                  </View>
                </TouchableOpacity>

                {/* Earn Coins Dropdown */}
                {item.path === 'earn-coins' && isEarnCoinsDropdownOpen && (
                  <View style={styles.dropdownContainer}>
                    {earnCoinsDropdown.map((sub, i) => (
                      <TouchableOpacity
                        key={i}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setSelectedRoute(sub.path);
                          navigation.navigate('Dashboard', { screen: sub.path });
                          onClose();
                        }}
                      >
                        <Text style={styles.dropdownText}>{sub.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Campaign Dropdown */}
                {item.path === 'campaign' && isCampaignDropdownOpen && (
                  <View style={styles.dropdownContainer}>
                    {campaignDropdown.map((sub, i) => (
                      <TouchableOpacity
                        key={i}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setSelectedRoute(sub.path);
                          navigation.navigate('Dashboard', { screen: sub.path });
                          onClose();
                        }}
                      >
                        <Text style={styles.dropdownText}>{sub.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Shop Dropdown */}
                {item.path === 'buy-worker' && isShopDropdownOpen && (
                  <View style={styles.dropdownContainer}>
                    {shopDropdown.map((sub, i) => (
                      <TouchableOpacity
                        key={i}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setSelectedRoute(sub.path);
                          navigation.navigate('Dashboard', { screen: sub.path });
                          onClose();
                        }}
                      >
                        <Text style={styles.dropdownText}>{sub.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Activity Dropdown */}
                {item.path === 'activity' && isActivityDropdownOpen && (
                  <View style={styles.dropdownContainer}>
                    {activityDropdown.map((sub, i) => (
                      <TouchableOpacity
                        key={i}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setSelectedRoute(sub.path);
                          navigation.navigate('Dashboard', { screen: sub.path });
                          onClose();
                        }}
                      >
                        <Text style={styles.dropdownText}>{sub.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </ScrollView>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 998,
  },
  sidebar: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 280,
    height: height * 2,
    backgroundColor: '#1F2937',
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  closeButton: { padding: 8 },
  closeIcon: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  menuContainer: { flex: 1, paddingTop: 8 },
  menuItem: { paddingVertical: 16, paddingHorizontal: 20, marginHorizontal: 8, marginVertical: 4, borderRadius: 8 },
  menuItemActive: { backgroundColor: '#FEE2E2' },
  menuContent: { flexDirection: 'row', alignItems: 'center' },
  menuText: { color: '#FFFFFF', fontSize: 16, marginLeft: 16, fontWeight: '500' },
  menuTextActive: { color: '#EF4444' },
  dropdownContainer: { marginLeft: 60, backgroundColor: '#374151', borderRadius: 8, overflow: 'hidden', marginVertical: 4 },
  dropdownItem: { paddingVertical: 10, paddingHorizontal: 16 },
  dropdownText: { color: '#E5E7EB', fontSize: 15 },
});

export default Sidebar;
