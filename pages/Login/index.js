import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { login } from '../../services/authService';
import { ActivityIndicator, Modal } from 'react-native';
import { popupStyles } from "../../components/popup";

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { headerStyles } from '../../components/header';

export default function Login() {
  const navigation = useNavigation();

  //loading

  const [loading, setLoading] = useState(false);


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin() {
    setLoading(true); // Mostrar o loading antes de tudo

    const result = await login(email, password);

    setLoading(false); 

    if (result.success) {
      if (!result.perfilCompleto) {
        navigation.navigate('SignIn', {
          uid: result.user.uid,
          email: result.user.email,
          password: password,
        });
      } else {
        // navigation.navigate('Home');
      }
    } else {
      Alert.alert('Erro', result.msg);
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

      <View style={styles.containerHeader}>
        <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.navigate('Splash')}>
          <MaterialIcons name="play-arrow" size={30} color="#FFF" style={{ transform: [{ scaleX: -1 }] }} />
        </TouchableOpacity>
        <Text style={styles.message}>Bem-vindo(a), faça o login abaixo</Text>
      </View>

      <View style={styles.containerForm}>
        <Text style={styles.title}>Email</Text>
        <TextInput
          placeholder="Digite seu email..."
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

        <TouchableOpacity
          onPress={() => navigation.navigate('RecuperarConta')}
        >
          <Text style={styles.forgotPasswordText}>Esqueceu sua senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonRegister}
          onPress={() => navigation.navigate('SignUp')}
        >
          <Text style={styles.registerText}>Não tem conta? Cadastre-se</Text>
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
    color: '#fff',
    flex: 1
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
    borderBottomWidth: 0.7,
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
    fontSize: 16,
  },
  forgotPasswordText: {
    color: '#007bff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 16,
    alignSelf: 'flex-end'
  }
})