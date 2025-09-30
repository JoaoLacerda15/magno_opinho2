import React, { useState, useEffect } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';
import colors from '../../constants/colors';
import { useHeaderHeight } from "@react-navigation/elements";

import { headerStyles } from '../../components/header';

import RequisitarProposta from './components/contraProposta';
import RequisitarTroca from './components/requisicaoTroca';

import RequisitarLocal from './components/propostaLocal';
import PropostaLocal from './components/requisicaoLocal';

import { useAuth } from '../../context/authContext';
import { userChatInfos } from "../../hooks/chat"
import { listenMessages, sendMessage } from '../../services/mensagem';


export default function ChatScreen() {

  const headerHeight = useHeaderHeight();

  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params;

  const [mensagem, setMensagem] = useState('');
  const [fotoPerfil, setFoto] = useState();
  const [mensagens, setMensagens] = useState([]);
  const [nomeUser, setNomeUser] = useState("Nome de Usuário");
  const [nickName, setNickName] = useState("@nickname");

  const [popUpOpcoes, setOpcoes] = useState(false);
  const [popUpProposta, setPopUpProposta] = useState(false);
  const [popUpLocal, setPopUpLocal] = useState(false);
  const [mostrarReq, setMostrarReq] = useState(false);
  const [mostrarLocal, setMostrarLocal] = useState(true);

  const [showOpEscam, setShowOpEscam] = useState(true); 
  const [qmEnviouProp, setQmEnviouProp] = useState();
  const [qmEnviouLocal, setQmEnviouLocal] = useState();

  const { user } = useAuth();
  let id_logado = user?.uid;

  const { userInfos, loading } = userChatInfos(id);

  const fotoNula = require("../../assets/escamboHead.png");

  // Coletar qual usuário tá logado
  useEffect(() => {

      if (!userInfos || !userInfos.outroUsuario) return;

      const usuario = userInfos.outroUsuario;

      setFoto(!usuario?.photoURL ? fotoNula : { uri: usuario?.photoURL });
      setNomeUser(usuario?.nome);
      setNickName(`@${usuario?.username}`);

    if (userInfos.qmEnviou == "") {
      setShowOpEscam(true);
      setMostrarReq(false);
    } else {
      setShowOpEscam(false);
      setMostrarReq(true);
    }

    if (userInfos.local == "") {
      setShowOpEscam(true);
      setMostrarLocal(false);
    } else {
      setShowOpEscam(false);
      setMostrarLocal(true);
    }

    setQmEnviouProp(userInfos.qmEnviou);
    setQmEnviouLocal(userInfos.local);

  }, [id, userInfos]);

  // Coletar o id do chat e as mensagens

  useEffect(() => {
    const unsubscribe = listenMessages(id, (msgs) => {
      const mensagensFormatadas = (msgs || []).map((mensagem, index) => {

        return {
          id: index.toString(),
          texto: mensagem?.mensagem || '',
          euEnvieiMSG: mensagem?.id_usuario == id_logado,
          minhaMSG: userInfos?.id_usuario == mensagem?.id_usuario
        };
      });
  
      setMensagens(mensagensFormatadas);
    });
  
    return () => unsubscribe(); // remove listener ao desmontar
  }, [id, id_logado, userInfos]);

  // Função para envio de mensagens
  const enviarMensagem = async () => {
    if (!mensagem.trim()) return;

    await sendMessage(id, id_logado, mensagem);

    setMensagem("")
    console.log("Enviou Uma Mensagem")
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.balao,
        item.minhaMSG ? styles.balaoAzul : styles.balaoVermelho,
        item.euEnvieiMSG ? styles.balaoDireita : styles.balaoEsquerda,
      ]}
    >
      <Text style={styles.textoMensagem}>{item.texto}</Text>
    </View>
  );

  function msgTroca(pedido) {
    if (pedido) {
      setMostrarReq(!mostrarReq);
      setPopUpProposta(!popUpProposta);
    }
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Carregando chats...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#222" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      keyboardVerticalOffset={headerHeight + -47} // ajuste fino para não sobrepor o header
    >
      <View style={styles.container}>

        {popUpProposta && (
          <RequisitarProposta 
            setQmEnviou={qmEnviouProp}
            setPopUpProposta={setPopUpProposta}
            popUpProposta={popUpProposta}
            idLogado={id_logado}
            idChat={id}
            requisicao={msgTroca}
            />
          
        )}

        {popUpLocal && (
          <RequisitarLocal
          setPopUpLocal={setPopUpLocal}
          popUpLocal={popUpLocal}
          />
        )}

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={[headerStyles.backButton, styles.backButton]}
            onPress={() => navigation.navigate('Main', { screen: 'Contatos' })}
          >
            <MaterialIcons name="play-arrow" size={30} color="#000" style={{ transform: [{ scaleX: -1 }] }} />
          </TouchableOpacity>
          <Image source={fotoPerfil} style={styles.fotoDePerfil} />
          <View style={styles.infos}>
            <Text style={styles.nomeUsuario}>{nomeUser}</Text>
            <Text style={styles.nickName}>{nickName}</Text>
            <Text style={{ color: '#fff' }}>Offline</Text>
          </View>
        </View>

        {/* PopUP das opções escambo */}
        <View style={popUpOpcoes ? popUp.main : popUp.desligado}>
          <TouchableOpacity style={popUp.fundoClickavel} onPress={() => setOpcoes(!popUpOpcoes)}/>
          <View style={popUp.fundoPreto}/>
          <View style={popUp.card}>

            <View>
              <TouchableOpacity
                style={[headerStyles.backButton, { position: 'absolute', top: -25, zIndex: 6, left: -20, backgroundColor: colors.white, borderRadius: 25, boxShadow: '2px 2px 5px 0.1px #ddd'}]}
                onPress={() => setOpcoes(!popUpOpcoes)}>
                <MaterialIcons name="play-arrow" size={30} color="#000" style={{ transform: [{ scaleX: -1 }]}} />
              </TouchableOpacity>

              <Text style={popUp.textoTitulo}>
                Qual ação você quer fazer?
              </Text>
            </View>


            <View style={popUp.alinhar}>
              <Text style={popUp.textoNormal}>
                Enviar uma nova proposta
              </Text>
              <TouchableOpacity style={popUp.botao} onPress={() => {setOpcoes(!popUpOpcoes); setPopUpProposta(!popUpProposta);}}>
                <Text style={popUp.textoBotao}>Enviar</Text>
              </TouchableOpacity>
            </View>
            <View style={popUp.alinhar}>
              <Text style={popUp.textoNormal}>
                Marcar local de encontro
              </Text>
              <TouchableOpacity style={popUp.botao} onPress={() => {setOpcoes(!popUpOpcoes); setPopUpLocal(!popUpLocal);}}>
                <Text style={popUp.textoBotao}>Marcar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* MENSAGENS */}
        <FlatList
          data={mensagens}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 10, paddingHorizontal: 10 }}
        />

        {mostrarReq && (<RequisitarTroca id={id} idLogado={id_logado} qmEnviou={qmEnviouProp}></RequisitarTroca>)}
        {mostrarLocal && (<PropostaLocal date={userInfos.data} time={userInfos.hora} local={userInfos.local.locals} logado={id_logado} enviou={userInfos.local.enviou}></PropostaLocal>)}

        {/* INPUT DE MENSAGEM */}
        <View style={styles.inputArea}>
          <View style={styles.areaMensagem}>
            <TextInput
              style={styles.input}
              placeholder="Mensagem"
              placeholderTextColor={'#fff'}
              value={mensagem}
              onChangeText={setMensagem}
            />
            <TouchableOpacity style={styles.icone}>
              <MaterialDesignIcons name="paperclip" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
          {/* Funções do escambo */}
          { showOpEscam &&
            <TouchableOpacity onPress={() => setOpcoes(!popUpOpcoes)}>
              <Image source={require("../../assets/logo.png")} style={styles.popUpButton}/>
            </TouchableOpacity>
          }
          <TouchableOpacity style={styles.enviarBtn} onPress={enviarMensagem}>
            <MaterialDesignIcons name="send" size={35} color="#000" />
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
}

