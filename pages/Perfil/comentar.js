import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  Dimensions,
  TextInput,
  SafeAreaView,
  StyleSheet
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useFocusEffect, useRoute } from '@react-navigation/native';
import * as NavigationBar from 'expo-navigation-bar';
import * as SystemUI from 'expo-system-ui';
import StarRating from 'react-native-star-rating-widget';
import { useAuth } from '../../context/authContext';

import colors from '../../constants/colors';
import { popupStyles } from '../../components/popup';
import { buttonsStyles } from '../../components/buttons';
import { headerStyles } from '../../components/header';

//comentar
import { enviarComentario } from '../../services/commentService';

const { width } = Dimensions.get('window');
const baseWidth = 375;
const scale = width / baseWidth;

export default function Comentar() {
  const navigation = useNavigation();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [exitModalVisible, setExitModalVisible] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      NavigationBar.setButtonStyleAsync('dark');
      SystemUI.setBackgroundColorAsync('#ffffff');
      return () => {
        NavigationBar.setButtonStyleAsync('light');
        SystemUI.setBackgroundColorAsync('#FF0045');
      };
    }, [])
  );

  //pegando uid

  const { user } = useAuth();
  //console.log('user logado', user)

  const route = useRoute();
  const dadosAvaliado = route.params || {};
  const destinatarioUID = dadosAvaliado?.uid;
  const photoURL = dadosAvaliado?.photoURL;

  const handleComment = async () => {
    if (comment.length === 0) {
      alert('Digite um comentário.');
      return;
    }
    if (comment.length > 300) {
      alert('Comentário excede o limite de 300 caracteres.');
      return;
    }

    const destinatarioUID = dadosAvaliado?.uid;
    const autorUID = user?.uid;

    const resultado = await enviarComentario(destinatarioUID, autorUID, rating, comment);

    if (resultado?.success) {
      //alert('Comentário enviado com sucesso!');
      navigation.goBack();
    } else {
      alert('Erro ao enviar comentário.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Modal visible={exitModalVisible} transparent animationType="fade">
        <View style={popupStyles.centeredView}>
          <View style={popupStyles.modalView}>
            <Text style={popupStyles.modalText}>Enviar comentário?</Text>
            <View style={popupStyles.modalButtons}>
              <TouchableOpacity
                style={[popupStyles.modalButton, popupStyles.noButton]}
                onPress={() => setExitModalVisible(false)}
              >
                <Text style={popupStyles.noButtonText}>Não</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[popupStyles.modalButton, popupStyles.yesButton]}
                onPress={handleComment}
              >
                <Text style={popupStyles.yesButtonText}>Sim</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Header */}
      <View style={headerStyles.header}>
        <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.goBack()}>
          <MaterialIcons
            name="play-arrow"
            size={30 * scale}
            color="#000"
            style={{ transform: [{ scaleX: -1 }] }}
          />
        </TouchableOpacity>
      </View>

      {/* Avatar e avaliação */}
      <View style={styles.userConteiner}>
        <Image
          source={
            photoURL
              ? { uri: photoURL }
              : require('../../assets/escamboHead.png')
          }
          style={styles.userAvatar}
        />
        <View style={styles.userTextArea}>
          <Text style={styles.userQuestion}>Como é esse usuário?</Text>
          <StarRating rating={rating} onChange={setRating} starSize={30} color="gold" />
        </View>
      </View>

      {/* Área de comentário */}
      <View style={styles.commentConteiner}>
        <Text style={styles.titleComment}>Comentário</Text>
        <TextInput
          placeholder="Digite aqui (máx. 300 caracteres)..."
          multiline
          maxLength={300}
          numberOfLines={15}
          style={styles.textArea}
          textAlignVertical="top"
          value={comment}
          onChangeText={setComment}
        />
      </View>

      <TouchableOpacity style={buttonsStyles.buttonForm} onPress={() => setExitModalVisible(true)}>
        <Text style={buttonsStyles.buttonFormText}>Enviar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    fontFamily: 'Montserrat',
    marginTop: 20,
    marginBottom: 10,
  },
  flatList: {
    flex: 1,
    padding: 10 * scale,
    paddingBottom: 40 * scale,
  },
  userConteiner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  userAvatar: {
    width: 60 * scale,
    height: 60 * scale,
    borderRadius: 30 * scale,
    marginRight: 15 * scale,
  },
  userTextArea: {
    flex: 1,
  },
  userQuestion: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.black,
  },
  commentConteiner: {
    paddingHorizontal: 10,
  },
  titleComment: {
    fontSize: 18,
    color: colors.black,
  },
  textArea: {
    height: 570,
    padding: 15,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 15,
    backgroundColor: colors.thirdGray,
    textAlignVertical: 'top',
    fontSize: 16,
  },
});
