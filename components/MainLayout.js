import React from 'react';
import { View, StyleSheet } from 'react-native';
import BarraNavegacao from './navbar';

export default function MainLayout({ children }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {children}
      </View>
      <BarraNavegacao/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingBottom: 50, 
  },
});
