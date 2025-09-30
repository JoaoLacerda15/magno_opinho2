import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableHighlight, Alert, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Button, Searchbar } from 'react-native-paper';
import { useNavigation } from "@react-navigation/native";
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import condicao from "../../Jsons/condicao.json";


//adcionei ai
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { headerStyles } from '../../components/header';

import colors from "../../constants/colors";

const { width } = Dimensions.get('window');

const baseWidth = 375;
const scale = width / baseWidth;


const na_sua_vibe = [
    {
        id: 1,
        userImg: 'https://randomuser.me/api/portraits/men/23.jpg',
        nickname: 'joaogamer',
        nomeItem: 'Caloi Bicicleta Vulcan, Aro 29, Câmbio Shimano 21 Velocidades',
        image: require('../../assets/bike1/bike.jpg'),
        descricao: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque pharetra odio eu mauris convallis egestas. Suspendisse ultricies tellus interdum, pulvinar mi vel, laoreet odio. Duis in est a odio bibendum luctus. Duis vitae nisl ac ipsum rhoncus venenatis in eu libero. Nullam malesuada a urna ut porttitor. In hac habitasse platea dictumst. Donec tincidunt imperdiet eleifend. Suspendisse rutrum ornare ex, sit amet placerat ligula blandit eget. Praesent turpis eros, egestas et pharetra hendrerit, faucibus viverra justo. Donec in enim nec dolor vulputate ullamcorper ut eu ante. Mauris non sem eu quam posuere cursus vitae vel arcu. Nam hendrerit convallis orci, et malesuada ligula sagittis quis. Aenean ut lobortis nunc. Sed ultricies eu arcu vel egestas.',
        estado: 'Ótimo',
    },
    {
        id: 2,
        userImg: 'https://randomuser.me/api/portraits/men/41.jpg',
        nickname: 'carlao',
        nomeItem: 'Cadeira de Jantar Madeira Maciça Larissa Para Sala de Jantar',
        image: require('../../assets/cadeira1/cadeira.webp'),
        descricao: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque pharetra odio eu mauris convallis egestas. Suspendisse ultricies tellus interdum, pulvinar mi vel, laoreet odio. Duis in est a odio bibendum luctus. Duis vitae nisl ac ipsum rhoncus venenatis in eu libero. Nullam malesuada a urna ut porttitor. In hac habitasse platea dictumst. Donec tincidunt imperdiet eleifend. Suspendisse rutrum ornare ex, sit amet placerat ligula blandit eget. Praesent turpis eros, egestas et pharetra hendrerit, faucibus viverra justo. Donec in enim nec dolor vulputate ullamcorper ut eu ante. Mauris non sem eu quam posuere cursus vitae vel arcu. Nam hendrerit convallis orci, et malesuada ligula sagittis quis. Aenean ut lobortis nunc. Sed ultricies eu arcu vel egestas.',
        estado: 'Regular',
    },
    {
        id: 3,
        userImg: 'https://randomuser.me/api/portraits/women/68.jpg',
        nickname: 'maria_oli',
        nomeItem: 'Apple iPhone 16 Pro Max (512 GB) – Titânio natural',
        image: require('../../assets/phone1/phone.png'),
        descricao: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque pharetra odio eu mauris convallis egestas. Suspendisse ultricies tellus interdum, pulvinar mi vel, laoreet odio. Duis in est a odio bibendum luctus. Duis vitae nisl ac ipsum rhoncus venenatis in eu libero. Nullam malesuada a urna ut porttitor. In hac habitasse platea dictumst. Donec tincidunt imperdiet eleifend. Suspendisse rutrum ornare ex, sit amet placerat ligula blandit eget. Praesent turpis eros, egestas et pharetra hendrerit, faucibus viverra justo. Donec in enim nec dolor vulputate ullamcorper ut eu ante. Mauris non sem eu quam posuere cursus vitae vel arcu. Nam hendrerit convallis orci, et malesuada ligula sagittis quis. Aenean ut lobortis nunc. Sed ultricies eu arcu vel egestas.',
        estado: 'Irregular',
    },
];

