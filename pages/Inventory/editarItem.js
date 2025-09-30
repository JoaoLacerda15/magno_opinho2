import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, TouchableOpacity, StatusBar, TouchableHighlight, FlatList, ScrollView } from 'react-native';
import { IconButton } from 'react-native-paper';
import { useNavigation, useRoute } from "@react-navigation/native";
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { headerStyles } from '../../components/header';
import condicoes from '../../Jsons/condicao.json';
import categorias from '../../Jsons/categorias.json';
import useItemById from '../../hooks/useItemById';
import { handleUpdateItem } from '../../services/updateItemService';
import { handleDeleteItem } from '../../services/deleteItemService';
import { Alert } from 'react-native';

export default function EditarItem() {
  const route = useRoute();
  const { id } = route.params;
  const navigation = useNavigation();

  const item = useItemById(id);

  // Estados controlados
  const [nomeItem, setNomeItem] = useState('');
  const [valorItem, setValorItem] = useState('');
  const [descricaoItem, setDescricaoItem] = useState('');
  const [QTItem, setQTItem] = useState('');
  const [condicionador, setCondicionador] = useState('');
  const [corCondicao, setCorCondicao] = useState(condicoes[0].cor);
  const [corTexto, setCorTexto] = useState(condicoes[0].cor2);
  const [categoria, setCategoria] = useState([]);
  const [cadeiaFalse, setCadeiaFalse] = useState(Array(categorias.length).fill(false));
  const [imagens, setImagens] = useState([]);
  const [selecao, setSelecao] = useState(0);
  const [selecionado, setSelecionado] = useState('');
  const [DDC, setMDDC] = useState(false);
  const [CDDC, setCMDDC] = useState(false);
  const [popUpLimite, setPopUpLimite] = useState(false);
  const [popUpImagem, setPopUpImagem] = useState(false);
  const [urlImagem, setUrlImagem] = useState('');

  // Popula os estados quando o item chega
  useEffect(() => {
    if (!item) return;

    setNomeItem(item.nome || '');
    setValorItem(String(item.valor || ''));
    setDescricaoItem(item.descricao || '');
    setQTItem(String(item.quantidade || ''));
    setCondicionador(item.condicao || condicoes[0].condicao);

    // Condição visual
    const cond = condicoes.find(c => c.condicao === (item.condicao || condicoes[0].condicao));
    setCorCondicao(cond?.cor || condicoes[0].cor);
    setCorTexto(cond?.cor2 || condicoes[0].cor2);

    // Categorias
    const catArr = Array.isArray(item.categorias) ? item.categorias : [];
    setCategoria(catArr);
    // Marca as categorias selecionadas
    const cadeiaArr = Array(categorias.length).fill(false);
    catArr.forEach(catName => {
      const idx = categorias.findIndex(c => c.nome === catName);
      if (idx !== -1) cadeiaArr[idx] = true;
    });
    setCadeiaFalse(cadeiaArr);

    // Imagens
    if (Array.isArray(item.imagens)) {
      setImagens(
        item.imagens.map((img, index) =>
          typeof img === 'string' ? { id: index, url: img } : { id: index, ...img }
        )
      );
      setSelecionado(item.imagens[0]?.url || item.imagens[0] || '');
      setSelecao(0);
    } else {
      setImagens([]);
      setSelecionado('');
      setSelecao(0);
    }
  }, [item]);

  // Funções auxiliares
  function ehImagem(url) {
    return /\.(jpeg|jpg|gif|png|webp|bmp|svg)$/i.test(url);
  }

  function imagemSelecionada(posicao) {
    const img = imagens.find(item => item.id === posicao);
    if (img) {
      setSelecao(img.id);
      setSelecionado(img.url);
    }
  }

  function mudarBotao(condicaoNome) {
    const cond = condicoes.find(c => c.condicao === condicaoNome);
    if (cond) {
      setCondicionador(cond.condicao);
      setCorCondicao(cond.cor);
      setCorTexto(cond.cor2);
      setMDDC(false);
    }
  }

  function addCategoria(categoriaId) {
    let maximo = cadeiaFalse.filter(Boolean).length;
    const idx = categoriaId;
    const ACategoria = categorias[idx];
    if (!ACategoria) return;

    if (maximo < 3 || cadeiaFalse[idx]) {
      let novaCadeia = [...cadeiaFalse];
      novaCadeia[idx] = !novaCadeia[idx];
      setCadeiaFalse(novaCadeia);

      let novasCategorias = [...categoria];
      if (novaCadeia[idx]) {
        if (!novasCategorias.includes(ACategoria.nome)) novasCategorias.push(ACategoria.nome);
      } else {
        novasCategorias = novasCategorias.filter(c => c !== ACategoria.nome);
      }
      setCategoria(novasCategorias);
    } else {
      setPopUpLimite(true);
    }
  }

  function opcoesDropdown() {
    return condicoes.map((condicao) => (
      <TouchableHighlight key={condicao.condicao} style={{ width: '100%', height: 'auto' }} onPress={() => mudarBotao(condicao.condicao)}>
        <View style={styles.categoriaMDD}>
          <IconButton icon={() => <MaterialDesignIcons name="circle" color={condicao.cor} size={15} />} />
          <Text style={styles.textoMDD}>{condicao.condicao}</Text>
        </View>
      </TouchableHighlight>
    ));
  }

  function opcoesCategorias() {
    return categorias.map((categoriaa, idx) => (
      <View key={categoriaa.id}>
        <TouchableHighlight style={{ width: '100%', height: 'auto'}} onPress={() => addCategoria(idx)}>
          <View style={styles.categoriaCMDD}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <IconButton icon={() => <MaterialDesignIcons name={categoriaa.icone} color="#000" size={15} />} />
              <Text style={styles.textoCMDD}>{categoriaa.nome}</Text>            
            </View>
            <Text style={{ fontSize: 22}}>{cadeiaFalse[idx] ? "-" : "+"}</Text>
          </View>
        </TouchableHighlight>
        <View style={{ width: '100%', height: 1, backgroundColor: '#bbb'}}/>
      </View>
    ));
  }

  function addImagem(url) {
    if (ehImagem(url)) {
      const novaImagem = { id: imagens.length, url };
      setImagens([...imagens, novaImagem]);
      setPopUpImagem(false);
      setUrlImagem('');
    }
  }

  function delImagem(id) {
    const novasImagens = imagens.filter((item) => item.id !== id)
      .map((item, idx) => ({ ...item, id: idx }));
    setImagens(novasImagens);
    if (selecao === id) {
      setSelecao(0);
      setSelecionado(novasImagens[0]?.url || '');
    }
  }

  if (!item) {
    return (
      <SafeAreaProvider style={styles.container}>
        <SafeAreaView>
          <Text style={{ textAlign: 'center', marginTop: 40 }}>Carregando...</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider style={styles.container}>
      {/* PopUp Limite Categorias */}
      <View style={popUpLimite ? styles.telaPopUp : styles.escondido}>
        <View style={styles.fundoPreto}/>
        <View style={styles.popUp}>
          <Text style={styles.textoPopUp}>O limite de categorias é de 3</Text>
          <TouchableHighlight style={styles.botaoPopUp} onPress={() => setPopUpLimite(false)}>
            <Text style={styles.textBotaoPopUp}>Fechar</Text>
          </TouchableHighlight>
        </View>
      </View>

      {/* PopUp Adicionar Imagem */}
      <View style={popUpImagem ? styles.telaPopUp : styles.escondido}>
        <View style={styles.fundoPreto}/>
        <View style={styles.popUp}>
          <Text style={styles.textoPopUp}>Digite o Url da Imagem:</Text>
          <View style={styles.linhaInput}>
            <TextInput style={styles.inputImage} value={urlImagem} onChangeText={setUrlImagem} placeholder='https://endereco-da-imagem'/>
          </View>
          <TouchableHighlight style={styles.botaoPopUp} onPress={() => urlImagem && addImagem(urlImagem)}>
            <Text style={styles.textBotaoPopUp}>Enviar</Text>
          </TouchableHighlight>
        </View>
      </View>

      <SafeAreaView>
        <StatusBar backgroundColor={"#e91e63"} barStyle="light-content" />

        <View style={headerStyles.header}>
          <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.navigate('Main', { screen: 'Inventario' })}>
            <MaterialIcons name="play-arrow" size={30} color="#000" style={{ transform: [{ scaleX: -1 }] }} />
          </TouchableOpacity>
          <Text style={headerStyles.headerTitle}>Editar Item</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={{ padding: 20 }}>
          {/* Nome do Item */}
          <Text style={styles.label}>Nome do item</Text>
          <TextInput style={styles.input} value={nomeItem} onChangeText={setNomeItem} placeholder="Nome do produto" />

          {/* Valor e Estado do item */}
          <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Valor Estimado</Text>
              <View style={styles.currencyInput}>
                <Text style={styles.currencySymbol}>R$</Text>
                <TextInput style={styles.valorInput} value={valorItem} onChangeText={setValorItem} keyboardType="numeric" placeholder="00,00" />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Condição</Text>
              <View>
                {/* Menu DropDown */}
                <TouchableHighlight style={[{backgroundColor: corCondicao}, styles.dropdown]} onPress={() => setMDDC(!DDC)}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 20 }}>
                    <Text style={[{ color: corTexto }, styles.dropdownText]}>{condicionador}</Text>
                    <IconButton icon={() => <MaterialDesignIcons style={DDC ? "" : { transform: [{ rotateZ: "90deg" }] }} name="play" color="#000" size={20} />} />
                  </View>
                </TouchableHighlight>
                <View style={DDC ? styles.MDD : styles.escondido}>
                  {opcoesDropdown()}
                </View>
              </View>
            </View>
          </View>

          <Text style={styles.label}>Quantidade do Item</Text>
          <TextInput style={styles.input} value={QTItem} onChangeText={setQTItem}/>

          {/* Categoria do item */}
          <View style={styles.scrollCategoria}>
            <Text style={styles.label}>Categoria</Text>
            <TouchableHighlight style={[{ backgroundColor: '#eee', color: '#e91e63' }, styles.dropdown]} onPress={() => setCMDDC(!CDDC)}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 20 }}>
                <Text style={styles.dropdownText}>{categoria.length === 0 ? "Categorias" : categoria.join(", ")}</Text>
                <IconButton icon={() => <MaterialDesignIcons style={CDDC ? "" : { transform: [{ rotateZ: "90deg" }] }} name="play" color="#000" size={20} />} />
              </View>
            </TouchableHighlight>
            <ScrollView style={CDDC ? styles.CMDD : styles.escondido}>
              {opcoesCategorias()}
            </ScrollView>
          </View>
          
          {/* Lista de Imagens */}
          <View style={styles.imageSection}>
            <View style={styles.imageUpload}>
              {/* imagem principal */}
              <Text style={styles.imageText}>Imagem</Text>
              <Image source={selecionado ? {uri: selecionado} : require('../../assets/bike1/bike.jpg')} style={styles.imagemPrincipal} />
            </View>

            <FlatList style={styles.thumbnailArea}
              contentContainerStyle={{
                alignItems: 'center',
                justifyContent: 'center',
              }}
              data={imagens}
              numColumns={1}
              keyExtractor={(img) => img.id.toString()}
              renderItem={({ item }) => (
                <TouchableHighlight onPress={() => imagemSelecionada(item.id)} key={item.id} underlayColor="#e91e63" style={{ borderRadius: 6, marginTop: 10 }}>
                  <View style={{ position: 'relative' }}>
                    <Image
                      source={ item.url ? {uri: item.url} : require('../../assets/bike1/bike.jpg') }
                      style={selecao === item.id ? styles.selecionado : styles.thumbnail}
                    />
                    <TouchableOpacity style={styles.iconDelete} onPress={() => delImagem(item.id)}>
                      <IconButton icon={() => <MaterialDesignIcons name="delete" color="#e91e63" size={30} />} />
                    </TouchableOpacity>
                  </View>
                </TouchableHighlight>
              )}
              ListFooterComponent={() => (
                <TouchableHighlight style={[{ marginTop: 10 }, styles.addThumb]} onPress={() => setPopUpImagem(true)}>
                  <Text style={styles.addThumbText}>+</Text>
                </TouchableHighlight>
              )}
              ListEmptyComponent={<View/>}
            />
          </View>

          {/* Descrição do produto*/}
          <Text style={styles.label}>Descrição do Produto</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={descricaoItem}
            onChangeText={setDescricaoItem}
            placeholder="descrição do produto"
            multiline
          />

          {/* Botão para concluir e adicionar o item */}
          <View style={styles.botoesFinais}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#48ff00' }]}
              onPress={() => handleUpdateItem({
                id,
                nome: nomeItem,
                condicao: condicionador,
                categorias: categoria,
                quantidade: QTItem,
                descricao: descricaoItem,
                valor: valorItem,
                imagens,
                navigation
              })}
            >
            <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Main', { screen: 'Inventario' })}>
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: '#b00020' }]}
                onPress={() => {
                  Alert.alert(
                    'Confirmar exclusão',
                    'Tem certeza que deseja excluir este item?',
                    [
                      { text: 'Cancelar', style: 'cancel' },
                      { text: 'Excluir', style: 'destructive', onPress: () => handleDeleteItem(id, navigation) }
                    ]
                  );
                }}
              >
            <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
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
  botoesFinais: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  button: {
    width: '25%',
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
    fontFamily: 'arial',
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
    transform: [{translateY: 12}]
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