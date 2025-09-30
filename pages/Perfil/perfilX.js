import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    FlatList,
    Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from "@react-navigation/native";
import colors from '../../constants/colors';
import { headerStyles } from '../../components/header';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { SafeAreaView } from 'react-native-safe-area-context';

import StarRating from 'react-native-star-rating-widget';
import { useAuth } from '../../context/authContext';


import useUserItems from '../../hooks/useUserItems';
import { useComentariosDoUsuario } from '../../hooks/useComentariosDoUsuario';

const { width } = Dimensions.get('window');
const BUTTON_COUNT = 4;
const BUTTON_MARGIN = 8;
const buttonSize = (width - 25 - BUTTON_MARGIN * (BUTTON_COUNT - 1)) / BUTTON_COUNT;

const avatarSize = buttonSize * 1.75;

const baseWidth = 375;
const scale = width / baseWidth;


export default function UserPerfil() {
    const [selectedTab, setSelectedTab] = useState('itens');
    const [exitModalVisible, setExitModalVisible] = useState(false);
    const { user } = useAuth();


    const navigation = useNavigation();


    const route = useRoute();
    const { user: selectedUser } = route.params || {};


    //carregar itens
    const userItems = useUserItems(selectedUser?.uid);
    const totalItens = userItems.length;



    //carregar reviews


    const uidAvaliado = selectedUser?.uid;
    //console.log('UID do perfil:', uidAvaliado);
    const comentarios = useComentariosDoUsuario(uidAvaliado);

    //carregar média de avaliação

    const [mediaAvaliacoes, setMediaAvaliacoes] = useState(0);

    useEffect(() => {
        if (comentarios.length > 0) {
            const soma = comentarios.reduce((total, item) => total + item.avaliacao, 0);
            const media = soma / comentarios.length;
            setMediaAvaliacoes(media);
        } else {
            setMediaAvaliacoes(0);
        }
    }, [comentarios]);



    const [showCommentButton, setShowCommentButton] = useState(false);

    function showButton() {
        setShowCommentButton(prev => !prev);
    }


    return (
        <SafeAreaView style={styles.container}>

            {/*Header*/}
            <View style={headerStyles.header}>
                <TouchableOpacity
                    style={headerStyles.backButton}
                    onPress={() => navigation.navigate('Home')}
                >
                    <MaterialIcons
                        name="play-arrow"
                        size={30 * scale}
                        color="#000"
                        style={{ transform: [{ scaleX: -1 }] }}
                    />
                </TouchableOpacity>


                {/*Não apagar!! Ele serve para ilustrar uma situação*/}
                <TouchableOpacity onPress={showButton} style={styles.primaryButton}>
                    <Text style={styles.buttonText}>Mostrar Comentário</Text>
                </TouchableOpacity>
            </View>

            {/* Avatar e Nome */}
            <Image
                source={
                    selectedUser?.photoURL
                        ? { uri: selectedUser.photoURL }
                        : require("../../assets/escamboHead.png")
                }
                style={styles.avatar}
                resizeMode="cover"
            />

            <Text style={styles.title}>{selectedUser?.nome}</Text>
            <Text style={styles.username}>@{selectedUser?.username}</Text>

            <View style={styles.centeredItens}>
                <StarRating
                    rating={mediaAvaliacoes}
                    onChange={() => { }}
                    starSize={35}
                    enableSwiping={false}
                    enableHalfStar={true}
                    starStyle={{ marginHorizontal: -2 }}
                />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 8 }}>
                <View style={{ alignItems: 'center', marginHorizontal: 16 }}>
                    <Text style={styles.itensContagem}>{totalItens}</Text>
                    <Text style={styles.itensLegenda}>Itens cadastrados</Text>
                </View>

                <View style={{ alignItems: 'center', marginHorizontal: 16 }}>
                    <Text style={styles.itensContagem}>3</Text>
                    <Text style={styles.itensLegenda}>Escambos feitos</Text>
                </View>
            </View>


            {/* Aba de seleção Notificações / Reviews */}
            <View style={styles.containerOptions}>
                <TouchableOpacity
                    style={[
                        styles.optionButton,
                        selectedTab === 'itens' && styles.optionButtonSelected
                    ]}
                    onPress={() => setSelectedTab('itens')}
                >
                    <Text
                        style={[
                            styles.textOptions,
                            selectedTab === 'itens' && styles.textOptionsSelected
                        ]}
                    >
                        Itens
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.optionButton,
                        selectedTab === 'reviews' && styles.optionButtonSelected
                    ]}
                    onPress={() => setSelectedTab('reviews')}
                >

                    <Text
                        style={[
                            styles.textOptions,
                            selectedTab === 'reviews' && styles.textOptionsSelected
                        ]}
                    >
                        Reviews
                    </Text>
                </TouchableOpacity>
            </View>


            <View style={styles.commentConteiner}>
                {showCommentButton && (
                    <TouchableOpacity
                        style={styles.buttonComment}
                        onPress={() =>
                            navigation.navigate("Comentar", {
                                uid: selectedUser?.uid,
                                photoURL: selectedUser?.photoURL || null,
                            })
                        }
                    >
                        <Text style={styles.buttonCommentText}>Comentar</Text>
                    </TouchableOpacity>
                )}
            </View>


            {/* Conteúdo da aba selecionada */}
            <View style={styles.content}>
                {selectedTab === 'itens' && (
                    <FlatList
                        style={styles.listaQd}
                        data={userItems}
                        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                        numColumns={2}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.item}
                                onPress={() => navigation.navigate("Product", { itemId: item.id })}
                            >
                                <Image
                                    source={
                                        item.imagens?.[0]?.url
                                            ? { uri: item.imagens[0].url }
                                            : require('../../assets/phone1/phone.png')
                                    }
                                    style={styles.itemImage}
                                />
                            </TouchableOpacity>

                        )}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={() => (
                            <View style={{ alignItems: 'center', marginTop: 20 }}>
                                <Text style={{ color: '#888', fontSize: 16 }}>
                                    Este usuário ainda não cadastrou itens.
                                </Text>
                            </View>

                        )}
                    />

                )}

                {selectedTab === 'reviews' && (
                    <FlatList
                        data={comentarios}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={styles.reviewItem}>
                                <TouchableOpacity
                                    onPress={() => {
                                        if (item.autor?.uid === user?.uid) {
                                            navigation.navigate('UserPerfil');
                                        } else {
                                            navigation.navigate('PerfilX', { user: item.autor });
                                        }
                                    }}
                                >
                                    <Image
                                        source={
                                            item.autor?.photoURL
                                                ? { uri: item.autor.photoURL }
                                                : require("../../assets/escamboHead.png")
                                        }
                                        style={styles.reviewImage}
                                        resizeMode="cover"
                                    />

                                </TouchableOpacity>

                                <View style={styles.reviewTextContainer}>
                                    <Text style={styles.reviewName}>{item.autor?.nome || 'Usuário'}</Text>
                                    <Text style={styles.reviewUsername}>{item.autor?.username || '@indefinido'}</Text>

                                    {/* Estrelas visuais */}
                                    <StarRating
                                        rating={item.avaliacao}
                                        onChange={() => { }}
                                        starSize={25}
                                        enableSwiping={false}
                                        enableHalfStar={true}
                                        style={styles.estralasIcon}
                                        starStyle={{ marginHorizontal: 0 }}
                                    />

                                    <Text style={styles.reviewComment}>{item.descricao}</Text>
                                </View>
                            </View>
                        )}
                        ListEmptyComponent={() => (
                            <View style={{ alignItems: 'center', marginTop: 20 }}>
                                <Text style={{ color: '#888', fontSize: 16 }}>Este perfil ainda não recebeu comentários.</Text>
                            </View>
                        )}
                    />
                )}
            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.white,
        fontFamily: 'Montserrat',
        paddingBottom: 20 * scale,
    },
    avatar: {
        width: avatarSize,
        height: avatarSize,
        borderRadius: 75,
        alignSelf: 'center',
        marginBottom: 8,
    },
    title: {
        textAlign: 'center',
        fontSize: 20 * scale,
        fontWeight: 'bold',
        color: colors.black,
        fontFamily: 'Montserrat',
    },
    username: {
        textAlign: 'center',
        fontSize: 15 * scale,
        color: colors.black,
        opacity: 0.7,
        marginBottom: 5,
        fontWeight: 'bold',
    },

    //center

    centeredItens: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 5,
        marginBottom: 10,
    },
    estrelas: {
        width: 170,
        height: 25,
        resizeMode: 'contain',
        marginBottom: 8,
    },

    itensContagem: {
        fontSize: 30,
        fontWeight: 'bold',
        color: colors.black,
        opacity: 0.75
    },

    itensLegenda: {
        fontSize: 14,
        color: colors.fourthGray,
    },


    //options
    containerButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        marginBottom: 30,
    },
    containerOptions: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    optionButton: {
        padding: 3,
        borderRadius: 7,
        backgroundColor: colors.fourthGray,
        flex: 1,
        alignItems: "center",
    },
    optionButtonSelected: {
        backgroundColor: colors.red,
        borderRadius: 7,
    },
    textOptions: {
        fontSize: 23 * scale,
        color: colors.thirdGray,
        fontWeight: 'bold',
    },
    textOptionsSelected: {
        color: colors.white,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    },

    //botao comment

    commentConteiner: {
        paddingHorizontal: 10,
    },
    buttonCommentText: {
        color: colors.white,
        fontSize: 23,
        fontWeight: 'bold',
    },
    buttonComment: {
        width: "100%",
        height: 40,
        backgroundColor: colors.red,
        borderRadius: 7,
        justifyContent: 'center',
        alignItems: 'center',

    },

    // itens
    listaQd: {
        flex: 1,
        paddingHorizontal: 11 * scale,
    },
    item: {
        height: 'auto',
        width: '50%',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
        padding: 5,
        marginBottom: 30,
    },

    itemImage: {
        width: 190,
        height: 190,
        borderRadius: 8,
        marginRight: 10,
    },

    // Reviews
    reviewItem: {
        flexDirection: 'row',
        paddingVertical: 16 * scale,
        borderBottomWidth: 1,
        borderBottomColor: colors.secondGray,
        position: 'relative',
        paddingHorizontal: 10,
    },
    reviewImage: {
        width: 45 * scale,
        height: 45 * scale,
        borderRadius: 30 * scale,
        marginRight: 12,
    },
    reviewTextContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    reviewName: {
        fontWeight: 'bold',
        fontSize: 14 * scale,
        color: colors.black,
    },
    reviewUsername: {
        fontSize: 13 * scale,
        color: colors.black,
        opacity: 0.7,
        marginBottom: 6,
    },
    reviewComment: {
        fontSize: 14 * scale,
        color: '#333',
    },
    estralasIcon: {
        width: 95 * scale,
        height: 14 * scale,
        position: 'absolute',
        top: 4,
        right: 25,
    }
});