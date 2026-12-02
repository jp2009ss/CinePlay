import { StyleSheet, Text } from "react-native";

export default function Rodape() {
  return <Text style={styles.texto}>CinePlay</Text>;
}

const styles = StyleSheet.create({
  texto: {
    fontSize: 12,
    color: "#ffffff",
    textAlign: "center",
    marginTop: 32,
    marginBottom: 16,
  },
});
