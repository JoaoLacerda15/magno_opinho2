import React, { use, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Modal,
  FlatList,
  TouchableHighlight
} from "react-native";
import { buttonsStyles } from "../../../components/buttons"; // mantenha se ainda usar os estilos
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import chat from '../../../Jsons/chat.json';
import items from '../../../Jsons/item.json';
import condicoes from '../../../Jsons/condicao.json';


export default function RequisitarProposta( { setQmEnviou, setPopUpProposta, popUpProposta, idLogado, idChat, requisicao } ) {

  const [mostrarInv, setInvVis] = useState(false);
  const [meuItem, setMeuItem] = useState();
  const [itemUR, setItemUR] = useState();
  const [valor, setValor] = useState("");

  const [qlPopUp, setQlPopUp] = useState();

  useEffect( () => {
    const esseChat = chat.find(i => i.id_chat == idChat);

    let itemM;
    let itemUR;

    if (idLogado == esseChat.id_usuario) {
      itemM = items.find(i => i.id == esseChat.id_item);
      itemUR = items.find(i => i.id == esseChat.id_itemUR);
    } else {
      itemUR = items.find(i => i.id == esseChat.id_item);
      itemM = items.find(i => i.id == esseChat.id_itemUR);
    }

    const condicao = condicoes.find(c => c.condicao == itemM.status);
    const condicaoUR = condicoes.find(c => c.condicao == itemUR.status);

    const arrayMyItem = {
      nome: itemM.nome,
      descricao: itemM.descricao,
      status: itemM.status,
      cor1: condicao.cor,
      cor2: condicao.cor2,
      volta: esseChat.volta
    }
    const arrayItemUR = {
      nome: itemUR.nome,
      descricao: itemUR.descricao,
      status: itemUR.status,
      cor1: condicaoUR.cor,
      cor2: condicaoUR.cor2,
      volta: esseChat.volta
    }

    // parei aq, falta adicionar o itemUR no popUp

    setMeuItem(arrayMyItem);
    setItemUR(arrayItemUR);

  }, [idLogado, idChat]);

  function verCondicao(status) {
    const condicao = condicoes.find(c => c.condicao === status);
    return condicao?.cor || "#ccc"; 
  }

  function verSymbol(status) {
    const condicao = condicoes.find(c => c.condicao === status);
    return condicao?.symbol || "help"; 
  }

  function verCorSeg(status) {
    const condicao = condicoes.find(c => c.condicao === status);
    return condicao?.cor2 || "#000"; 
  }


  // Função para alterar o item na tela de requisição, puxa o id do item e qual dos dois popUps foi clicado.
  // O sistema está funcionando pela const do useState, onde se for false é o do parceiro e se for true é o seu próprio
  function alterarItem(idItem, popUp) {
    const itemTroca = items.find(i => i.id == idItem);
    const condicaoMinha = condicoes.find(c => c.condicao == itemTroca.status);
    const esseChat = chat.find(i => i.id_chat == idChat);

    let minhaItem = {
      nome: itemTroca.nome,
      descricao: itemTroca.descricao,
      status: itemTroca.status,
      cor1: condicaoMinha.cor,
      cor2: condicaoMinha.cor2,
      volta: esseChat.volta
    }

    popUp ? setMeuItem(minhaItem) : setItemUR(minhaItem);
    setInvVis(!mostrarInv);

    // No back criar a modificação na tabela e dps já puxar de lá imediatamente, lembrar de puxar os item por id tbm

  }


  return (
    <Modal animationType="fade" transparent visible={true} onRequestClose={() => {}}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <TouchableOpacity style={styles.closeButton} onPress={() => {setPopUpProposta(!popUpProposta)}}>
            <Text style={styles.closeButtonText}>✖</Text>
          </TouchableOpacity>

          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Item do seu parceiro</Text>
              <View style={styles.itemCard}>
                <View style={styles.itemHeader}>
                  <View style={[styles.conditionTag, { backgroundColor: itemUR?.cor1, borderRadius: 10 }]}>
                    <Text style={[styles.conditionText, { color: itemUR?.cor2 }]}>{itemUR?.status}</Text>
                  </View>
                  <TouchableOpacity style={styles.editButton} onPress={() => {setInvVis(!mostrarInv); setQlPopUp(false)}}>
                    <MaterialDesignIcons name="pencil" size={25} color="#000"></MaterialDesignIcons>
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemTitle}>
                  {itemUR?.nome}
                </Text>
                <Text style={styles.itemDescription}>
                  {itemUR?.descricao}
                </Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Seu item</Text>
              <View style={styles.itemCard}>
                <View style={styles.itemHeader}>
                  <View style={[styles.conditionTag, { backgroundColor: meuItem?.cor1, borderRadius: 10 }]}>
                    <Text style={[styles.conditionText, { color: meuItem?.cor2 }]}>{meuItem?.status}</Text>
                  </View>
                  <TouchableOpacity style={styles.editButton} onPress={() => {setInvVis(!mostrarInv); setQlPopUp(true)}}>
                    <MaterialDesignIcons name="pencil" size={25} color="#000"></MaterialDesignIcons>
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemTitle}>
                  {meuItem?.nome}
                </Text>
                <Text style={styles.itemDescription}>
                  {meuItem?.descricao}
                </Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Volta quanto?</Text>
              <TextInput
                style={styles.cashBackInput}
                value={valor == "" ? "" : `R$${valor}`}
                placeholder={`R$${meuItem?.volta}`}
                editable={true}
                onChangeText={(text) => {
                  let filtrado = text.replace(/[^0-9,]/g, "");

                  // Garante que só tenha uma vírgula
                  const partes = filtrado.split(",");
                  if (partes.length > 2) {
                    filtrado = partes[0] + "," + partes.slice(1).join("").replace(/,/g, "");
                  }

                  setValor(filtrado);
                }}
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity
              style={buttonsStyles.longButton}
              onPress={() => {requisicao(true)}}
            >
              <Text style={buttonsStyles.longButtonText}>CONTINUAR</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>

      <View style={mostrarInv ? "" : { display: 'none' }}>
        <View style={style2.alinhar}>
          <View style={style2.fundoPreto}/>

          <View style={style2.main}>
            <TouchableOpacity style={styles.closeButton} onPress={() => {setInvVis(!mostrarInv)}}>
              <Text style={styles.closeButtonText}>✖</Text>
            </TouchableOpacity>
            <FlatList
              key={'grid'}
              style={lista.listaQd}
              data={items}
              numColumns={2}
              keyExtractor={(item, index) => index}
              renderItem={({ item }) => (
                <View style={{ width: '50%' }}>
                  <TouchableHighlight onPress={() => alterarItem(item.id, qlPopUp)}>
                    <View style={lista.item}>
                      <Image source={{ uri: item.imagens[0] }} style={lista.itemImage} />
                      <View style={lista.itemDetalhes}>
                        <Text style={lista.itemTitulo}>{item.nome}</Text>
                        <Text style={lista.itemFav}>★ 4 Favoritados</Text>
                        <Text
                          style={[lista.itemStatus, { backgroundColor: verCondicao(item.status), color: verCorSeg(item.status) }]}>
                          <MaterialIcons
                            name={verSymbol(item.status)}
                            size={12}
                            color={verCorSeg(item.status)}
                          />{item.status}</Text>
                      </View>
                    </View>
                  </TouchableHighlight>
                </View>
              )}
            />
          </View>
        </View>
      </View>

    </Modal>
  );
};

