import React, { useState, useEffect} from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import colors from '../../../constants/colors';

import chat from '../../../Jsons/chat.json';
import items from '../../../Jsons/item.json';
import condicoes from '../../../Jsons/condicao.json';


export default function requisitarTroca( { id, idLogado, qmEnviou } ) {

  // Ao apertar no aceitar ou recusar ele executara uma função para mudar o banco de dados e atualizar os novos dados sugeridos pela requisição

  // Ajustar os dados para imprimir corretamente e dar um jeito da requisição mostrar as opções somente para qm foi feita a proposta e para qm fez a proposta mostrar somente os itens
  // Colocar tbm para q fique distribuidos os campos de forma certa

  const [meuItem, setMeuItem] = useState();
  const [itemUR, setItemUR] = useState();

  idTemporario = 2;

  useEffect( () => {
    const esseChat = chat.find(i => i.id_chat == idTemporario);

    let itemM;
    let itemUR;

    if (idLogado == esseChat.id_usuario) {
      itemM = items.find(i => i.id == esseChat.newItemM);
      itemUR = items.find(i => i.id == esseChat.newItemU);
    } else {
      itemUR = items.find(i => i.id == esseChat.newItemM);
      itemM = items.find(i => i.id == esseChat.newItemU);
    }

    const condicao = condicoes.find(c => c.condicao == itemM?.status);
    const condicaoUR = condicoes.find(c => c.condicao == itemUR?.status);

    const arrayMyItem = {
      nome: itemM?.nome,
      imagem: itemM?.imagens[0],
      status: itemM?.status,
      cor1: condicao?.cor,
      cor2: condicao?.cor2,
      volta: esseChat?.volta
    }
    const arrayItemUR = {
      nome: itemUR?.nome,
      imagem: itemUR?.imagens[0],
      status: itemUR?.status,
      cor1: condicaoUR?.cor,
      cor2: condicaoUR?.cor2,
      volta: esseChat?.volta
    }

    // parei aq, falta adicionar o itemUR no popUp

    setMeuItem(arrayMyItem);
    setItemUR(arrayItemUR);

  }, [id]);

  function limitarTextoList(texto) {
    
    if (texto) {
      if (texto.length > 40) {
        texto = texto.substring(0, 40)
        texto = texto + "..."
      }
      return texto
    }
  }

  return (
    <View style={styles.wrapper}>
      {/* Itens da troca */}
      <View style={styles.container}>
        {/* Você */}
        <View style={styles.card}>
          <View style={styles.voceTag}>
            <Text style={styles.voceText}>Seu item</Text>
          </View>
          <Image source={{ uri: meuItem?.imagem}} style={styles.imageItem} />
          <Text style={styles.desc}>{limitarTextoList(meuItem?.nome)}</Text>
        </View>

        {/* Ícone central */}
        <View style={styles.iconArea}>
          <Image style={{ width: 28, height: 28, marginBottom: 45 }} source={require('../../../assets/logo.png')} />
        </View>

        {/* Outro usuário */}
        <View style={styles.card}>
        <View style={styles.voceTag}>
            <Text style={styles.voceText}>Item do Parceiro</Text>
        </View>
          <Image source={{ uri: itemUR?.imagem }} style={styles.imageItem} />
          <Text style={styles.desc}>
            {limitarTextoList(itemUR?.nome)}
          </Text>
        </View>
      </View>

      <View style={{ height: 1, backgroundColor: colors.red, width: '80%' }}></View>

      <Text style={styles.desc}> <Text style={{ fontWeight: 'bold' }}>Volta quanto: </Text> {`R$${meuItem?.volta}`}</Text>

      {/* Botões */}
      {qmEnviou != idLogado ? (
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.acceptButton} onPress={() => console.log("Aceitei")}>
            <Text style={styles.acceptButtonText}>ACEITAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.rescheduleButton} onPress={() => console.log("recusei")}>
            <Text style={styles.rescheduleButtonText}>RECUSAR</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <Text style={{ color: colors.red }}>Aguardando a resposta do seu parceiro...</Text>
        </View>
      )}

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
  imageItem: {
    width: 120,
    height: 100,
    borderRadius: 8,
  },
  desc: {
    fontSize: 14,
    marginBlock: 5,
    textAlign: 'center',
  },
  voceTag: {
    backgroundColor: '#000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    position: 'absolute',
    top: -12,
    zIndex: 1,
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
