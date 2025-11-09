import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../Screens/HomeScreen';
import ProfileScreen from '../Screens/ProfileScreen';
import theme from '../utils/theme';

const Tab = createBottomTabNavigator();

const styles = StyleSheet.create({
  tabIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    marginTop: 5,
  },
  tabBar: {
    height: Platform.select({ ios: 85, android: 65 }),
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingVertical: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: Platform.OS === 'ios' ? 0 : 8,
  },
});

export default function BottomNavigator() {
  const insets = useSafeAreaInsets();
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let iconSource;
          
          if (route.name === 'Home') {
            iconSource = require('../assets/Home.png');
          } else if (route.name === 'Profile') {
            iconSource = require('../assets/Profile.png');
          }

          return (
            <Image
              source={iconSource}
              style={[
                styles.tabIcon,
                { tintColor: focused ? theme.colors.primary : '#9E9E9E' }
              ]}
            />
          );
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: '#9E9E9E',
        tabBarStyle: [
          styles.tabBar,
          {
            height: Platform.OS === 'ios' ? 85 : 65,
            paddingBottom: Platform.OS === 'ios' ? insets.bottom : 0,
          }
        ],
        tabBarLabelStyle: styles.tabLabel,
        tabBarHideOnKeyboard: true,
        tabBarItemStyle: {
          paddingVertical: Platform.OS === 'ios' ? 6 : 4,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
