import React, { useState, useCallback } from 'react'; 
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import * as NavigationBar from 'expo-navigation-bar';
import * as SystemUI from 'expo-system-ui';

import colors from '../../constants/colors';
import { headerStyles } from '../../components/header';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function Suporte() {
  const navigation = useNavigation();
  const [faqVisible, setFaqVisible] = useState(false);
  const [faqContent, setFaqContent] = useState('');

  useFocusEffect(
    useCallback(() => {
      NavigationBar.setButtonStyleAsync("light");
      SystemUI.setBackgroundColorAsync(colors.green);

      return () => {
        NavigationBar.setButtonStyleAsync("light");
        SystemUI.setBackgroundColorAsync("#FF0045");
      };
    }, [])
  );

  const faqs = [
    { question: "Como entro em contato com o suporte?", answer: "Você pode nos contatar diretamente pelo e-mail escambosuporte@gmail.com." },
    { question: "Como alterar minhas informações de perfil?", answer: "Acesse 'Perfil', clique em 'Config Perfil' e atualize seus dados. Não esqueça de salvar as alterações." },
    { question: "Esqueci minha senha, e agora?", answer: "Na tela de login, clique em 'Esqueci minha senha' e siga as instruções para redefinir." },
    { question: "O aplicativo é gratuito?", answer: "Sim! O app é totalmente gratuito para todos os usuários." },
  ];

  const openFAQ = (answer) => {
    setFaqContent(answer);
    setFaqVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={[headerStyles.header, { backgroundColor: colors.green }]}>
        <TouchableOpacity 
          style={headerStyles.backButton} 
          onPress={() => navigation.navigate('Main', { screen: 'UserPerfil' })}
        >
          <MaterialIcons name="play-arrow" size={30} color="#fff" style={{ transform: [{ scaleX: -1 }] }} />
        </TouchableOpacity>
        <Text style={[headerStyles.headerTitle, { color: colors.white }]}>Dúvidas</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* Imagem topo */}
      <Image source={require('../../assets/suporte.png')} style={styles.imageHeader} />

      {/* FAQs */}
      <ScrollView contentContainerStyle={styles.faqContainer}>
        {faqs.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.faqButton}
            onPress={() => openFAQ(item.answer)}
          >
            <Text style={styles.faqText}>{item.question}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modal Resposta FAQ */}
      <Modal
        transparent
        visible={faqVisible}
        animationType="fade"
        onRequestClose={() => setFaqVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalAnswer}>{faqContent}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setFaqVisible(false)}>
              <Text style={styles.closeText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.green,
    paddingHorizontal: 10,
  },
  imageHeader: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 15,
  },
  faqContainer: {
    padding: 20,
    alignItems: "center",
  },
  faqButton: {
    backgroundColor: colors.white,
    width: "100%",
    height: 80,
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  faqText: {
    fontSize: 20,
    fontFamily: "Montserrat-SemiBold",
    color: colors.green,
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  modalAnswer: {
    fontSize: 20,
    fontFamily: "Montserrat-Regular",
    color: colors.green,
    marginBottom: 20,
    textAlign: "center",
  },
  closeButton: {
    backgroundColor: colors.green,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 25,
  },
  closeText: {
    color: "#fff",
    fontSize: 18,
    fontFamily: "Montserrat-SemiBold",
  },
});
