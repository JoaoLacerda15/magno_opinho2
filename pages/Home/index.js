import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Dimensions,
  FlatList,
  ScrollView
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Carrossel from 'react-native-reanimated-carousel';
import { SafeAreaView } from 'react-native-safe-area-context';
import useHomeData from '../../hooks/home';

function statusColors(status) {
  switch (status) {
    case 'Ótimo': return { backgroundColor: 'cyan', color: 'black' };
    case 'Bom': return { backgroundColor: 'green', color: 'white' };
    case 'Regular': return { backgroundColor: 'yellow', color: 'black' };
    default: return { backgroundColor: 'red', color: 'white' };
  }
}

const { width } = Dimensions.get('window');
const carouselData = [
  { id: '1', image: require('../../assets/carrossel/1.png') },
  { id: '2', image: require('../../assets/carrossel/2.png') },
  { id: '3', image: require('../../assets/carrossel/3.png') },
];

export default function Home({ navigation }) {
  const { items, loading } = useHomeData();


  if (loading) {
    return <Text>Carregando...</Text>;
  }

  // const nicknameAlvo = "TUAfoJSa1FZ5jt5VtZpwQ14SpEM2";
  // // Defina o array de usuários (exemplo, substitua pelo seu real)
  // const usuario = items.map(item => item.owner).filter(u => u); // ou obtenha de outro lugar
  // const usuarioPerfil = usuario.find(u => u.usuarioId === nicknameAlvo);
  // const itensDoUsuario = items
  //   .filter(item => item.usuarioId === usuarioPerfil?.usuarioId)
  //   .slice(0, 8);

  const renderCarouselItem = ({ item }) => (
    <View style={styles.carouselItem}>
      <Image
        source={
          typeof item.image === 'string'
            ? { uri: item.image }
            : item.image
        }
        style={styles.carouselImage}
        resizeMode="cover"
      />
    </View>
  );
  const renderItem = ({ item }) => {
    const usuario = item.owner;
    const cores = statusColors(item.status);
    

    return (
      <View style={styles.item}>
        <TouchableOpacity onPress={() => navigation.navigate('Product', { itemId: item.id })}>
          <View style={styles.itemImageContainer}>
            <Image
              source={{ uri: item.imagens[0] }}
              style={styles.itemImage}
            />
          </View>

          <Text style={styles.nomeItem} numberOfLines={2}>
            {item.nome}
          </Text>

          <Text style={[styles.statusItem, cores]}>
            {item.status}
          </Text>
        </TouchableOpacity>

        {usuario && (
          <TouchableOpacity
            style={styles.userTouchable}
            onPress={() => navigation.navigate('PerfilX', { user: item.owner })} 
          >
            <View style={styles.userInfo}>
              <Image
                source={
                  usuario?.image
                    ? { uri: usuario.image }
                    : require("../../assets/escamboHead.png")
                }
                style={styles.userImage}
                resizeMode="cover"
              />
              <Text style={styles.userNickname}>@{usuario.nickname}</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image
            source={require('../../assets/escambo.png')}
            style={styles.logo}
          />

          {/* Botão de Região */}
          <TouchableOpacity style={styles.regionButton}>
            <Ionicons style={styles.regionIcon} name="location-sharp" />
            <View style={styles.regionInfo}>
              <Text style={styles.regionText}>Região:</Text>
              <Text style={styles.regionName}>Barueri - SP</Text>
            </View>
          </TouchableOpacity>

          {/* Botão de Notificações */}
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => navigation.navigate('UserPerfil')}
          >
            <Ionicons style={styles.notificationIcon} name="notifications-outline" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={24} color="#999" style={styles.searchIcon} />
          <TextInput
            placeholder="Pesquise no escambo"
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        {/* Conteúdo Principal da Página */}
        <View style={styles.content}>
          <View style={{ alignItems: 'center' }}>
            <Carrossel
              loop
              width={width * 0.8}
              height={width * 0.8 * 0.6}
              autoPlay
              autoPlayInterval={4000}
              data={carouselData}
              scrollAnimationDuration={1500}
              renderItem={renderCarouselItem}
              mode="parallax"
              modeConfig={{
                parallaxScrollingScale: 0.85,
                parallaxScrollingOffset: 60,
              }}
              style={styles.carousel}
            />
          </View>

          <View>
            <Text style={styles.title}>
              Seus Interesses:
            </Text>
            <View style={{ flex: 1, paddingTop: 10 }}>
              <FlatList
                data={items}
                horizontal
                keyExtractor={item => item.id}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingLeft: 20,
                }}
              />
            </View>
          </View>

          <View>
            <Text style={styles.title}>
              O que você pode gostar:
            </Text>
            <View style={{ flex: 1, paddingTop: 10 }}>
              <FlatList
                data={items}
                horizontal
                keyExtractor={item => item.id}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingLeft: 20,
                }}
              />
            </View>
          </View>

          {/* {usuarioPerfil && (
            <View>
              <TouchableOpacity style={styles.profileHeader} onPress={() => navigation.navigate('PerfilX')}>
                <Text style={styles.title}>Itens de </Text>
                <Image source={{ uri: usuarioPerfil.image }} style={styles.profileImage} />
                <Text style={styles.profileNickname}>@{usuarioPerfil.nickname}</Text>
              </TouchableOpacity>

              <FlatList
                style={{ paddingHorizontal: 20 }}
                data={itensDoUsuario}
                keyExtractor={item => item.id}
                numColumns={4}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.profileItem}
                    onPress={() => navigation.navigate('Product', { itemId: item.id })}
                  >
                    <Image
                      source={{ uri: item.imagens[0] }}
                      style={styles.profileItemImage}
                    />
                  </TouchableOpacity>
                )}
              />
            </View>
          )} */}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // --- Área segura e container principal ---
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingBottom: 20,
  },

  // --- Cabeçalho ---
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  logo: {
    width: 138,
    height: 52,
    resizeMode: 'contain',
  },
  regionButton: {
    marginLeft: 'auto',
    flexDirection: 'row',
    marginVertical: 10,
  },
  regionInfo: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  regionIcon: {
    fontSize: 40,
    color: '#F30051',
    resizeMode: 'contain',
  },
  regionText: {
    fontSize: 16,
    color: '#333',
  },
  regionName: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  notificationButton: {
    marginLeft: 'auto',
  },
  notificationIcon: {
    fontSize: 35,
    color: '#333',
  },

  // --- Barra de Pesquisa ---
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    marginTop: 5,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },

  // --- Conteúdo Principal ---
  content: {
    paddingTop: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
    marginTop: 10,
  },

  // --- Carrossel ---
  carousel: {
    overflow: 'visible',
    marginBottom: 30,
  },
  carouselItem: {
    width: width * 0.8,
    height: width * 0.9 * (9 / 16),
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'black',
    elevation: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  carouselImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  // --- Itens da Lista ---
  item: {
    width: Dimensions.get('window').width * 0.32,
    height: 235,
    flexDirection: 'column',
    marginRight: 30,
  },
  itemImageContainer: {
    width: '100%',
    height: Dimensions.get('window').width * 0.32,
    marginBottom: 8,
  },
  itemImage: {
    width: '100%',
    height: Dimensions.get('window').width * 0.32,
    borderRadius: 14,
    resizeMode: 'cover',
  },
  nomeItem: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  statusItem: {
    marginTop: 4,
    fontSize: 12,
    color: 'black',
    paddingHorizontal: 6,
    paddingVertical: 0,
    borderRadius: 3,
    textAlign: 'center',
    alignSelf: 'flex-start',
  },

  // --- Informações do Usuário ---
  userTouchable: {
    marginTop: 8,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userImage: {
    width: 25,
    height: 25,
    borderRadius: 12.5,
    marginRight: 6,
  },
  userNickname: {
    fontSize: 12,
  },

  // --- Seção de Itens do Perfil ---
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  profileImage: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginHorizontal: 6,
  },
  profileNickname: {
    color: '#fff',
    backgroundColor: '#F30051',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    fontWeight: 'bold',
    fontSize: 13,
  },
  profileItem: {
    flex: 1 / 4,
    aspectRatio: 1,
    margin: 5,
    borderRadius: 14,
    overflow: 'hidden',
  },
  profileItemImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});