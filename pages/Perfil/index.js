import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    FlatList,
    Dimensions,
    Modal,
    Alert,
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import colors from '../../constants/colors';
import { popupStyles } from '../../components/popup';
import StarRating from 'react-native-star-rating-widget';

import { SafeAreaView } from 'react-native-safe-area-context';
import { headerStyles } from '../../components/header';


//carregamento de dados 
import useUserData from '../../hooks/useUserData';
import { useAuth } from '../../context/authContext';
import { useComentariosDoUsuario } from '../../hooks/useComentariosDoUsuario';
import { useNotificacoesDoUsuario } from '../../hooks/notificacoesDoUsuario';


const { width } = Dimensions.get('window');
const BUTTON_COUNT = 4;
const BUTTON_MARGIN = 8;
const buttonSize = (width - 25 - BUTTON_MARGIN * (BUTTON_COUNT - 1)) / BUTTON_COUNT;

const avatarSize = buttonSize * 1.75;

const baseWidth = 375;
const scale = width / baseWidth;



export default function UserPerfil() {

    const [selectedTab, setSelectedTab] = useState('notificacoes');
    const [exitModalVisible, setExitModalVisible] = useState(false);

    const navigation = useNavigation();

    //pegar dados usuario
    //const { user } = useAuth();

    const { user } = useAuth();
    const { userData, loading } = useUserData();

    //carregar noti

    const notificacoes = useNotificacoesDoUsuario(user?.uid);

    //carregar reviews

    const uidAvaliado = user?.uid;

    //console.log('UID do perfil:', uidAvaliado);

    const comentarios = useComentariosDoUsuario(uidAvaliado);



    const { logout } = useAuth();

    /*let [fontsLoaded] = useFonts({
        Baloo2_400Regular,
        Baloo2_700Bold,
    });

    if (!fontsLoaded) {
        return <Text>Carregando fontes...</Text>;
    }*/

    const handleLogout = async () => {
        const result = await logout();
        if (result.success) {
        } else {
            Alert.alert('Erro', result.msg || 'Erro ao sair da conta');
        }
    };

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

    return (
        <SafeAreaView style={styles.container}>

            {/* Exit Modal */}
            <Modal visible={exitModalVisible} transparent animationType="fade">
                <View style={popupStyles.centeredView}>
                    <View style={popupStyles.modalView}>
                        <Text style={popupStyles.modalText}>Tem certeza que deseja sair?</Text>

                        <View style={popupStyles.modalButtons}>
                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.noButton]}
                                onPress={() => setExitModalVisible(false)}
                            >
                                <Text style={popupStyles.noButtonText}>Não</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.yesButton]}
                                onPress={handleLogout}
                            >
                                <Text style={popupStyles.yesButtonText}>Sim</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Botão Exit */}
            <View style={headerStyles.header}>
                <TouchableOpacity
                    style={styles.buttonExit}
                    onPress={() => setExitModalVisible(true)}
                >
                    <Image
                        source={require('../../assets/logout.png')}
                        style={styles.exitIcon}
                    />
                </TouchableOpacity>
            </View>

            {/* Avatar e Nome */}
            <Image
                source={
                    userData?.photoURL
                        ? { uri: userData.photoURL }
                        : require("../../assets/escamboHead.png")
                }
                style={styles.avatar}
                resizeMode="cover"
            />

            <Text style={styles.title}>{userData?.nome || 'Carregando...'}</Text>
            <Text style={styles.username}>@{userData?.username || '...'}</Text>

            <View style={styles.centeredItens}>
                <StarRating
                    rating={mediaAvaliacoes}
                    onChange={() => { }}
                    starSize={30}
                    enableSwiping={false}
                    enableHalfStar={true}
                    starStyle={{ marginHorizontal: -2 }}
                />
            </View>

            {/* Botões do containerButton */}
            <View style={styles.containerButton}>
                <TouchableOpacity style={styles.buttonBox} onPress={() => navigation.navigate('PerfilConfig')}>
                    <Image
                        source={require('../../assets/perfilConfig.png')}
                        style={styles.buttonIcon}
                    />
                    <Text style={styles.textButton}>Config. Perfil</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonBox1} onPress={() => navigation.navigate('EscambosFeitos')}>
                    <Image
                        source={require('../../assets/escambos.png')}
                        style={styles.buttonIcon}
                    />
                    <Text style={styles.textButton}>Escambos</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonBox2} onPress={() => navigation.navigate('Inventario')}>
                    <Image
                        source={require('../../assets/inventario.png')}
                        style={styles.buttonIcon}
                    />
                    <Text style={styles.textButton}>Inventário</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonBox3} onPress={() => navigation.navigate('Suporte')}>
                    <Image
                        source={require('../../assets/suporte.png')}
                        style={styles.buttonIcon}
                    />
                    <Text style={styles.textButton}>Dúvidas</Text>
                </TouchableOpacity>
            </View>

            {/* Aba de seleção Notificações / Reviews */}
            <View style={styles.containerOptions}>
                <TouchableOpacity
                    style={[
                        styles.optionButton,
                        selectedTab === 'notificacoes' && styles.optionButtonSelected
                    ]}
                    onPress={() => setSelectedTab('notificacoes')}
                >
                    <Text
                        style={[
                            styles.textOptions,
                            selectedTab === 'notificacoes' && styles.textOptionsSelected
                        ]}
                    >
                        Notificações
                    </Text>
                </TouchableOpacity>

                <View style={styles.verticalDivider} />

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


            {/* Conteúdo da aba selecionada */}
            <View style={styles.content}>
                {selectedTab === 'notificacoes' && (
                    <FlatList
                        data={notificacoes}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                            <View style={styles.notificationItem}>
                                <Text style={styles.notificationText}>{item.title || 'Notificação sem título'}</Text>
                            </View>
                        )}
                        ListEmptyComponent={() => (
                            <View style={{ alignItems: 'center', marginTop: 20 }}>
                                <Text style={{ color: '#888', fontSize: 16 }}>Você ainda não tem notificações.</Text>
                            </View>
                        )}
                        showsVerticalScrollIndicator={false}
                    />
                )}

                {selectedTab === 'reviews' && (
                    <FlatList
                        data={comentarios}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={styles.reviewItem}>
                                <TouchableOpacity onPress={() => navigation.navigate('PerfilX', { user: { ...item.autor } })}>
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
                                    <Text style={styles.reviewUsername}>@{item.autor?.username || '@indefinido'}</Text>

                                    <StarRating
                                        rating={item.avaliacao}
                                        onChange={() => { }}
                                        starSize={24}
                                        enableSwiping={false}
                                        enableHalfStar={true}
                                        style={styles.estralasIcon}
                                        starStyle={{ marginHorizontal: 0 }} // menos espaço entre estrelas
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
        paddingBottom: 20 * scale,
        paddingTop: 50 * scale,
        fontFamily: 'Montserrat',
    },
    buttonExit: {
        width: 45 * scale,
        height: 45 * scale,
        position: 'absolute',
        top: -30 * scale,
        right: 20 * scale,
        backgroundColor: colors.red,
        borderRadius: 25 * scale,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    exitIcon: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    avatar: {
        width: avatarSize,
        height: avatarSize,
        borderRadius: 90*scale,
        alignSelf: 'center',
        marginBottom: 12,
    },
    title: {
        textAlign: 'center',
        fontSize: 24 * scale,
        fontWeight: 'bold',
        color: colors.black,
        fontFamily: 'Montserrat',
    },
    username: {
        textAlign: 'center',
        fontSize: 16 * scale,
        color: colors.black,
        opacity: 0.7,
        marginBottom: 10,

    },
    centeredItens: {
        alignItems: 'center',
        justifyContent: 'center',
        
        marginBottom: 10,
    },
    containerButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    buttonBox: {
        width: buttonSize,
        height: buttonSize,
        backgroundColor: colors.blue,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        overflow: 'hidden',
        position: 'relative',
    },
    buttonBox1: {
        width: buttonSize,
        height: buttonSize,
        backgroundColor: colors.secondRed,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        overflow: 'hidden',
        position: 'relative',
    },
    buttonBox2: {
        width: buttonSize,
        height: buttonSize,
        backgroundColor: colors.secondOrange,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        overflow: 'hidden',
        position: 'relative',
    },
    buttonBox3: {
        width: buttonSize,
        height: buttonSize,
        backgroundColor: colors.green,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        overflow: 'hidden',
        position: 'relative',
    },
    buttonIcon: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
        opacity: 0.7,
    },
    textButton: {
        color: colors.white,
        fontWeight: '600',
        fontSize: 17 * scale,
        textAlign: 'center',
        zIndex: 1,
        fontFamily: 'Baloo2_700Bold',
    },
    containerOptions: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        marginBottom: 6,
        marginRight: 33
    },
    optionButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: 'transparent',
    },
    verticalDivider: {
        width: 1 * scale,
        height: 30 * scale,
        backgroundColor: colors.secondGray,
        marginHorizontal: 10,
    },
    optionButtonSelected: {
        borderColor: colors.red,
    },
    textOptions: {
        fontSize: 18 * scale,
        color: colors.black,
        fontWeight: 'bold',
    },
    textOptionsSelected: {
        color: colors.red,
        fontWeight: 'bold',
    },

    content: {
        flex: 1,
    },

    // Notificações
    notificationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.secondGray,
        paddingHorizontal: 10,
    },
    notificationImage: {
        width: 35 * scale,
        height: 35 * scale,
        borderRadius: 20 * scale,
        marginRight: 12,
    },
    notificationText: {
        fontSize: 14 * scale,
        color: colors.black,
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