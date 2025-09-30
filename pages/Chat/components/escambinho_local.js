import { View, Text, StyleSheet, Image } from "react-native"
import colors from '../../../constants/colors';

const Escambinho = ({
    message = 'Local Marcado!! Parabéns pelo escambo!!!\nDetalhes disponíveis em "Seus Escambos".\nAvaliações já podem ser feitas no perfil do parceiro!!',
}) => {
    return (
        <View style={styles.container}>
            {/* Mascote foto */}
            <View style={styles.mascotContainer}>

                <Image source={require('../../../assets/escamboHead.png')}  style={styles.mascotImage} resizeMode="contain" />

            </View>

            <View style={styles.speechBubbleContainer}>
                <View style={styles.speechBubble}>
                    <Text style={styles.speechText}>{message}</Text>
                </View>
                <View style={styles.speechTail} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "flex-start",
        paddingHorizontal: 16,
        paddingVertical: 20,
    },
    mascotContainer: {
        marginRight: 12,
        marginTop: 8,
    },
    mascotImage: {
        width: 60,
        height: 60,
    },
    placeholderMascot: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#f0f0f0",
        justifyContent: "center",
        alignItems: "center",
    },
    placeholderText: {
        fontSize: 24,
    },
    speechBubbleContainer: {
        flex: 1,
        position: "relative",
    },
    speechBubble: {
        backgroundColor: colors.blue,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 14,
        maxWidth: "100%",
    },
    speechText: {
        color: "white",
        fontSize: 14,
        fontWeight: "500",
        lineHeight: 20,
    },
    speechTail: {
        position: "absolute",
        left: -8,
        top: 20,
        width: 0,
        height: 0,
        borderTopWidth: 8,
        borderTopColor: "transparent",
        borderBottomWidth: 8,
        borderBottomColor: "transparent",
        borderRightWidth: 12,
        borderRightColor: colors.blue,
    },
})

export default Escambinho