const secoes = [
    {
        id: 1,
        categoriaImg: require('../../assets/categorias/esportesbanner.png'),
        categoria: 'Esportes',
    },
    {
        id: 2,
        categoriaImg: require('../../assets/categorias/tecnologiabanner.png'),
        categoria: 'Tecnologia',
    },
    {
        id: 3,
        categoriaImg: require('../../assets/categorias/roupabanner.png'),
        categoria: 'Roupas',
    },
    {
        id: 4,
        categoriaImg: require('../../assets/categorias/musicabanner.png'),
        categoria: 'Musica',
    },
];

function TextoExpansivel({ texto, limite }) {
    const [expandido, setExpandido] = useState(false);
    if (!texto) return null;
    const mostrarVerMais = texto.length > limite;
    return (
        <Text style={styles.itemDescricao}>
            {expandido ? texto : texto.substring(0, limite) + (mostrarVerMais ? '...' : '')}
            {mostrarVerMais && (
                <Text
                    style={{ color: colors.red }}
                    onPress={() => setExpandido(!expandido)}
                >
                    {expandido ? ' Ver menos' : ' Ver mais'}
                </Text>
            )}
        </Text>
    );
}

function TextoLimitado({ texto, limite }) {
    if (!texto) return null;
    const mostrarLimite = texto.length > limite;
    return (
        <Text style={styles.itemName}>
            {mostrarLimite ? texto.substring(0, limite) + '...' : texto}
        </Text>
    );
}

