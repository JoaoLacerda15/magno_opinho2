import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // para ícone de busca
import BarraNavegacao from '../../components/navegador';
import { useNavigation } from "@react-navigation/native";

import { useAuth } from '../../context/authContext';

import { userContats } from "../../hooks/contatos"

export default function TelaDeChats() {
  const [selectedTab, setSelectedTab] = useState('Chats');

  const navigation = useNavigation();

  const { chats, loading } = userContats();

  const { user } = useAuth();
  let idLogado = user?.uid;

  const fotoNula = require("../../assets/escamboHead.png")

  if (loading) {
    console.log("Carregando os dados família");
  }

  // console.log(JSON.stringify(chats, null, 2));

  const tabelaUni = chats.map(chat => {

    const mensagensArray = chat.mensagens ? Object.values(chat.mensagens) : []

    const ultimaMensagem = mensagensArray[mensagensArray.length - 1];
    

    return {
      idChat: chat?.id_chat,
      ultimaMensagem: ultimaMensagem?.mensagem || 'Nenhuma mensagem',
      nomeUsuario: chat.outroUsuario?.nome || 'Usuário desconhecido',
      nickName: chat.outroUsuario?.username || '',
      fotoPerfil: !chat.outroUsuario?.photoURL ? fotoNula : { uri: chat.outroUsuario?.photoURL },
      localizacao: chat.localizacao || 'Local não informado',
      statusColor: '#0f0'
    };
    })

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate('Chat', {"id": item.idChat})}>
      <View style={styles.chatItem}>
        <View>
          <Image source={item.fotoPerfil} style={styles.avatar} />
          <View
            style={[styles.statusDot, { backgroundColor: item.statusColor }]}
          />
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.name}>{item.nomeUsuario}</Text>
          <Text style={styles.username}>{item.nickName}</Text>
          <Text style={styles.lastMessage}>{item.ultimaMensagem}</Text>
        </View>
        <Text style={styles.time}>{item.localizacao}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Topo */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>
        <Ionicons name="search" size={24} color="black" />
      </View>    

      {
        loading && (
          <Text>Carregando família</Text>
        )
      }

      {
        !loading && (
          <FlatList
            data={tabelaUni}
            renderItem={renderItem}
            keyExtractor={(item) => item.idChat.toString()}
            style={styles.chatList}
            ListEmptyComponent={() => (
              <Text style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>
                Você ainda não tem chats adicionados.
              </Text>
            )}
          />
        )
      }
      {/* Lista de Conversas */}


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  tabs: {
    flexDirection: 'row',
    marginVertical: 16,
    backgroundColor: '#e5e5e5',
    borderRadius: 20,
    padding: 4,
    justifyContent: 'center',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#555',
  },
  activeTab: {
    backgroundColor: '#fff',
  },
  activeTabText: {
    fontWeight: 'bold',
    color: '#000',
  },
  chatList: {
    marginTop: 20,
    paddingHorizontal: 16
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: 'absolute',
    bottom: 0,
    left: 38,
    borderWidth: 2,
    borderColor: '#fff',
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  username: {
    color: '#c53030',
    fontSize: 13,
  },
  lastMessage: {
    color: '#555',
    fontSize: 12,
  },
  time: {
    color: '#555',
    fontSize: 13,
  },
});