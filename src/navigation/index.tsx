import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import AuthStackNavigator from './AuthStackNavigator';
import BottomNavigator from './BottomNavigator';

export default function Navigation() {
  const isLoggedIn = useSelector((state: any) => state.user.isLoggedIn);

  return (
    <NavigationContainer>
      {isLoggedIn ? <BottomNavigator /> : <AuthStackNavigator />}
    </NavigationContainer>
  );
}
