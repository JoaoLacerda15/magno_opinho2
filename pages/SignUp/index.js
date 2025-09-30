import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, Modal } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { registerUser } from '../../services/authService';

import { popupStyles } from "../../components/popup";
import { ActivityIndicator } from 'react-native';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { headerStyles } from '../../components/header';

export default function SignUp() {

  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  //loading
  const [loading, setLoading] = useState(false);


  const [firebaseUser, setFirebaseUser] = useState(null);

  const [popupVisible, setPopupVisible] = useState(false);

  async function handleSignUp() {
    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    setLoading(true); // ← Inicia o loading

    try {
      const user = await registerUser(email, password);
      setFirebaseUser(user);

      console.log("dados salvos até o cadastro terminar");
      setPopupVisible(true);
    } catch (error) {
      console.log("Erro completo:", error);
      let mensagem = 'Erro ao cadastrar usuário.';

      if (error.code) {
        switch (error.code) {
          case 'auth/email-already-in-use-completo':
            mensagem = 'Este e-mail já está totalmente cadastrado.';
            break;
          case 'auth/email-already-in-use':
            mensagem = 'Este e-mail já está em uso.';
            break;
          case 'auth/invalid-email':
            mensagem = 'O e-mail digitado é inválido.';
            break;
          case 'auth/weak-password':
            mensagem = 'A senha deve conter pelo menos 6 caracteres.';
            break;
          case 'auth/missing-password':
            mensagem = 'Por favor, digite uma senha.';
            break;
          default:
            mensagem = 'Erro inesperado. Tente novamente.';
        }
      }

      Alert.alert('Erro', mensagem);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>

      <Modal
        visible={loading}
        transparent
        animationType="fade"
      >
        <View style={popupStyles.centeredView}>
          <View style={[popupStyles.modalView, { padding: 20 }]}>
            <ActivityIndicator size="large" color="#FF0045" />
            <Text style={{ marginTop: 15 }}>Carregando...</Text>
          </View>
        </View>
      </Modal>

      <Modal
        visible={popupVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPopupVisible(false)}
      >
        <View style={popupStyles.centeredView}>
          <View style={popupStyles.modalView}>
            <Text style={popupStyles.modalText}>Enviamos um email de confirmação! Cheque antes de fazer login!</Text>
            <View style={popupStyles.modalButtons}>
              <TouchableOpacity
                style={[popupStyles.modalButton, popupStyles.okButton]}
                onPress={() => {
                  setPopupVisible(false);
                  navigation.navigate("SignIn", {
                    uid: firebaseUser?.uid,
                    email: firebaseUser?.email,
                    password: password,
                  });
                }}
              >
                <Text style={popupStyles.okButtonText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View style={styles.containerHeader}>
        <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.navigate('Splash')}>
          <MaterialIcons name="play-arrow" size={30} color="#FFF" style={{ transform: [{ scaleX: -1 }] }} />
        </TouchableOpacity>
        <Text style={styles.message}>Bem-Vindo(a), faça o cadastro abaixo</Text>
      </View>

      <View style={styles.containerForm}>
        <Text style={styles.title}>Email (certifique-se que o email está correto)</Text>
        <TextInput
          placeholder="Digite um email..."
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.title}>Senha</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Digite uma senha..."
            style={styles.inputPassword}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.showText}>{showPassword ? "Ocultar" : "Mostrar"}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Confirme a Senha</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Confirme a senha..."
            style={styles.inputPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirm}
          />
          <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
            <Text style={styles.showText}>{showConfirm ? "Ocultar" : "Mostrar"}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#3F59BF"
  },
  containerHeader: {
    marginTop: '14%',
    marginBottom: '8%',
    paddingHorizontal: '5%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },  
  message: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff'
  },
  containerForm: {
    backgroundColor: '#fff',
    flex: 1,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingStart: '5%',
    paddingEnd: '5%'
  },
  title: {
    fontSize: 20,
    marginTop: 28
  },
  input: {
    borderBottomWidth: 1,
    height: 40,
    marginBottom: 12,
    fontSize: 16
  },
  button: {
    backgroundColor: '#FF0045',
    width: '100%',
    borderRadius: 4,
    paddingVertical: 8,
    marginTop: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },
  buttonRegister: {
    marginTop: 14,
    alignSelf: 'center'
  },
  registerText: {
    color: 'alalal'
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },

  inputPassword: {
    flex: 1,
    height: 40,
    marginBottom: 1,
    fontSize: 16
  },

  showText: {
    color: '#007bff',
    fontWeight: 'bold',
    marginLeft: 10,
  }
})