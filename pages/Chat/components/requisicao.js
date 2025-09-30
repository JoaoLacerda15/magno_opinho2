import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import colors from '../../../constants/colors';

const { width } = Dimensions.get("window")

export default function requisitarTroca({ onAccept, onRecusar }) {
  return (
    <View style={styles.wrapper}>
      {/* Itens da troca */}
      <View style={styles.container}>
        {/* Você */}
        <View style={styles.card}>
          <View style={styles.voceTag}>
            <Text style={styles.voceText}>Você</Text>
          </View>
          <View style={styles.imagePlaceholder} />
          <Text style={styles.desc}>Caloi - Bicicleta Mojave Aro 29...</Text>
        </View>

        {/* Ícone central */}
        <View style={styles.iconArea}>
          <Image style={{ width: 28, height: 28, marginBottom: 45 }} source={require('../../../assets/logo.png')} />
        </View>

        {/* Outro usuário */}
        <View style={styles.card}>
          <View style={styles.imagePlaceholder} />
          <Text style={styles.desc}>
            Nintendo, Console, Switch Oled + Super Mario...
          </Text>
        </View>
      </View>

      <Text style={styles.desc}>Volta quanto: R$ 00,00</Text>

      {/* Botões */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.acceptButton} onPress={onAccept}>
          <Text style={styles.acceptButtonText}>ACEITAR</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.rescheduleButton} onPress={onRecusar}>
          <Text style={styles.rescheduleButtonText}>RECUSAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
  },
  card: {
    width: 150,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  imagePlaceholder: {
    width: 120,
    height: 100,
    backgroundColor: '#ccc',
    borderRadius: 8,
  },
  desc: {
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  voceTag: {
    backgroundColor: '#000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    position: 'absolute',
    top: -12,
    zIndex: 2,
  },
  voceText: {
    color: '#fff',
    fontSize: 12,
  },
  iconArea: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 350,
    gap: 12,
  },
  acceptButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.red,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  acceptButtonText: {
    color: colors.red,
    fontSize: 14,
    fontWeight: "bold",
  },
  rescheduleButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.red,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  rescheduleButtonText: {
    color: colors.red,
    fontSize: 14,
    fontWeight: "bold",
  },
});
