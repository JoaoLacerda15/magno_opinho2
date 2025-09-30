import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableHighlight, Alert, FlatList, Image, TouchableOpacity } from 'react-native';
import { Searchbar, FAB, IconButton } from 'react-native-paper';
import { useNavigation } from "@react-navigation/native";
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
//adcionei ai
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { headerStyles } from '../../components/header';
import condicoes from '../../Jsons/condicao.json';
import { conditionStyles } from '../../constants/condicao';
import useUserItems from '../../hooks/useUserItems';
import { useAuth } from '../../context/authContext';



var gridList = false;

function limitarTextoList(texto) {
  if (texto.length > 60) {
    texto = texto.substring(0, 50)
    texto = texto + "..."
  }
  return texto
}


// "id": "8",
// "nome": "Cadeira Peônia Madeira Maciça Imbuia - Cód: CAD6",
// "valor": 599,
// "status": "Ótimo",
// "categoria": "Móveis",
// "imagens": [
//   require("../../assets/cadeira2/cadeiraV2.webp")
// ],
// "descricao": "Lorem ipsum dolor sit amet...",
// "usuario_id": 106

export default function Inventario() {

  var [grid, setGrid] = useState(<MaterialDesignIcons name='view-grid' color='#111' size={20} />)
  const [corStatus, setCorStatus] = useState('#fff')

  function mudarLayout() {
    gridList = !gridList

    if (gridList) {
      setGrid(
        <MaterialDesignIcons name='format-list-checkbox' color='#111' size={20} />
      )
    } else {
      setGrid(
        <MaterialDesignIcons name='view-grid' color='#111' size={20} />
      )
    }
  }

  const navigation = useNavigation();
  const { user } = useAuth();
  const userItems = useUserItems(user?.uid);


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


  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView>
        {/* Título da página */}

        <View style={headerStyles.header}>
          <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.navigate('UserPerfil')}>
            <MaterialIcons name="play-arrow" size={30} color="#000" style={{ transform: [{ scaleX: -1 }] }} />
          </TouchableOpacity>

          <Text style={headerStyles.headerTitle}>Inventário</Text>

          {/* Espaço vazio para balancear layout e centralizar o título */}
          <View style={{ width: 40 }} />
        </View>

        {/* Barra de pesquisa */}
        <Searchbar placeholder="" style={styles.barraPesquisa} inputStyle={{ minHeight: 0 }} />

        {/* Estástiticas e dados */}
        <View style={styles.status}>
          <View style={styles.statusCatg}>
            <Text style={styles.statusTexto}> Itens </Text>
            <Text style={styles.statusValor}>{userItems.length}</Text>
          </View>

          <View style={styles.statusCatg}>
            <Text style={styles.statusTexto}> Escambos </Text>
            <Text style={styles.statusValor}>3</Text>
          </View>

          {/*<View style={styles.statusCatg}>
            <Text style={styles.statusTexto}> Recusadas </Text>
            <Text style={styles.statusValor}>39</Text>
          </View>*/}
        </View>

        <View style={styles.barraSeparatoria}></View>

        {/* Último Update + alterar layout */}
        <View style={styles.update}>
          <Text style={styles.updateTexto}>🕒 Último Update </Text>
          <IconButton
            style={{ margin: 0, padding: 0, height: 20 }}
            icon={() => grid}
            onPress={() => {
              mudarLayout()
              console.log("Deu bom")
            }}
          />
        </View>

        {/* Lista de items */}

        {/* ADD Novo Item */}

      </SafeAreaView>

      <FlatList
        key={gridList ? 'grid' : 'list'}
        style={gridList ? styles.listaQd : styles.listaList}
        data={userItems}
        numColumns={gridList ? 2 : 1}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={gridList ? { width: '50%' } : { width: '100%' }}>
            <TouchableOpacity onPress={() => navigation.navigate("VerItem", { item })}>
              <View style={gridList ? styles.item : styles.itemList}>
                <Image source={item.imagens?.[0]?.url ? { uri: item.imagens[0].url } : require('../../assets/bike1/bike.jpg')} style={gridList ? styles.itemImage : styles.itemImageList} resizeMode="contain"/>
                <View style={gridList ? styles.itemDetalhes : styles.itemDetalhesList}>
                  <Text style={gridList ? styles.itemTitulo : styles.itemTituloList}>{limitarTextoList(item.nome)}</Text>
                  {/*<Text style={gridList ? styles.itemFav : styles.itemFavList}></Text>*/}
                  <Text
                    style={[
                      gridList ? styles.itemStatus : styles.itemStatusList,
                      { backgroundColor: verCondicao(item.condicao), color: verCorSeg(item.condicao) }
                    ]}
                  >
                    <MaterialIcons
                      name={verSymbol(item.condicao)}
                      size={12}
                      color={verCorSeg(item.condicao)}
                    />
                    {item.condicao}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}
      />
      <FAB
        style={styles.addItem}
        icon="plus"
        color="white"
        onPress={() => navigation.navigate('AddItem')}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 10,
    marginTop: 15,
  },
  barraPesquisa: {
    borderRadius: 10,
    height: 40,
    marginBlock: 20,
    marginInline: 20,
  },
  status: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  statusCatg: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '30%'
  },
  statusTexto: {
    fontSize: 17,
    color: '#888',
  },
  statusValor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  barraSeparatoria: {
    height: 3,
    width: '100%',
    marginBottom: 0,
    backgroundColor: '#c0c0c0',
  },
  update: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginInline: 10,
  },
  updateTexto: {
    height: 20,
    color: '#101010',
    marginBottom: 5,
    padding: 0
  },

  listaQd: {
    marginBottom: 20,
  },
  item: {
    height: 'auto',
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center', 
    borderRadius: 5,
    padding: 5,
    marginBottom: 30, 
  },
  itemImage: {
    width: 200,
    height: 200,
    borderRadius: 8,
  },
  itemDetalhes: {
    flexDirection: 'row',
    justifyContent: 'center'
  },
  itemTitulo: {
    maxWidth: '10ch',
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 4,
    marginRight: 10,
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

  listaList: {
    marginBottom: 20
  },
  itemList: {
    height: 140,
    flexDirection: 'row',
    borderRadius: 5,
    padding: 5,
    marginBottom: 1,
    borderBottomWidth: 1,
    borderColor: '#c0c0c0',
    alignItems: 'center',
  },
  itemImageList: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 10,
  },
  itemDetalhesList: {
    flex: 1,
  },
  itemTituloList: {
    maxWidth: '10ch',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 4,
  },
  itemFavList: {
    color: '#666',
    fontSize: 14,
  },
  itemStatusList: {
    color: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    Horizontal: 6,
    padding: 2,
    paddingInline: 5,
    borderRadius: 4,
    fontSize: 15,
    alignSelf: 'flex-start',
    marginTop: 4,
  },

  addItem: {
    position: 'absolute',
    right: 16,
    bottom: 100,
    borderRadius: 50,
    backgroundColor: '#E91E63',
  },
});