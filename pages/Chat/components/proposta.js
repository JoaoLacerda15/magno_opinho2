import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Modal,
} from "react-native";
import { buttonsStyles } from "../../../components/buttons";

const Proposta = ({
  requiredItem = {
    title: "Nintendo, Console, Switch Oled + Super Mario Bros. Wonder + 12 Meses Assinatura Nintendo Sw...",
    description:
      "Mergulhe na diversão com o Nintendo Switch OLED + Super Mario Bros. Wonder + 12 Meses Assinatura Nintendo Switch Online! O console apresenta uma tela OLED vibrante de 7 polegadas...",
    condition: "Ótimo",
  },
  proposalItem = {
    title: "Nintendo, Console, Switch Oled + Super Mario Bros. Wonder + 12 Meses Assinatura Nintendo Sw...",
    description:
      "Mergulhe na diversão com o Nintendo Switch OLED + Super Mario Bros. Wonder + 12 Meses Assinatura Nintendo Switch Online! O console apresenta uma tela OLED vibrante de 7 polegadas...",
    condition: "Ótimo",
  },
  cashBack = "R$00,00",
  onEditProposal,
  onContinue,
  visible,
  onClose = () => {}, 
}) => {
  const [cashBackInput, setCashBackInput] = useState(cashBack);

  const getConditionStyle = (condition = "") => {
    switch (condition.toLowerCase()) {
      case "ótimo":
        return styles.conditionGood;
      case "regular":
        return styles.conditionAverage;
      case "irregular":
        return styles.conditionBad;
      default:
        return styles.conditionGood;
    }
  };

  const ItemCard = ({ item = {}, showEdit = false }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemHeader}>
        <View style={[styles.conditionTag, getConditionStyle(item.condition)]}>
          <Text style={styles.conditionText}>{item.condition}</Text>
        </View>
        {showEdit && (
          <TouchableOpacity onPress={onEditProposal} style={styles.editButton}>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemDescription}>{item.description}</Text>
    </View>
  );

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
       
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>✖</Text>
          </TouchableOpacity>

          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Item do seu parceiro</Text>
              <ItemCard item={requiredItem} />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Seu item</Text>
              <ItemCard item={proposalItem} showEdit={true} />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Volta quanto?</Text>
              <TextInput
                style={styles.cashBackInput}
                value={cashBackInput}
                onChangeText={setCashBackInput}
                placeholder="R$00,00"
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity
              style={buttonsStyles.longButton}
              onPress={() => {
                onContinue?.(cashBackInput); 
                onClose?.(); 
              }}
            >
              <Text style={buttonsStyles.longButtonText}>CONTINUAR</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  popup: {
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    maxHeight: "90%",
    elevation: 5,
    overflow: "hidden",
    position: "relative",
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
  content: {
    padding: 16,
    paddingTop: 48,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  itemCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  conditionTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  conditionGood: {
    backgroundColor: "#29B129",
  },
  conditionAverage: {
    backgroundColor: "#fb923c",
  },
  conditionBad: {
    backgroundColor: "#ef4444",
  },
  conditionText: {
    color: "black",
    fontSize: 12,
    fontWeight: "600",
  },
  editButton: {
    padding: 4,
  },
  editIcon: {
    fontSize: 16,
    color: "#666",
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  itemDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  cashBackInput: {
    backgroundColor: "white",
    fontSize: 20,
    padding: 12,
    borderRadius: 10,
    borderColor: "#ccc",
    borderWidth: 1,
  },
});

export default Proposta;
