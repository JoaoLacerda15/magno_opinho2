import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { login } from '../../services/authService';
import { popupStyles } from "../../components/popup";
import { resetPassword } from '../../services/authService';

export default function RecuperarConta() {
    const navigation = useNavigation();

    const [popupVisible, setPopupVisible] = useState(false);

    const [email, setEmail] = useState('');

    const handleReset = async () => {
        if (!email) {
            Alert.alert('Erro', 'Informe seu e-mail');
            return;
        }

        const result = await resetPassword(email);
        if (result.success) {
            setPopupVisible(true);
        } else {
            Alert.alert('Erro', result.msg || 'Erro ao enviar link de redefinição.');
        }
    };

    return (

        <View style={styles.container}>

            <Modal
                visible={popupVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setPopupVisible(false)}
            >
                <View style={popupStyles.centeredView}>
                    <View style={popupStyles.modalView}>
                        <Text style={popupStyles.modalText}>Enviamos um email a troca de senha!</Text>
                        <View style={popupStyles.modalButtons}>
                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.okButton]}
                                onPress={() => {
                                    setPopupVisible(false);
                                    navigation.navigate("Login");
                                }}
                            >
                                <Text style={popupStyles.okButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <View style={styles.containerHeader}>
                <Text style={styles.message}>Insira o email para recuperar a conta!</Text>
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


                <TouchableOpacity style={styles.button} onPress={handleReset}>
                    <Text style={styles.buttonText}>Enviar</Text>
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
        paddingStart: '5%'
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
    }
})