export default function Navegação() {

    const [selectedTab, setSelectedTab] = useState('na_sua_vibe');

    const navigation = useNavigation();

    const [favorito, setFavorito] = useState(false);

    return (
        <SafeAreaProvider style={styles.container}>
            <SafeAreaView>

                <View style={headerStyles.header}>
                    <TouchableOpacity style={headerStyles.backButton} onPress={() => navigation.goBack()}>
                        <MaterialIcons name="play-arrow" size={30} color="#000" style={{ transform: [{ scaleX: -1 }] }} />
                    </TouchableOpacity>

                    <Text style={headerStyles.headerTitle}>Navegação</Text>

                    {/* Espaço vazio para balancear layout e centralizar o título */}
                    <View style={{ width: 40 }} />
                </View>

                {/* Barra de pesquisa */}
                <Searchbar placeholder="Pesquisar" style={styles.barraPesquisa} inputStyle={{ minHeight: 0 }} />

            </SafeAreaView>

            <View style={styles.containerOptions}>
                <TouchableOpacity
                    style={[
                        styles.optionButton,
                        selectedTab === 'na_sua_vibe' && styles.optionButtonSelected
                    ]}
                    onPress={() => setSelectedTab('na_sua_vibe')}
                >
                    <Text
                        style={[
                            styles.textOptions,
                            selectedTab === 'na_sua_vibe' && styles.textOptionsSelected
                        ]}
                    >
                        Na sua vibe
                    </Text>
                </TouchableOpacity>

                <View style={styles.verticalDivider} />

                <TouchableOpacity
                    style={[
                        styles.optionButton,
                        selectedTab === 'secoes' && styles.optionButtonSelected
                    ]}
                    onPress={() => setSelectedTab('secoes')}
                >

                    <Text
                        style={[
                            styles.textOptions,
                            selectedTab === 'secoes' && styles.textOptionsSelected
                        ]}
                    >
                        Seções
                    </Text>
                </TouchableOpacity>
            </View>

            {/*Mudança de estilo*/}

            <View style={styles.content}>
                {selectedTab === 'na_sua_vibe' && (
                    <FlatList
                        data={na_sua_vibe}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (

                            <View style={styles.cardItem}>
                                <View style={styles.userInfo}>
                                    <TouchableOpacity onPress={() => navigation.navigate('PerfilX')}>
                                        <Image source={{ uri: item.userImg }} style={styles.userImage} />
                                    </TouchableOpacity>
                                    <Text style={styles.nickname}>@{item.nickname}</Text>
                                </View>
                                <Image source={item.image} style={styles.itemImage} />
                                <View style={styles.opcoesEscambo}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <TouchableOpacity onPress={() => setFavorito(!favorito)}>
                                            {/*<MaterialIcons
                                                name={favorito ? "bookmark" : "bookmark-border"}
                                                size={28}
                                                color={favorito ? colors.green : "#000"}
                                            />*/}
                                        </TouchableOpacity>
                                        <MaterialIcons name="share" size={28} color="#000" style={{ marginLeft: 10 }} />
                                    </View>
                                    <Button style={styles.buttonForm} onPress={() => Alert.alert('')}>
                                        <Text style={styles.buttonFormText}>Escambar</Text>
                                    </Button>
                                </View>
                                <View style={styles.itemDetails}>
                                    <TextoLimitado texto={item.nomeItem} limite={30} />
                                    <TextoExpansivel texto={item.descricao} limite={120} />
                                    <View style={[
                                        styles.badge,
                                        item.estado === 'Ótimo' && styles.badgeOtimo,
                                        item.estado === 'Regular' && styles.badgeRegular,
                                        item.estado === 'Irregular' && styles.badgeIrregular,
                                    ]}>
                                        <Text style={styles.badgeText}>{item.estado}</Text>
                                    </View>
                                </View>
                            </View>
                        )}
                        showsVerticalScrollIndicator={false}
                    />
                )}
                <View style={styles.content}>
                    {selectedTab === 'secoes' && (
                        <FlatList
                            data={secoes}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity style={styles.categorias} onPress={() => navigation.navigate('Sessao')}>
                                    <Image source={item.categoriaImg} style={styles.categoriasImg} />
                                </TouchableOpacity>
                            )}
                            showsVerticalScrollIndicator={false}
                        />
                    )}
                </View>

            </View>
        </SafeAreaProvider >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingBottom: 20,
    },
    barraPesquisa: {
        borderRadius: 10,
        height: 40,
        marginTop: 10,
        marginInline: 20,
    },
    containerOptions: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10,
        marginTop: 10,
    },
    optionButton: {
        borderRadius: 10,
        paddingVertical: 5,
        paddingHorizontal: 10,
        backgroundColor: colors.secondGray,
    },
    optionButtonSelected: {
        backgroundColor: colors.red,
    },
    textOptions: {
        fontSize: 16 * scale,
        color: colors.fourthGray,
        fontWeight: 'bold',
    },
    textOptionsSelected: {
        color: colors.white,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    },
    userImage: {
        width: 30,
        height: 30,
        borderRadius: 25,
        marginRight: 10,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        marginHorizontal: 10,
    },
    nickname: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.black,
    },
    cardItem: {
        marginTop: 10,
        borderBottomColor: colors.secondGray,
        borderBottomWidth: 1,
    },
    itemImage: {
        width: '100%',
        height: 300,
        marginBottom: 10,
        resizeMode: 'contain',
        backgroundColor: colors.thirdGray,
    },
    itemDetails: {
        marginBottom: 10,
        marginHorizontal: 14,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.fourthGray,
        marginBottom: 5,
    },
    itemDescricao: {
        fontSize: 16,
        color: colors.fourthGray,
        marginBottom: 10,
    },
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        borderRadius: 10,
    },
    badgeOtimo: {
        backgroundColor: '#00c853',
    },
    badgeRegular: {
        backgroundColor: '#ffaa00',
    },
    badgeIrregular: {
        backgroundColor: '#ff0000',
    },
    badgeText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 14,
    },
    buttonForm: {
        backgroundColor: colors.red,
        width: 130,
        height: 40,
        borderRadius: 15,
    },
    buttonFormText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: 'bold'
    },
    opcoesEscambo: {
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 10,
        marginBottom: 15,
    },
    categoriasImg: {
        alignSelf: 'center',
        marginBottom: 20,
    },
});