const style2 = StyleSheet.create({
  fundoPreto: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    backgroundColor: '#000',
    opacity: 0.7,
    zIndex: 2
  },
  alinhar: {
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 6
  },
  main: {
    position: 'relative',
    width: '90%',
    height: '80%',
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 15,
    zIndex: 3
  }
});

const lista = StyleSheet.create({
  listaQd: {
    marginBottom: 20,
  },
  item: {
    height: 'auto',
    width: '100%',
    flexDirection: 'column',
    borderRadius: 5,
    padding: 5,
    marginBottom: 30,
  },
  itemImage: {
    width: 150,
    height: 150,
    borderRadius: 8,
  },
  itemTitulo: {
    maxWidth: '10ch',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 4,
  },
  itemFav: {
    color: '#666',
    fontSize: 13,
  },
  itemStatus: {
    color: '#fff',
    paddingHorizontal: 6,
    borderRadius: 4,
    padding: 3,
    paddingInline: 5,
    fontSize: 12,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
});

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  popup: {
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    maxHeight: "90%",
    elevation: 5,
    overflow: "hidden",
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 1,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  content: {
    padding: 16,
    paddingTop: 48,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  itemCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  conditionTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  conditionText: {
    fontSize: 12,
    fontWeight: "600",
  },
  editButton: {
    padding: 4,
  },
  editIcon: {
    fontSize: 16,
    color: "#666",
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  itemDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  cashBackInput: {
    backgroundColor: "white",
    fontSize: 20,
    padding: 12,
    borderRadius: 10,
    borderColor: "#ccc",
    borderWidth: 1,
  },
});