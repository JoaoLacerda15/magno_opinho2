import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../../../constants/colors';

export default function PopLateral({ onSugestaoLocal, onEnviarProposta }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.card} onPress={onSugestaoLocal}>
        <Text style={styles.text}>Sugerir local de troca</Text>
      </TouchableOpacity>
      <View style={styles.divider}></View>
      <TouchableOpacity style={styles.card} onPress={onEnviarProposta}>
        <Text style={styles.text}>Enviar nova proposta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100, 
    right: 20,  
    backgroundColor: colors.white,
    borderRadius: 5,
    width: 200,
    zIndex: 5,
    elevation: 10,
  },
  card: {
    flex: 1,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: colors.secondGray,
    paddingTop:10,
    paddingBottom:10,
    paddingHorizontal:20,
  },
  text: {
    color: colors.black,
    fontWeight: '500',
    fontSize: 15,
  },
});
