import { View, StyleSheet } from "react-native";

export default function index() {
  return (
    <View style={estilo.container}>Teste</View> 
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1, //prioridade
    backgroundColor: "#000000", //cor de fundo
    alignItems: "center", //alinhamento horizontal  
    justifyContent: "center", //alinhamento vertical
  },
}); 