const popUp =  StyleSheet.create({
  main: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2
  },
  desligado: {
    display: 'none'
  },
  fundoPreto: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
    backgroundColor: colors.black,
    opacity: 0.7,
    zIndex: 2
  },
  fundoClickavel: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
    zIndex: 3
  },
  card: {
    width: '80%',
    height: '60%',
    flex: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#fafafa',
    borderRadius: 10,
    paddingVertical: '7%',
    padding: '5%',
    zIndex: 3
  },
  textoTitulo: {
    color: colors.black,
    textAlign: 'center',
    fontFamily: 'arial',
    fontSize: 25,
    fontWeight: 'bold',
    backgroundColor: colors.white,
    padding: 30,
    borderRadius: 25,
    boxShadow: '2px 2px 5px 0.1px #aaa'
  },
  textoNormal: {
    color: colors.black,
    fontFamily: 'arial',
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10
  },
  textoBotao: {
    color: colors.white,
    fontFamily: 'arial',
    fontSize: 18,
    fontWeight: 'bold'
  },
  alinhar: {
    display: 'flex',
    flexDirection: 'collun',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 10,
    borderRadius: 25,
    boxShadow: '2px 2px 5px 0.1px #aaa'
  },
  botao: {
    width: '90%',
    height: 'auto',
    display: 'flex',
    alignItems: 'center',
    padding: 15,
    borderRadius: 20,
    backgroundColor: colors.red,
    marginVertical: 10,
  },
});


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    height: 125,
    width: '100%',
    backgroundColor: '#3f59bf',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  backButton: {
    width: 'auto',
    marginInline: 15,
    backgroundColor: '#fff',
    borderRadius: '50%'
  },
  fotoDePerfil: {
    width: 50,
    height: 50,
    marginRight: 15,
    borderRadius: 25
  },
  nomeUsuario: {
    fontFamily: 'arial',
    fontWeight: 'bold',
    fontSize: 25,
    color: '#fff'
  },
  nickName: {
    fontFamily: 'arial',
    marginBottom: 3,
    color: '#fff'
  },
  balao: {
    maxWidth: '75%',
    padding: 10,
    borderRadius: 18,
    marginVertical: 4,
  },
  balaoAzul: {
    backgroundColor: colors.blue,
  },
  balaoVermelho: {
    backgroundColor: colors.red,
    alignSelf: 'flex-end',
  },
  balaoEsquerda: {
    alignSelf: 'flex-start',
  },
  balaoDireita: {
    alignSelf: 'flex-end',
  },
  textoMensagem: {
    color: '#fff',
    fontSize: 16,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    marginBottom: 40
  },
  areaMensagem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F02D5E',
    borderRadius: 50,
    paddingHorizontal: 15,
    flex: 1,
    marginRight: 10
  },
  input: {
    height: 50,
    flex: 1,
    color: '#fff',
    fontSize: 18
  },
  enviarBtn: {
    marginLeft: 5,
  },
  popUpButton: {
    width: 40,
    height: 40,
    marginInline: 10
  }
});