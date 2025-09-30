
import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import colors from '../../../constants/colors'; 

const { width } = Dimensions.get('window');
const baseWidth = 375;
const scale = width / baseWidth;

const PopupConfirmacao = ({
  visible,
  mensagem = "Deseja confirmar? O chat será fechado ao confirmar.",
  onConfirmar,
  onCancelar
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>{mensagem}</Text>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalButton, styles.noButton]}
              onPress={onCancelar}
            >
              <Text style={styles.noButtonText}>Não</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalButton, styles.yesButton]}
              onPress={onConfirmar}
            >
              <Text style={styles.yesButtonText}>Sim</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20 * scale,
    padding: 25 * scale,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    minHeight: 200 * scale,
    width: 300 * scale,
    justifyContent: 'space-between',
  },
  modalText: {
    fontFamily: 'Baloo2_700Bold',
    marginBottom: 20 * scale,
    textAlign: 'center',
    fontSize: 22 * scale,
    flexShrink: 1
  },
  modalButtons: {
    flexDirection: 'row',
    width: 110 * scale,
    justifyContent: 'center',
    marginBottom: 10,
  },
  modalButton: {
    borderRadius: 15 * scale,
    padding: 7,
    elevation: 2,
    minWidth: 120,
    alignItems: 'center',
  },
  noButton: {
    backgroundColor: colors.orange,
    marginRight: 10,
  },
  yesButton: {
    backgroundColor: colors.red,
  },
  noButtonText: {
    color: colors.white,
    fontFamily: 'Baloo2_700Bold',
    fontSize: 20 * scale,
  },
  yesButtonText: {
    fontFamily: 'Baloo2_700Bold',
    color: colors.white,
    fontSize: 20 * scale,
  },
  okButton: {
    backgroundColor: colors.orange,
  },
  okButtonText: {
    fontFamily: 'Baloo2_700Bold',
    color: colors.white,
    fontSize: 20 * scale
  },
});

export default PopupConfirmacao;
