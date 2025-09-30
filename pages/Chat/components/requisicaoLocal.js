import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native"
import colors from '../../../constants/colors';

const { width } = Dimensions.get("window")

export default function RequisicaoLocal({ date, time, local, enviou, logado, onAccept, onReschedule}) {
    const handleAccept = () => {
        console.log("Proposta aceita")
        if (onAccept) onAccept()
    }

    const handleReschedule = () => {
        console.log("Solicitando remarcação")
        if (onReschedule) onReschedule()
    }

    return (
        <View style={styles.container}>
            <View style={styles.proposalCard}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.closeButton} onPress={() => {setPopUpProposta(!popUpProposta)}}>
                    <Text style={styles.closeButtonText}>✖</Text>
                    </TouchableOpacity>
                    
                    <Text style={styles.headerText}>{local}</Text>
                </View>

                {/*Mapa*/}
                <View style={styles.mapContainer}>
                    <View style={styles.mapPlaceholder}>
                        {/* simulando linhas de ruas*/}
                        <View style={styles.streetLine1} />
                        <View style={styles.streetLine2} />
                        <View style={styles.streetLine3} />
                        <View style={styles.streetLine4} />
                        <View style={styles.streetLine5} />

                        {/* mapa marcador */}
                        <View style={[styles.mapMarker, styles.redMarker]} />
                        <View style={[styles.mapMarker, styles.blueMarker]} />
                        <View style={[styles.mapMarker, styles.greenMarker]} />
                        <View style={[styles.mapMarker, styles.orangeMarker]} />
                    </View>
                </View>

                {/*dia e hora */}
                <View style={styles.dateTimeSection}>
                    <Text style={styles.dateText}>Dia: {date}</Text>
                    <Text style={styles.timeText}>Hora: {time}</Text>
                </View>
            </View>

            {/* botoes */}
            {enviou == logado ? (
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
                        <Text style={styles.acceptButtonText}>ACEITAR</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.rescheduleButton} onPress={handleReschedule}>
                        <Text style={styles.rescheduleButtonText}>REMARCAR</Text>
                    </TouchableOpacity>
                </View> 
            )
            : (
                <View><Text>Aguarde o outro usuário</Text></View>
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        backgroundColor: '#fff',
        alignItems: "center",
        paddingHorizontal: 20,
        alignItems: "center",
        paddingHorizontal: 20,
        zIndex:2,
    },
    proposalCard: {
        backgroundColor: colors.red,
        borderRadius: 16,
        width: width * 0.85,
        maxWidth: 320,
        overflow: "hidden",
        marginBottom: 16,
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
    },
    headerText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "right",
    },
    mapContainer: {
        paddingHorizontal: 16,
        paddingBottom: 12,
    },
    mapPlaceholder: {
        height: 140,
        backgroundColor: "#f8f9fa",
        borderRadius: 12,
        position: "relative",
        overflow: "hidden",
    },
    streetLine1: {
        position: "absolute",
        top: 25,
        left: 0,
        right: 0,
        height: 1.5,
        backgroundColor: "#ddd",
    },
    streetLine2: {
        position: "absolute",
        top: 60,
        left: 0,
        right: 0,
        height: 1.5,
        backgroundColor: "#ddd",
    },
    streetLine3: {
        position: "absolute",
        top: 95,
        left: 0,
        right: 0,
        height: 1.5,
        backgroundColor: "#ddd",
    },
    streetLine4: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 45,
        width: 1.5,
        backgroundColor: "#ddd",
    },
    streetLine5: {
        position: "absolute",
        top: 0,
        bottom: 0,
        right: 60,
        width: 1.5,
        backgroundColor: "#ddd",
    },
    mapMarker: {
        position: "absolute",
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    redMarker: {
        backgroundColor: "#ef4444",
        top: 35,
        left: 40,
    },
    blueMarker: {
        backgroundColor: "#3b82f6",
        top: 50,
        right: 70,
    },
    greenMarker: {
        backgroundColor: "#10b981",
        bottom: 45,
        left: 60,
    },
    orangeMarker: {
        backgroundColor: "#f97316",
        top: 70,
        left: 80,
    },
    dateTimeSection: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    dateText: {
        color: "white",
        fontSize: 14,
        fontWeight: "500",
    },
    timeText: {
        color: "white",
        fontSize: 14,
        fontWeight: "500",
    },
    buttonsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: width * 0.85,
        maxWidth: 320,
        gap: 12,
    },
    acceptButton: {
        flex: 1,
        borderWidth: 2,
        borderColor: colors.red,
        borderRadius: 10,
        paddingVertical: 5,
        alignItems: "center",
        backgroundColor: "transparent",
    },
    acceptButtonText: {
        color: colors.red,
        fontSize: 14,
        fontWeight: "bold",
    },
    rescheduleButton: {
        flex: 1,
        borderWidth: 2,
        borderColor: colors.red,
        borderRadius: 10,
        paddingVertical: 5,
        alignItems: "center",
        backgroundColor: "transparent",
    },
    rescheduleButtonText: {
        color: colors.red,
        fontSize: 14,
        fontWeight: "bold",
    },
})


