import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, TouchableOpacity, StatusBar, FlatList, ScrollView, KeyboardAvoidingView,Platform, Modal, ActivityIndicator } from 'react-native';
import { IconButton } from 'react-native-paper';
import { useNavigation } from "@react-navigation/native";
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/authContext';
import { handleAddItem } from '../../services/addItemService';
import { useHeaderHeight } from "@react-navigation/elements";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { popupStyles } from "../../components/popup"

//adcionei ai
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { headerStyles } from '../../components/header';
import condicoes from '../../Jsons/condicao.json';
import categorias from '../../Jsons/categorias.json';

import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { uploadImagesAsync } from '../../utils/uploadImagem';


export default function AddItem() {
  const headerHeight = useHeaderHeight();
  const [saving, setSaving] = useState(false);

  let [selecao, setSelecao] = useState(1);
  let [selecionado, setSelecionado] = useState("");
  let [imagens, setImagens] = useState([]);
  let [DDC, setMDDC] = useState(false);
  let [CDDC, setCMDDC] = useState(false);
  let [condicionador, setCondicionador] = useState("Condição");
  let [corCondicao, setCorCondicao] = useState("#eee");
  let [corTexto, setCorTexto] = useState("#e91e63");
  let [categoria, setCategoria] = useState([]);
  let [cadeiaFalse, setCadeiaFalse] = useState(Array(categorias.length - 1).fill(false));
  let [popUpLimite, setPopUpLimite] = useState(false);
  let [popUpImagem, setPopUpImagem] = useState(false);
  let [urlImagem, setUrlImagem] = useState('');
  const [nome, setNome] = useState('');
  const [valor, setValor] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [descricao, setDescricao] = useState('');
  const { user } = useAuth();

  function ehImagem(url) {
    return /\.(jpeg|jpg|gif|png|webp|bmp|svg)$/i.test(url);
  }

  function imagemSelecionada(posicao) {
    imagens.forEach((item) => {
      if (posicao == item.id) {
        setSelecao(item.id)
        setSelecionado(item.url)
      }
    })
  }

  function mudarBotao(condicaoNome) {
    let condicao = condicoes.find(c => c.condicao == condicaoNome)

    setCondicionador(condicao.condicao);
    setCorCondicao(condicao.cor);
    setCorTexto(condicao.cor2);
  }

  function addCategoria(categoriaId) {
    let maximo = 0;

    cadeiaFalse.map((catg) => {
      if (catg) {
        maximo += 1;
      }
    })
    let ACategoria = categorias.find(c => c.id == categoriaId);

    if (maximo < 3) {

      if (!cadeiaFalse[categoriaId]) {
        let asCategorias = [...categoria];
        asCategorias.push(ACategoria.nome);
        setCategoria(asCategorias);

        let cadeia = [...cadeiaFalse];
        cadeia[categoriaId] = !cadeia[categoriaId];
        setCadeiaFalse(cadeia);
      } else {
        setCategoria(categoria.filter(c => c != ACategoria.nome));

        let cadeia = [...cadeiaFalse];
        cadeia[categoriaId] = !cadeia[categoriaId];
        setCadeiaFalse(cadeia);
      }
    } else {
      if (cadeiaFalse[categoriaId]) {
        let arrayCategoria = categoria.filter(c => c !== ACategoria.nome);
        setCategoria(arrayCategoria);

        let cadeia = [...cadeiaFalse];
        cadeia[categoriaId] = !cadeia[categoriaId];
        setCadeiaFalse(cadeia);
      } else {
        setPopUpLimite(!popUpLimite)
      }
    }
  }

  function opcoesDropdown() {
    return condicoes.map((condicao) => (
      <TouchableOpacity key={condicao.condicao} style={{ width: '100%', height: 'auto' }} onPress={() => mudarBotao(condicao.condicao)}>
        <View style={styles.categoriaMDD}>
          <IconButton icon={() => <MaterialDesignIcons name="circle" color={condicao.cor} size={15} />}> </IconButton>
          <Text style={styles.textoMDD}>{condicao.condicao}</Text>
        </View>
      </TouchableOpacity>
    ))
  }

  function opcoesCategorias() {
    return categorias.map((categoriaa) => (
      <View key={categoriaa.id}>
        <TouchableOpacity style={{ width: '100%', height: 'auto' }} onPress={() => addCategoria(categoriaa.id)}>
          <View style={styles.categoriaCMDD}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <IconButton icon={() => <MaterialDesignIcons name={categoriaa.icone} color="#000" size={15} />}> </IconButton>
              <Text style={styles.textoCMDD}>{categoriaa.nome}</Text>
            </View>
            <Text style={{ fontSize: 22 }}>{cadeiaFalse[categoriaa.id] ? "-" : "+"}</Text>
          </View>
        </TouchableOpacity>
        <View style={{ width: '100%', height: 1, backgroundColor: '#bbb' }} />
      </View>
    ))
  }

  function addImagem(url) {
    if (ehImagem(url)) {
      console.log("É uma imagem valida");
      let imagem = imagens;
      imagem.push({
        "id": imagem.length,
        "url": url
      })

      setImagens(imagem);
      console.log(imagem)
    } else {
      console.log("Não é uma imagem valida");
    }
  }

  function delImagem(id) {
    const novasImagens = imagens.filter((item) => item.id !== id);

    const imagensReindexadas = novasImagens.map((item, index) => ({
      ...item,
      id: index
    }));

    setImagens(imagensReindexadas);

    // Se a imagem selecionada foi excluída, limpa o selecionado
    if (selecao === id) {
      setSelecao(null);
      setSelecionado('');
    }
  }

  async function selecionarImagens() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Precisamos de permissão para acessar suas fotos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,   // múltiplas imagens
      selectionLimit: 6,               // opcional
      quality: 1,                      // manter qualidade antes de comprimir
    });

    if (result.canceled) return;

    // Comprimir/redimensionar e adaptar ao seu formato {id, url}
    const processed = await Promise.all(
      result.assets.map(async (a, idx) => {
        const manip = await ImageManipulator.manipulateAsync(
          a.uri,
          [{ resize: { width: 1024 } }],                     // produto: ~500–700KB
          { compress: 0.75, format: ImageManipulator.SaveFormat.JPEG }
        );
        return { id: imagens.length + idx, url: manip.uri };
      })
    );

    setImagens(prev => [...prev, ...processed]);
    if (!selecionado && processed.length > 0) {
      setSelecionado(processed[0].url);
      setSelecao(processed[0].id);
    }
  }



  const navigation = useNavigation();

  return (
    <KeyboardAwareScrollView
    style={{ flex: 1, backgroundColor: "#222" }}
    contentContainerStyle={{ flexGrow: 1 }}
    enableOnAndroid={true}
    extraScrollHeight={80}
    keyboardOpeningTime={0}
  >
      <View style={styles.container}>
        <View style={popUpLimite ? styles.telaPopUp : styles.escondido}>
          <View style={styles.fundoPreto} />
          <View style={styles.popUp}>
            <Text style={styles.textoPopUp}>O limite de categorias é de 3</Text>
            <TouchableOpacity style={styles.botaoPopUp} onPress={() => setPopUpLimite(!popUpLimite)}>
              <Text style={styles.textBotaoPopUp}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Modal
          visible={saving}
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

        <View style={popUpImagem ? styles.telaPopUp : styles.escondido}>
          <View style={styles.fundoPreto} />
          <View style={styles.popUp}>
            <Text style={styles.textoPopUp}>Digite o Url da Imagem:</Text>
            <View style={styles.linhaInput}><TextInput style={styles.inputImage} value={urlImagem} onChangeText={setUrlImagem} placeholder='https://endereco-da-imagem' /></View>
            <TouchableOpacity style={styles.botaoPopUp} onPress={() => { if (urlImagem == '') { console.log('está vazio') } else { setPopUpImagem(!popUpImagem); addImagem(urlImagem) } }}>
              <Text style={styles.textBotaoPopUp}>Enviar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <SafeAreaView>

          <StatusBar backgroundColor={"#e91e63"} barStyle="light-content" />

          <View style={headerStyles.header}>
            <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.navigate('Main', { screen: 'Inventario' })}>
              <MaterialIcons name="play-arrow" size={30} color="#000" style={{ transform: [{ scaleX: -1 }] }} />
            </TouchableOpacity>

            <Text style={headerStyles.headerTitle}>Adicionar Item</Text>

            {/* Espaço vazio para balancear layout e centralizar o título */}
            <View style={{ width: 40 }} />
          </View>


          <View style={{ padding: 20 }}>

            {/* Nome do Item */}
            <Text style={styles.label}>Nome do item</Text>
            <TextInput style={styles.input} placeholder="Nome do produto" value={nome} onChangeText={setNome} />

            {/* Valor e Estado do item */}
            <View style={styles.row}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Valor Estimado</Text>
                <View style={styles.currencyInput}>
                  <Text style={styles.currencySymbol}>R$</Text>
                  <TextInput style={styles.valorInput} keyboardType="numeric" placeholder="00,00" value={valor} onChangeText={setValor} />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Condição</Text>
                <View>

                  {/* Menu DropDown */}
                  <TouchableOpacity style={[{ backgroundColor: corCondicao }, styles.dropdown]} onPress={() => setMDDC(!DDC)}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: '20' }}>
                      <Text style={[{ color: corTexto }, styles.dropdownText]}>{condicionador}</Text>
                      <IconButton icon={() => <MaterialDesignIcons style={DDC ? "" : { transform: [{ rotateZ: "90deg" }] }} name="play" color="#000" size={20} />} />
                    </View>
                  </TouchableOpacity>

                  <View style={DDC ? styles.MDD : styles.escondido}>

                    {opcoesDropdown()}

                  </View>

                </View>
              </View>
            </View>

            <Text style={styles.label}>Quantidade do Item</Text>
            <TextInput style={styles.input} placeholder="10" value={quantidade} onChangeText={setQuantidade} />

            {/* Categoria do item */}
            <View style={styles.scrollCategoria}>
              <Text style={styles.label}>Categoria</Text>
              <TouchableOpacity style={[{ backgroundColor: '#eee', color: '#e91e63' }, styles.dropdown]} onPress={() => setCMDDC(!CDDC)}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: '20' }}>
                  <Text style={styles.dropdownText}>{categoria.length == 0 ? "Categorias" : categoria.join(", ")}</Text>
                  <IconButton icon={() => <MaterialDesignIcons style={CDDC ? "" : { transform: [{ rotateZ: "90deg" }] }} name="play" color="#000" size={20} />} />
                </View>
              </TouchableOpacity>

              <ScrollView style={CDDC ? styles.CMDD : styles.escondido}>
                {opcoesCategorias()}
              </ScrollView>
            </View>

            {/* Lista de Imagens */}
            <View style={styles.imageSection}>
              <View style={styles.imageUpload}>
                {/* imagem principal */}
                <Text style={styles.imageText}>Imagem</Text>
                <Image source={selecionado ? { uri: selecionado } : ''} style={styles.imagemPrincipal} />
              </View>

              <FlatList style={styles.thumbnailArea}
                key="listaImagens"
                contentContainerStyle={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                data={imagens}
                numColumns={1}
                keyExtractor={(imagens) => imagens.id}
                renderItem={({ item }) => (
                  <TouchableOpacity onPress={() => imagemSelecionada(item.id)} key={item.id} underlayColor="#e91e63" style={{ borderRadius: 6, marginTop: 10 }}>
                    <View style={{ position: 'relative' }}>
                      <Image
                        source={item.url ? { uri: item.url } : require('../../assets/bike1/bike.jpg')}
                        style={selecao == item.id ? styles.selecionado : styles.thumbnail}
                      />
                      <TouchableOpacity style={styles.iconDelete} onPress={() => delImagem(item.id)}>
                        <IconButton icon={() => <MaterialDesignIcons name="delete" color="#e91e63" size={30} />} />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>

                )}
                ListFooterComponent={() => (
                  <TouchableOpacity style={[{ marginTop: 10 }, styles.addThumb]} onPress={selecionarImagens}>
                    <Text style={styles.addThumbText}>+</Text>
                  </TouchableOpacity>
                )}
                ListEmptyComponent={<View />}
              />
            </View>

            {/* Descrição do produto*/}
            <Text style={styles.label}>Descrição do Produto</Text>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="descrição do produto"
              multiline
              value={descricao}
              onChangeText={setDescricao}
            />

            {/* Botão para concluir e adicionar o item */}
            <TouchableOpacity
              style={styles.button}
              onPress={async () => {
                try {
                  setSaving(true);
                  const imagensUrls = await uploadImagesAsync(imagens, user.uid);
                  await handleAddItem({
                    user,
                    nome,
                    condicionador,
                    categoria,
                    quantidade,
                    descricao,
                    valor,
                    imagens: imagensUrls.map((url, idx) => ({ id: idx, url })),
                    navigation
                  });
                  setSaving(false);
                } catch (e) {
                  alert('Erro ao adicionar item: ' + e.message);
                }
              }}
            >
              <Text style={styles.buttonText}>Adicionar</Text>
            </TouchableOpacity>

          </View>
        </SafeAreaView>
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: '#fff',
  },
  botaoVoltar: {
    position: 'absolute',
    top: 15,
    left: 10,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    marginTop: 12,
  },
  input: {
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#e91e63',
    paddingVertical: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputGroup: {
    flex: 1,
    marginRight: 10,
  },
  currencyInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#e91e63',
  },
  currencySymbol: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 4,
  },
  valorInput: {
    flex: 1,
    paddingVertical: 4,
  },
  dropdown: {
    position: 'relative',
    padding: 10,
    borderRadius: 6,
    marginTop: 2,
  },
  dropdownText: {
    fontSize: 14,
  },
  imageSection: {
    width: '100%',
    height: 200,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 16,
    alignItems: 'flex-start',
    alignSelf: 'flex-end',
  },
  imageUpload: {
    width: '200',
    aspectRatio: 1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    position: 'absolute',
    fontSize: 30,
    color: '#fff',
    fontWeight: 'bold',
  },
  imagemPrincipal: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    backgroundColor: '#fff',
    borderRadius: 15
  },
  thumbnailArea: {
    width: '100%',
    marginLeft: 50,
    backgroundColor: '#eee',
    boxShadow: '1px 1px 15px 1px #ddd inset'
  },
  thumbnail: {
    width: 90,
    height: 90,
    backgroundColor: '#eee',
    marginBottom: 8,
    borderRadius: 6,
  },
  selecionado: {
    width: 90,
    height: 90,
    backgroundColor: '#fff',
    marginBottom: 8,
    borderColor: '#e91e63',
    borderRadius: 6,
    borderWidth: 5,
  },
  textarea: {
    height: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#e91e63',
    borderRadius: 6,
    padding: 8,
    marginTop: 4,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#e91e63',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  iconDelete: {
    position: 'absolute',
    top: -16,
    right: -20,
  },
  escondido: {
    display: 'none'
  },
  MDD: {
    position: 'absolute',
    top: '110%',
    height: 'auto',
    width: '100%',
    padding: 3,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    boxShadow: '3px 3px 6px 0.5px #a0a0a0',
    zIndex: 1
  },
  textoMDD: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  categoriaMDD: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'start',
    alignItems: 'center',
    paddingInline: 10,
  },
  CMDD: {
    position: 'absolute',
    top: '110%',
    height: 500,
    width: '100%',
    padding: 3,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    boxShadow: '3px 3px 6px 0.5px #a0a0a0',
    zIndex: 1
  },
  textoCMDD: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  categoriaCMDD: {
    display: 'flex',
    marginEnd: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  scrollCategoria: {
    position: 'relative',
  },
  addThumb: {
    width: 90,
    height: 90,
    borderRadius: 6,
    marginBottom: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e91e63'
  },
  addThumbText: {
    fontSize: 45,
    fontFamily: 'arial',
    fontWeight: 'bold',
    color: '#fff'
  },



  telaPopUp: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  fundoPreto: {
    position: 'absolute',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    opacity: 0.5,
    height: '100%',
    width: '100%',
    left: 0,
    top: 0,
    zIndex: 1
  },
  popUp: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 300,
    minHeight: 200,
    height: 'auto',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 25,
    zIndex: 2
  },
  textoPopUp: {
    fontFamily: 'Baloo2_700Bold',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  botaoPopUp: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '50%',
    backgroundColor: '#e91e63',
    borderRadius: 10,
    padding: 10
  },
  textBotaoPopUp: {
    color: '#fff',
    fontFamily: 'arial',
    fontWeight: 'bold',
    fontSize: 20
  },
  inputImage: {
    fontSize: 14,
    height: "100%",
    transform: [{ translateY: 12 }]
  },
  linhaInput: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    height: 50,
    borderBottomColor: '#e91e63',
    borderBottomWidth: 1,
    marginBottom: 20,
  }

});