import React from "react";
import { ScrollView, View, Text, Image, TouchableOpacity, TextInput, Button, Linking, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

import { useNavigation } from "@react-navigation/native";


export default function Home() {
  const categories = [
    { label: "Limpeza doméstica", url: "https://example.com", color: "#1ab6d1", image: require("../../assets/broom.png") },
    { label: "Suporte Técnico", url: "https://example.com", color: "#4226e2", image: require("../../assets/cpu.png") },
    { label: "Pedreiro", url: "https://example.com", color: "#d6960a", image: require("../../assets/hammer.png") },
  ];

  const navigation = useNavigation();

  const openLink = (url) => Linking.openURL(url);

  return (
    <ScrollView style={styles.container}>
      {/* Barra de busca */}
      <View style={styles.searchBar}>
        <Icon name="search" size={24} color="gray" />
        <TextInput placeholder="Pesquisar..." style={{ flex: 1, marginLeft: 8 }} />
        <TouchableOpacity onPress={() => navigation.navigate("notification")}>
          <Icon name="settings" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Categorias Populares</Text>
      <View style={styles.wrap}>
        {categories.map((cat, i) => (
          <TouchableOpacity  key={i} style={[styles.categoryBtn, { backgroundColor: cat.color }]} onPress={() => navigation.navigate("acessibilidade")}>
            <Image source={cat.image} style={{ width: 32, height: 32 }} />
            <Text style={styles.categoryLabel}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 16
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center"
  },
  categoryBtn: {
    width: 120,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    margin: 8
  },
  categoryLabel: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center"
  },
});