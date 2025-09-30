import React from "react";
import { useNavigation } from "@react-navigation/native";
import { ScrollView, View, Text, Image, TouchableOpacity, TextInput, Button, Linking, StyleSheet } from "react-native";

export default function BarraNavegacao() {
  const navigation = useNavigation();

  return (
    <View style={styles.main}>
      <TouchableOpacity onPress={() => navigation.navigate("notification")}> <Image source="../assets/profile.png" style={styles.icones}></Image>        </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>    <Image source="../assets/pessoa1.png" style={styles.icones}></Image>     </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("PerfilA")}>    <Image source="../assets/pessoa2.png" style={styles.icones}></Image>     </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
    height: 30,
    backgroundColor: '#000'
  },
  content: {
    flex: 1,
    paddingBottom: 50, 
  },
});