import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Modal, StyleSheet, Dimensions, TouchableHighlight } from "react-native";
import { buttonsStyles } from "../../../components/buttons";
import colors from '../../../constants/colors';

import DateTimePicker from '@react-native-community/datetimepicker';



export default function PropostaLocal({popUpLocal, setPopUpLocal}) {
  const [searchLocation, setSearchLocation] = useState("");
  const [date, setDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);

    // estados da data/hora
  const [dia, setDia] = useState("1");
  const [mes, setMes] = useState("1");
  const [ano, setAno] = useState("2025");
  const [hora, setHora] = useState("12");
  const [minuto, setMinuto] = useState("00");

  const horas = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
  const minutos = ["00", "15", "30", "45"];




  return (
    <Modal animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        
        <TouchableOpacity style={styles.fundoPreto} onPress={() => {setPopUpLocal(!popUpLocal)}}/>

        <View style={[styles.modalContent, { position: 'relative' }]} >
          <TouchableOpacity style={styles.closeButton} onPress={() => {setPopUpLocal(!popUpLocal)}}>
            <Text style={styles.closeButtonText}>✖</Text>
          </TouchableOpacity>

          <Text style={styles.title}>ESCOLHA A DATA E{"\n"}LOCAL DA TROCA</Text>

          <View style={styles.mapContainer}>
            <View style={styles.mapPlaceholder}>
              <View style={styles.streetLine1} />
              <View style={styles.streetLine2} />
              <View style={styles.streetLine3} />
              <View style={styles.streetLine4} />
              <View style={[styles.mapMarker, styles.redMarker]} />
              <View style={[styles.mapMarker, styles.blueMarker]} />
              <View style={[styles.mapMarker, styles.greenMarker]} />
            </View>
          </View>

          <View style={styles.searchContainer}>
            <View style={styles.locationIcon}>
              <Text style={styles.locationIconText}>📍</Text>
            </View>
            <TextInput
              style={styles.searchInput}
              placeholder="Pesquise Aqui"
              placeholderTextColor="#999"
              value={searchLocation}
              onChangeText={setSearchLocation}
            />
          </View>
    
          <View style={botoes.botoes}>
            <TouchableHighlight style={botoes.botao} onPress={() => setShowCalendar("date")}>
              <Text>Escolher Data</Text>
            </TouchableHighlight>

            <TouchableHighlight style={botoes.botao} onPress={() => setShowCalendar("time")}>
              <Text>Escolher Hora</Text>
            </TouchableHighlight>
          </View>

          {showCalendar && (
            <DateTimePicker
              value={date}
              mode={showCalendar} // "date" ou "time"
              display="default"
              onChange={(event, selectedDate) => {
                setShowCalendar(false);
                if (selectedDate) {
                  setDate(selectedDate);
                }
              }}
            />
          )}

          <View style={botoes.textos}>
            <Text style={botoes.texto}>Data escolhida: {`${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`}</Text>
            <Text style={botoes.texto}>Hora escolhida: {`${date.getHours()}:${date.getMinutes()}`}</Text>
          </View>


          <TouchableOpacity style={buttonsStyles.longButton} onPress={() => {console.log("Requisição enviada!")}}>
            <Text style={buttonsStyles.longButtonText}>ENVIAR CONVITE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const botoes = StyleSheet.create({
  botoes: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginInline: 20
  },
  botao: {
    padding: 10,
    borderRadius: 10,
    boxShadow: '2px 2px 5px 0.1px #aaa'
  },
  textos: {
    display: 'flex',
    flexDirection: 'collum',
    marginInline: 20
  },
  texto: {
    padding: 5,
    fontFamily: 'arial',
    fontWeight: 'bold',
    fontSize: 18
  }
});

const styles = StyleSheet.create({
    modalOverlay: {
        position: 'relative',
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    fundoPreto: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: '200%',
        height: '100%',
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    modalContent: {
        position: 'relative',
        backgroundColor: "white",
        borderRadius: 24,
        padding: 24,
        width: '100%',
    },
    closeButton: {
        position: "absolute",
        top: 16,
        right: 16,
        zIndex: 1,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
    },
    closeButtonText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        color: "#333",
        marginBottom: 20,
        lineHeight: 24,
    },
    mapContainer: {
        marginBottom: 20,
    },
    mapPlaceholder: {
        height: 180,
        backgroundColor: "#f0f0f0",
        borderRadius: 16,
        position: "relative",
        overflow: "hidden",
    },
    streetLine1: {
        position: "absolute",
        top: 30,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: "#ddd",
    },
    streetLine2: {
        position: "absolute",
        top: 80,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: "#ddd",
    },
    streetLine3: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 60,
        width: 2,
        backgroundColor: "#ddd",
    },
    streetLine4: {
        position: "absolute",
        top: 0,
        bottom: 0,
        right: 80,
        width: 2,
        backgroundColor: "#ddd",
    },
    mapMarker: {
        position: "absolute",
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    redMarker: {
        backgroundColor: "#ef4444",
        top: 40,
        left: 50,
    },
    blueMarker: {
        backgroundColor: "#3b82f6",
        top: 70,
        right: 60,
    },
    greenMarker: {
        backgroundColor: "#10b981",
        bottom: 50,
        left: 80,
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.secondGray,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 20,
    },
    locationIcon: {
        marginRight: 12,
    },
    locationIconText: {
        fontSize: 18,
        color: "#f97316",
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: "#333",
    },
    dateTimeContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.secondGray,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 24,
    },
    calendarIcon: {
        marginRight: 12,
    },
    calendarIconText: {
        fontSize: 18,
        color: "#f97316",
    },
    dateTimeInputs: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    dateInput: {
        fontSize: 16,
        color: "#333",
        fontWeight: "500",
        minWidth: 80,
    },
    dateSeparator: {
        fontSize: 16,
        color: "#000",
        marginHorizontal: 8,
    },
    timeInput: {
        fontSize: 16,
        color: "#333",
        fontWeight: "500",
        minWidth: 50,
    },
    sendButton: {
        backgroundColor: "#ec4899",
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: "center",
    },
    sendButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
})


