import { Pressable } from 'react-native';
import { useState } from "react"
import { View, Text, Alert, StyleSheet, TouchableOpacity, TextInput, ScrollView, Dimensions, SafeAreaView, Image, FlatList, KeyboardAvoidingView, Platform, Modal, Keyboard } from "react-native"
import { useNavigation } from '@react-navigation/native';
import { popupStyles } from '../../components/popup';
import { useRoute } from '@react-navigation/native';
import axios from 'axios';
import { checkUsernameOrCpfExists } from '../../services/authService';
import { finalizarCadastro } from '../../services/authService';
import colors from '../../constants/colors';

import { ActivityIndicator } from 'react-native';



const { width, height } = Dimensions.get("window")

export default function EscamboApp() {
    const [showGenderDropdown, setShowGenderDropdown] = useState(false);
    const [showFinalPopup, setShowFinalPopup] = useState(false);
    const navigation = useNavigation();

    //modais
    const [usernameModalVisible, setUsernameModalVisible] = useState(false);
    const [cpfModalVisible, setCpfModalVisible] = useState(false);
    const [cpfInvModalVisible, setCpfInvModalVisible] = useState(false);


    const [formData, setFormData] = useState({
        name: "",
        username: "",
        gender: "",
        cpf: "",
        cep: "",
        state: "",
        address: "",
        complement: "",
        selectedCategories: [],
    })

    //loadding
    const [loading, setLoading] = useState(false);


    const route = useRoute();
    const { uid, email, password } = route.params || {};

    const genderOptions = ["Masculino", "Feminino", "Prefiro não dizer"];
    const [currentStep, setCurrentStep] = useState(0)



    const categories = [
        {
            id: '1',
            name: 'esporte',
            imageNormal: require('../../assets/categories/esporte-on.png'),
            imageSelected: require('../../assets/categories/esporte-off.png')
        },
        {
            id: '2',
            name: 'ferramentas',
            imageNormal: require('../../assets/categories/ferramentaOn.png'),
            imageSelected: require('../../assets/categories/ferramentaOff.png')
        },
        {
            id: '3',
            name: 'colecionavel',
            imageNormal: require('../../assets/categories/colecionavelon.png'),
            imageSelected: require('../../assets/categories/colecionaveloff.png')
        },
        {
            id: '4',
            name: 'livros',
            imageNormal: require('../../assets/categories/livroson.png'),
            imageSelected: require('../../assets/categories/livrosoff.png')
        },
        {
            id: '5',
            name: 'musica',
            imageNormal: require('../../assets/categories/musicaon.png'),
            imageSelected: require('../../assets/categories/musicaoff.png')
        },
        {
            id: '6',
            name: 'roupas',
            imageNormal: require('../../assets/categories/roupason.png'),
            imageSelected: require('../../assets/categories/roupasoff.png')
        },
        {
            id: '7',
            name: 'instrumentos',
            imageNormal: require('../../assets/categories/instrumentoOn.png'),
            imageSelected: require('../../assets/categories/instrumentoOff.png')
        },
        {
            id: '8',
            name: 'casa',
            imageNormal: require('../../assets/categories/casaOn.png'),
            imageSelected: require('../../assets/categories/casaOff.png')
        },

    ];

    //validar cpf

    function validarCPF(cpf) {
        cpf = cpf.replace(/[^\d]+/g, '');

        if (cpf.length !== 11) return false;

        if (/^(\d)\1+$/.test(cpf)) return false;

        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpf.charAt(i)) * (10 - i);
        }

        let primeiroDigito = 11 - (soma % 11);
        if (primeiroDigito > 9) primeiroDigito = 0;
        if (primeiroDigito !== parseInt(cpf.charAt(9))) return false;

        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpf.charAt(i)) * (11 - i);
        }

        let segundoDigito = 11 - (soma % 11);
        if (segundoDigito > 9) segundoDigito = 0;
        if (segundoDigito !== parseInt(cpf.charAt(10))) return false;

        return true;
    }

    //modal de verificação email
    const [showEmailVerificationModal, setShowEmailVerificationModal] = useState(false);


    const handleGenderSelect = (gender) => {
        updateFormData("gender", gender);
        setShowGenderDropdown(false);
    };

    const steps = ["welcome", "categories", "basic-info", "address", "final"];

    const updateFormData = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
    }

    const nextStep = () => {
        // Etapa 0 — tela de boas-vindas, sem validação
        if (currentStep === 0) {
            setCurrentStep(currentStep + 1);
            return;
        }

        // Etapa 1 — categorias
        if (currentStep === 1) {
            if (formData.selectedCategories.length === 0) {
                Alert.alert('Atenção', 'Selecione pelo menos uma categoria.');
                return;
            }
        }

        //Etapa 2 — informações básicas
        if (currentStep === 2) {
            const { cpf, name, username, gender } = formData;

            if (!cpf || !name || !username || !gender) {
                Alert.alert('Atenção', 'Preencha todos os campos de informações pessoais.');
                return;
            }
        }

        // Etapa 3 — endereço
        if (currentStep === 3) {
            const { cep, state, address, complement } = formData;

            if (!cep || !state || !address || !complement) {
                Alert.alert('Atenção', 'Preencha todos os campos obrigatórios do endereço.');
                return;
            }
        }

        // Se tudo estiver válido e não for o último passo, avança
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };


    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1)
        }
    }

    const toggleCategory = (categoryId) => {
        const selected = formData.selectedCategories
        if (selected.includes(categoryId)) {
            updateFormData(
                "selectedCategories",
                selected.filter((id) => id !== categoryId),
            )
        } else {
            updateFormData("selectedCategories", [...selected, categoryId])
        }
    };

    //Cep busca

    const buscarEnderecoPorCEP = async (cep) => {
        try {
            const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

            if (response.data.erro) {
                Alert.alert('CEP inválido', 'Não encontramos esse CEP.');
                return null;
            }

            return {
                rua: response.data.logradouro,
                bairro: response.data.bairro,
                cidade: response.data.localidade,
                estado: response.data.uf,
            };
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível buscar o endereço.');
            return null;
        }
    };

    const renderWelcomeScreen = () => (
        <View style={styles.stepContainer}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Já tem uma conta?</Text>
                <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.loginButtonText}>Entrar</Text>
                </TouchableOpacity>
            </View>

            {/* Espaço para imagem */}
            <View style={styles.imagePlaceholder}>
                <Image
                    source={require('../../assets/mascot.png')}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            <View style={styles.welcomeMessage}>
                <Text style={styles.welcomeText}>Antes da troca, bora se conhecer?{"\n"}Conta aí pra gente!</Text>
            </View>

            <TouchableOpacity style={styles.primaryButton} onPress={nextStep}>
                <Text style={styles.primaryButtonText}>Próximo</Text>
            </TouchableOpacity>
        </View>
    )

    const renderCategoriesScreen = () => (
        <View style={styles.stepContainer}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={prevStep}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Já tem uma conta?</Text>
                <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.loginButtonText}>Entrar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.mascotSmall}>
                <View style={styles.mascotSmallIcon}>
                    <View style={styles.mascotEmoji}>
                        <Image
                            source={require("../../assets/mascot.png")}
                            style={styles.smallIconImage}
                            resizeMode="contain"
                        />
                    </View>
                </View>
                <View style={styles.speechBubble}>
                    <Text style={styles.speechText}>Manda a braba!{"\n"}Oque você curte!</Text>
                </View>
            </View>

            <View style={[styles.containerForm, styles.expandedForm]}>
                <FlatList
                    data={categories}
                    numColumns={2}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.categoriesGrid}
                    renderItem={({ item }) => (
                        <Pressable
                            style={styles.categoryItem}
                            onPress={() => toggleCategory(item.id)}
                        >
                            <Image
                                source={formData.selectedCategories.includes(item.id)
                                    ? item.imageSelected
                                    : item.imageNormal}
                                style={[
                                    styles.categoryImage,
                                    formData.selectedCategories.includes(item.id) && styles.imageSelected
                                ]}
                            />
                            {/* Efeito de "check" sutil */}
                            {formData.selectedCategories.includes(item.id) && (
                                <View style={styles.checkOverlay}>
                                    <Text style={styles.checkIcon}>✓</Text>
                                </View>
                            )}
                        </Pressable>
                    )}
                />
            </View>

            <View style={styles.fixedButtonContainer}>
                <TouchableOpacity style={styles.nextButton} onPress={nextStep}>
                    <Text style={styles.nextButtonText}>Próximo</Text>
                </TouchableOpacity>
            </View>
        </View>
    )

    const renderBasicInfoScreen = () => (
        <View style={styles.stepContainer}>
            {/*Modais*/}
            <Modal
                visible={usernameModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setUsernameModalVisible(false)}
            >
                <View style={popupStyles.centeredView}>
                    <View style={popupStyles.modalView}>
                        <Text style={popupStyles.modalText}>Nome de usuário já existe!</Text>
                        <View style={popupStyles.modalButtons}>
                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.okButton]}
                                onPress={() => setUsernameModalVisible(false)}
                            >
                                <Text style={popupStyles.okButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <Modal
                visible={cpfInvModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setCpfInvModalVisible(false)}
            >
                <View style={popupStyles.centeredView}>
                    <View style={popupStyles.modalView}>
                        <Text style={popupStyles.modalText}>CPF inválido!</Text>
                        <View style={popupStyles.modalButtons}>
                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.okButton]}
                                onPress={() => setCpfInvModalVisible(false)}
                            >
                                <Text style={popupStyles.okButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <Modal
                visible={cpfModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setCpfModalVisible(false)}
            >
                <View style={popupStyles.centeredView}>
                    <View style={popupStyles.modalView}>
                        <Text style={popupStyles.modalText}>CPF já cadastrado!</Text>
                        <View style={popupStyles.modalButtons}>
                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.okButton]}
                                onPress={() => setCpfModalVisible(false)}
                            >
                                <Text style={popupStyles.okButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>


            {/* Cabeçalho */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={prevStep}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Já tem uma conta?</Text>
                <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.loginButtonText}>Entrar</Text>
                </TouchableOpacity>
            </View>

            {/* Mascote e balão */}
            <View style={styles.mascotSmall}>
                <View style={styles.mascotSmallIcon}>
                    <View style={styles.mascotEmoji}>
                        <Image
                            source={require("../../assets/mascot.png")}
                            style={styles.smallIconImage}
                            resizeMode="contain"
                        />
                    </View>
                </View>
                <View style={styles.speechBubble}>
                    <Text style={styles.speechText}>Manda a braba!{"\n"}Quem é você?</Text>
                </View>
            </View>

            {/* Formulário com nome, usuário e gênero */}
            <View style={[styles.containerForm, styles.expandedForm]}>
                <View style={styles.formContainer}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>CPF:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="000.000.000-00"
                            value={formData.cpf}
                            onChangeText={(text) => updateFormData("cpf", text)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Nome completo:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Digite seu nome"
                            value={formData.name}
                            onChangeText={(text) => updateFormData("name", text)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Nome de usuário:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Seu nome de usuario"
                            value={formData.username}
                            onChangeText={(text) => updateFormData("username", text)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Gênero:</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => setShowGenderDropdown(!showGenderDropdown)}
                        >
                            <Text style={styles.dropdownText}>
                                {formData.gender || "Selecione o gênero"}
                            </Text>
                            <Text style={styles.dropdownArrow}>▼</Text>
                        </TouchableOpacity>

                        {showGenderDropdown && (
                            <View style={styles.dropdownOptions}>
                                {genderOptions.map((option, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={styles.dropdownOption}
                                        onPress={() => handleGenderSelect(option)}
                                    >
                                        <Text style={styles.dropdownOptionText}>{option}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>


                </View>
            </View>

            {/* Botão fixo na base */}
            <View style={styles.fixedButtonContainer}>
                <TouchableOpacity
                    style={styles.nextButton}
                    onPress={async () => {
                        console.log('Botão clicado');

                        const { cpf, username, name, gender } = formData;

                        if (!cpf || !username || !name || !gender) {
                            Alert.alert('Erro', 'Por favor, preencha todos os campos.');
                            return;
                        }

                        if (!validarCPF(cpf)) {
                            setCpfInvModalVisible(true);
                            return;
                        }

                        try {
                            console.log('Verificando username e CPF...');
                            const { usernameExiste, cpfExiste } = await checkUsernameOrCpfExists(username, cpf);
                            console.log('usernameExiste:', usernameExiste, 'cpfExiste:', cpfExiste);

                            if (usernameExiste) {
                                setUsernameModalVisible(true);
                                return;
                            }

                            if (cpfExiste) {
                                setCpfModalVisible(true);
                                return;
                            }

                            console.log('Chamando nextStep');
                            nextStep();
                        } catch (err) {
                            console.log('Erro na verificação:', err);
                            Alert.alert('Erro', 'Não foi possível verificar os dados.');
                        }
                    }}
                >
                    <Text style={styles.nextButtonText}>Próximo</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderAddressScreen = () => (
        <View style={styles.stepContainer}>
            <Modal
                visible={loading}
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
            {/* Cabeçalho */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={prevStep}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Já tem uma conta?</Text>
                <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.loginButtonText}>Entrar</Text>
                </TouchableOpacity>
            </View>

            {/* Mascote + balão de fala */}
            <View style={styles.mascotSmall}>
                <View style={styles.mascotSmallIcon}>
                    <View style={styles.mascotEmoji}>
                        <Image
                            source={require("../../assets/mascot.png")}
                            style={styles.smallIconImage}
                            resizeMode="contain"
                        />
                    </View>
                </View>
                <View style={styles.speechBubble}>
                    <Text style={styles.speechText}>
                        Manda a braba!{"\n"}Onde você mora!
                    </Text>
                </View>
            </View>

            {/* Formulário — só containerForm, sem expandedForm */}
            <View style={styles.containerForm}>
                <View style={styles.formContainer}>
                    {/* Campos */}


                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>CEP:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="00000-000"
                            value={formData.cep}
                            keyboardType="numeric"
                            onChangeText={(text) => updateFormData("cep", text)}
                            onEndEditing={async () => {
                                const cep = formData.cep.replace(/\D/g, '');
                                if (cep.length === 8) {
                                    setLoading(true);
                                    const endereco = await buscarEnderecoPorCEP(cep);
                                    setLoading(false);
                                    if (endereco) {
                                        updateFormData("address", endereco.rua);
                                        updateFormData("state", `${endereco.estado} | ${endereco.cidade}, ${endereco.bairro}`);
                                    }
                                } else {
                                    Alert.alert('CEP inválido', 'Digite um CEP com 8 números.');
                                }
                            }}

                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Estado:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="São Paulo | Itapevi, bairro"
                            value={formData.state}
                            onChangeText={(text) => updateFormData("state", text)}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Endereço:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Rua da graça, 08"
                            value={formData.address}
                            onChangeText={(text) => updateFormData("address", text)}
                        />
                    </View>

                    <View style={[styles.inputGroup, styles.inputGroupStepAddressLast]}>
                        <Text style={styles.inputLabel}>Número:</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Número"
                            value={formData.complement}
                            onChangeText={(text) => updateFormData("complement", text)}
                        />
                    </View>

                </View>
            </View>

            {/* Botão fixo na base */}
            <View style={styles.fixedButtonContainer}>
                <TouchableOpacity style={styles.nextButton} onPress={nextStep}>
                    <Text style={styles.nextButtonText}>Próximo</Text>
                </TouchableOpacity>
            </View>
        </View>
    )

    //finalizar o cadastro

    const handleFinalizarCadastro = async () => {
        setLoading(true);
        try {
            await finalizarCadastro(uid, email, {
                ...formData,
                password: password
            });
            //Alert.alert("Sucesso", "Cadastro finalizado com sucesso!");
            //navigation.navigate("Login");
        } catch (error) {
            if (error.message && error.message.includes("E-mail ainda não verificado")) {
                setShowEmailVerificationModal(true);
            } else {
                Alert.alert("Erro", "Não foi possível salvar os dados.");
            }
        } finally {
            setLoading(false);
        }
    };

    const renderFinalScreen = () => (
        <View style={styles.stepContainer}>

            <Modal
                visible={loading}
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

            <Modal
                visible={showEmailVerificationModal}
                transparent
                animationType="fade"
                onRequestClose={() => setPopupVisible(false)}
            >
                <View style={popupStyles.centeredView}>
                    <View style={popupStyles.modalView}>
                        <Text style={popupStyles.modalText}>Enviamos um email de confirmação! Cheque para prosseguir!</Text>
                        <View style={popupStyles.modalButtons}>
                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.okButton]}
                                onPress={() => setShowEmailVerificationModal(false)}

                            >
                                <Text style={popupStyles.okButtonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Já tem uma conta?</Text>
            </View>

            {/* Espaço para imagem */}
            <View style={styles.imagePlaceholder}>
                <Image
                    source={require('../../assets/mascot.png')}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            <View style={styles.welcomeMessage}>
                <Text style={styles.welcomeText}>Tudo Pronto!! Na próxima tela clique no botão de + para adicionar itens para as trocas!!</Text>
            </View>

            <TouchableOpacity style={styles.primaryButton} onPress={handleFinalizarCadastro}>
                <Text style={styles.primaryButtonText}>Escambar</Text>
            </TouchableOpacity>
        </View>
    );



    const renderCurrentStep = () => {
        switch (steps[currentStep]) {
            case "welcome":
                return renderWelcomeScreen();
            case "categories":
                return renderCategoriesScreen();
            case "basic-info":
                return renderBasicInfoScreen();
            case "address":
                return renderAddressScreen();
            case "final":
                return renderFinalScreen();
            default:
                return renderWelcomeScreen(); // fallback de segurança
        }
    };



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#3F59BF' }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                {renderCurrentStep()}
            </ScrollView>

            {/* POPUP de confirmação */}
            {showFinalPopup && (
                <View style={popupStyles.centeredView}>
                    <View style={popupStyles.modalView}>
                        <Text style={popupStyles.modalText}>
                            Deseja cadastrar um produto antes de começar?
                        </Text>
                        <View style={popupStyles.modalButtons}>
                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.yesButton]}
                                onPress={() => {
                                    setShowFinalPopup(false);
                                    // navegação para cadastro, ex: navigation.navigate('CadastroProduto')
                                }}
                            >
                                <Text style={popupStyles.yesButtonText}>Sim</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[popupStyles.modalButton, popupStyles.noButton]}
                                onPress={() => {
                                    setShowFinalPopup(false);
                                    nextStep(); // ou qualquer outra ação
                                }}
                            >
                                <Text style={popupStyles.noButtonText}>Não</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}
        </SafeAreaView>
    );

}

const styles = StyleSheet.create({
    stepContainer: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 40, // mais espaçamento superior
        paddingBottom: 40,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
    },
    backButtonText: {
        color: "white",
        fontSize: 24,
        fontWeight: "bold",
    },
    headerText: {
        color: "white",
        fontSize: 16,
        fontWeight: "500",
    },
    loginButton: {
        backgroundColor: "white",
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    loginButtonText: {
        color: "#FF0045",
        fontWeight: "bold",
    },
    primaryButton: {
        backgroundColor: "#FF0045",
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 10,
        alignItems: "center",
        alignSelf: "center",
        minWidth: 180,
    },

    primaryButtonText: {
        color: "white",
        fontSize: 30,
        fontWeight: "bold",
    },
    welcomeText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
        textAlign: "center",
    },
    welcomeMessage: {
        backgroundColor: "#F77C00",
        padding: 20,
        borderRadius: 25,
        marginVertical: 40,
    },
    imagePlaceholder: {
        width: "100%",
        height: 200,
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 130,
        marginBottom: 150,
        marginTop: 70,
    },
    containerForm: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        paddingHorizontal: 20, // Espaço interno apenas
        width: Dimensions.get('window').width, // Ocupa toda a largura
        marginLeft: -20, // Compensa o padding do stepContainer
        marginRight: -20, // Compensa o padding do stepContainer
        flex: 1,
    },

    expandedForm: {
        flexGrow: 1,
        //minHeight: height * 0.7, // 70% da tela no mínimo
        maxHeight: 600,
        marginBottom: -40, // Compensa o padding do stepContainer
    },

    smallIconImage: {
        width: 70,
        height: 70,
    },
    speechBubble: {
        backgroundColor: "#FF9800",
        padding: 10,
        marginleft: 20,
        borderRadius: 20,
        flex: 1,
    },
    speechText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },
    mascotSmall: {
        flexDirection: "row",        // deixa lado a lado
        alignItems: "center",        // centraliza verticalmente
        marginBottom: 20,
    },
    mascotSmallIcon: {
        marginRight: 10,
    },
    fixedButtonContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white', // Fundo branco
        borderBottomRadius: 10,
        elevation: 5, // Sombra no Android
        shadowColor: '#000', // Sombra no iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 4,
    },

    nextButton: {
        margin: 25,
        backgroundColor: "#FF0045",
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 10,
        alignItems: "center",
        alignSelf: "center",
        minWidth: 180,
    },

    nextButtonText: {
        color: "white",
        fontSize: 30,
        fontWeight: "bold",
    },

    categoryItem: {
        width: '48%',
        aspectRatio: 1,
        margin: '1%',
        borderRadius: 15,
        overflow: 'hidden', // Importante para o border radius funcionar
        position: 'relative', // Para posicionar o check
    },
    categoryImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    imageSelected: {
        opacity: 0.7,
        borderWidth: 3,
        borderColor: '#FF0045',
    },
    checkOverlay: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#FF0045',
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkIcon: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    inputGroup: {
        marginBottom: 20,
    },
    inputLabel: {
        color: "#E91E63",
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 20,
    },
    textInput: {
        backgroundColor: "#F5F5F5",
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 15,
        fontSize: 16,
        borderWidth: 2,
        borderColor: "#E0E0E0",
    },
    dropdown: {
        backgroundColor: "#F5F5F5",
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#E0E0E0",
    },
    dropdownText: {
        fontSize: 16,
        color: "#999",
    },
    dropdownArrow: {
        fontSize: 12,
        color: "#999",
    },
    dropdownOptions: {
        position: 'absolute',
        top: 90,
        left: 0,
        right: 0,
        backgroundColor: "white",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#E0E0E0",
        elevation: 3,
    },
    dropdownOption: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0",
    },
    dropdownOptionText: {
        fontSize: 16,
        color: "#333",
    },
    inputGroupStepAddressLast: {
        paddingBottom: 150,
    },
    addImageContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: colors.red,
        borderStyle: 'dashed',
        borderRadius: 12,
        backgroundColor: 'rgba(255, 23, 68, 0.1)',
        height: 80,
        marginVertical: 10,
    },
    addIcon: {
        width: 60,
        height: 60,
        tintColor: colors.red,
        resizeMode: 'contain',
    },
    imageInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.gray,
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        marginVertical: 10,
    },
    imagePreview: {
        width: 70,
        height: 70,
    },
    removeText: {
        color: colors.red,
        fontWeight: 'bold',
        fontSize: 16,
    },
});