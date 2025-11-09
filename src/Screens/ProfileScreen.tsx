import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Platform,
  Modal,
  Alert
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useResponsive } from '../utils/responsive';
import theme from '../utils/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { logout } from '../store/userSlice';

interface RootState {
  user: {
    userData: {
      firstname: string;
      lastname: string;
      mailid: string;
    } | null;
  };
}

const ProfileScreen = () => {
  const userData = useSelector((state: RootState) => state.user.userData);
  const dispatch = useDispatch();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    setShowLogoutModal(false);
    dispatch(logout());
  };

  const stats = [
    { label: 'Heart rate', value: '215bpm', icon: require('../assets/Heartbeat.png') },
    { label: 'Calories', value: '756cal', icon: require('../assets/Fire.png') },
    { label: 'Weight', value: '103lbs', icon: require('../assets/Barbell.png') },
  ];

  const menuItems = [
    { label: 'My Saved', icon: require('../assets/saved.png') },
    { label: 'Appointment', icon: require('../assets/appointment.png') },
    { label: 'Payment Method', icon: require('../assets/payment.png') },
    { label: 'FAQs', icon: require('../assets/faq.png') },
    { 
      label: 'Logout', 
      icon: require('../assets/logout.png'),
      color: '#FF3B30',
      onPress: () => setShowLogoutModal(true)
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#00B4B4',
    },
    scrollContainer: {
      flexGrow: 1,
    },
    header: {
      paddingTop: useResponsive.padding(Platform.OS === 'ios' ? 40 : 20),
      paddingBottom: useResponsive.padding(20),
      alignItems: 'center',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      paddingHorizontal: useResponsive.padding(16),
      marginTop: useResponsive.margin(30),
      width: '100%',
      paddingBottom: useResponsive.padding(20),
    },
    statItem: {
      alignItems: 'center',
      flex: 1,
      maxWidth: useResponsive.width(110),
      paddingHorizontal: useResponsive.padding(8),
    },
    statIcon: {
      width: useResponsive.iconSize(24),
      height: useResponsive.iconSize(24),
      tintColor: 'white',
      marginBottom: useResponsive.margin(8),
    },
    statValue: {
      color: 'white',
      fontSize: useResponsive.fontSize(16),
      fontWeight: '600',
      marginBottom: useResponsive.margin(4),
    },
    statLabel: {
      color: 'white',
      fontSize: useResponsive.fontSize(12),
      opacity: 0.8,
    },
    profileImageContainer: {
      width: useResponsive.iconSize(100),
      height: useResponsive.iconSize(100),
      borderRadius: useResponsive.borderRadius(40),
      backgroundColor: 'white',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: useResponsive.margin(10),
      overflow: 'hidden',
    },
    profileImage: {
      width: useResponsive.iconSize(80),
      height: useResponsive.iconSize(80),
      borderRadius: useResponsive.borderRadius(40),
    },
    name: {
      fontSize: useResponsive.fontSize(20),
      fontWeight: '600',
      color: 'white',
      marginBottom: useResponsive.margin(5),
    },
    menuContainer: {
      backgroundColor: 'white',
      borderTopLeftRadius: useResponsive.borderRadius(30),
      borderTopRightRadius: useResponsive.borderRadius(30),
      marginTop: useResponsive.margin(30),
      flex: 1,
      padding: useResponsive.padding(20),
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: useResponsive.padding(15),
      borderBottomWidth: 1,
      borderBottomColor: '#F0F0F0',
    },
    menuIcon: {
      width: useResponsive.iconSize(24),
      height: useResponsive.iconSize(24),
      marginRight: useResponsive.margin(15),
    },
    menuText: {
      fontSize: useResponsive.fontSize(16),
      color: '#333',
      flex: 1,
    },
    menuArrow: {
      width: useResponsive.iconSize(20),
      height: useResponsive.iconSize(20),
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
      backgroundColor: 'white',
      borderRadius: useResponsive.borderRadius(15),
      padding: useResponsive.padding(20),
      width: '80%',
      alignItems: 'center',
    },
    modalTitle: {
      fontSize: useResponsive.fontSize(18),
      fontWeight: '600',
      marginBottom: useResponsive.margin(20),
    },
    modalButton: {
      width: '100%',
      padding: useResponsive.padding(15),
      borderRadius: useResponsive.borderRadius(10),
      alignItems: 'center',
      marginVertical: useResponsive.margin(5),
    },
    logoutButton: {
      backgroundColor: '#00B4B4',
    },
    cancelButton: {
      backgroundColor: 'transparent',
    },
    modalButtonText: {
      fontSize: useResponsive.fontSize(16),
      fontWeight: '600',
    },
    logoutButtonText: {
      color: 'white',
    },
    cancelButtonText: {
      color: '#00B4B4',
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.profileImageContainer}>
            <Image
              source={require('../assets/onboarding_img1.png')}
              style={styles.profileImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.name}>
            {userData ? `${userData.firstname} ${userData.lastname}` : 'User Name'}
          </Text>
          
          <View style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <Image 
                  source={stat.icon}
                  style={styles.statIcon}
                  resizeMode="contain"
                />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <Image source={item.icon} style={styles.menuIcon} />
              <Text style={[styles.menuText, item.color ? {color: item.color} : null]}>
                {item.label}
              </Text>
              <Image 
                source={require('../assets/rightarrow.png')} 
                style={styles.menuArrow} 
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={showLogoutModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Are you sure to log out of your account?</Text>
            <TouchableOpacity 
              style={[styles.modalButton, styles.logoutButton]}
              onPress={handleLogout}
            >
              <Text style={[styles.modalButtonText, styles.logoutButtonText]}>Log Out</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.modalButton, styles.cancelButton]}
              onPress={() => setShowLogoutModal(false)}
            >
              <Text style={[styles.modalButtonText, styles.cancelButtonText]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ProfileScreen;
