import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';

//adcionei ai
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { headerStyles } from '../../components/header';
import { useNavigation } from "@react-navigation/native";

import condicoes from "../../Jsons/condicao.json";

export default function DetalhesDoItem() {
  const route = useRoute();
  const { item } = route.params; // Recebe o item diretamente

  const [selecao, setSelecao] = useState(0);
  const navigation = useNavigation();

  // Ajuste para condicao/status
  // Se o campo for 'condicao', use item.condicao, se for 'status', use item.status
  const condicao = condicoes.find(c => c.condicao == (item.status || item.condicao));

  function selecionado(id) {
    setSelecao(id);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={{ height: 10 }} />

      <View style={headerStyles.header}>
        <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.navigate('Main', { screen: 'Inventario' })}>
          <MaterialIcons name="play-arrow" size={30} color="#000" style={{ transform: [{ scaleX: -1 }] }} />
        </TouchableOpacity>

        <Text style={headerStyles.headerTitle}>Visualizar Item</Text>

        {/* Espaço vazio para balancear layout e centralizar o título */}
        <View style={{ width: 40 }} />
      </View>


      {/* Imagem Principal */}
      <View style={styles.layoutImage}>
        <Image
          source={
            item.imagens?.[selecao]?.url
              ? { uri: item.imagens[selecao].url }
              : item.imagens?.[selecao]
                ? item.imagens[selecao]
                : require('../../assets/bike1/bike.jpg')
          }
          style={styles.mainImage}
        />
      </View>



      {/* Miniaturas */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbnailScroll}>
        {item.imagens?.map((img, index) => (
          <TouchableOpacity key={index} onPress={() => selecionado(index)}>
            <Image
              source={
                img?.url
                  ? { uri: img.url }
                  : img
                    ? img
                    : require('../../assets/bike1/bike.jpg')
              }
              style={selecao == index ? styles.thumbnailS : styles.thumbnail}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Título e Condição */}
      <Text style={styles.title}>{item.nome}</Text>

      <View style={styles.labelTitulo}>
        <View style={styles.conditionRow}>
          <View style={[{ backgroundColor: condicao.cor }, styles.conditionBox]}>
            <Text style={styles.conditionText}>{condicao.condicao}</Text>
          </View>

          <View>
            <Text style={styles.valorEstText}>Valor Estimado:</Text>
            <Text style={styles.valorText}>R${item.valor}</Text>
          </View>
        </View>
        <Text style={styles.stat}>{item.views} Views</Text>
      </View>

      {/* Botão Editar */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('EditarItem', { id: item.id })}>
        <Text style={styles.buttonText}>Editar</Text>
      </TouchableOpacity>

      {/* Sobre o Produto */}
      <Text style={styles.sectionTitle}>Sobre o produto</Text>

      <Text style={styles.subTitle}>Descrição ▶</Text>
      <Text style={styles.description}>
        {item.descricao}
      </Text>

      {/* Detalhes Técnicos */}
      <View style={styles.detailsRow}>
        <Text style={styles.detailLabel}>Condição</Text>
        <View style={[{ backgroundColor: condicao.cor }, styles.detailCondition]}>
          <Text style={styles.detailConditionText}>{condicao.condicao}</Text>
        </View>
      </View>
      <Text style={styles.description}>
        {condicao.descricao}
      </Text>

      <Text style={styles.detailLabel}>categorias</Text>
      <Text style={styles.description}>{item.categorias.join(', ')}</Text>

      <Text style={styles.detailLabel}>Quantidade</Text>
      <Text style={styles.description}>{item.quantidade}</Text>

      <Text style={styles.detailLabel}>Listado</Text>
      <Text style={styles.description}>{item.listado}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  layoutImage: {
    height: 250,
    justifyContent: 'center',
    objectFit: 'scale-down',
    alignItems: 'center',
  },
  mainImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  thumbnailScroll: {
    marginTop: 12,
    flexDirection: 'row',
  },
  thumbnail: {
    width: 50,
    height: 50,
    backgroundColor: '#ccc',
    marginRight: 8,
    borderRadius: 6,
  },
  thumbnailS: {
    width: 50,
    height: 50,
    backgroundColor: '#ccc',
    borderWidth: 3,
    borderColor: '#e91e63',
    marginRight: 8,
    borderRadius: 6,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginVertical: 12,
  },
  labelTitulo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  conditionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  conditionBox: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  conditionText: {
    color: '#000',
    fontWeight: 'bold',
  },
  valorText: {
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  valorEstText: {
    marginLeft: 10,
    color: '#555',
  },
  button: {
    marginTop: 12,
    backgroundColor: '#e91e63',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 20,
  },
  subTitle: {
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
  },
  description: {
    color: '#555',
    lineHeight: 20,
    marginBottom: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 10,
  },
  detailLabel: {
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  detailCondition: {
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  detailConditionText: {
    color: '#000',
    fontWeight: 'bold',
  },
  stat: {
    textAlign: 'right',
    color: '#000',
    fontSize: 13,
  },
});
