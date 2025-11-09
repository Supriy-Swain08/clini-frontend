import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
} from 'react-native';
// Removing vector icons import
import { useResponsive } from '../utils/responsive';
import theme from '../utils/theme';

const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Find your desire</Text>
          <Text style={styles.subtitle}>healt solution</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Image 
            source={require('../assets/Notification.png')} 
            style={styles.notificationIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Image 
          source={require('../assets/Search.png')} 
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctor, drugs, articles..."
          placeholderTextColor={theme.colors.textSecondary}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingVertical: useResponsive.height(24),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: useResponsive.width(24),
    paddingTop: useResponsive.height(16),
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: useResponsive.fontSize(24),
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    lineHeight: useResponsive.height(32),
  },
  subtitle: {
    fontSize: useResponsive.fontSize(24),
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    lineHeight: useResponsive.height(32),
  },
  notificationButton: {
    padding: useResponsive.padding(8),
    marginLeft: useResponsive.width(16),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: useResponsive.width(24),
    marginTop: useResponsive.height(24),
    borderRadius: useResponsive.borderRadius(12),
    paddingHorizontal: useResponsive.width(16),
    height: useResponsive.height(48),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  notificationIcon: {
    width: useResponsive.width(24),
    height: useResponsive.width(24),
    tintColor: theme.colors.textPrimary,
  },
  searchIcon: {
    width: useResponsive.width(20),
    height: useResponsive.width(20),
    marginRight: useResponsive.width(12),
    tintColor: theme.colors.textSecondary,
  },
  searchInput: {
    flex: 1,
    fontSize: useResponsive.fontSize(14),
    color: theme.colors.textPrimary,
    paddingVertical: useResponsive.height(8),
  },
});

export default HomeScreen;
