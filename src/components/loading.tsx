// src/components/Loading.tsx
import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

export default function Loading({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <View style={styles.overlay}>
      <ActivityIndicator size="large" color="#21787b" />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.09)',
    zIndex: 999,
  },
});
