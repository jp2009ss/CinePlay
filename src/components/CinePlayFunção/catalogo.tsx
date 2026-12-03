import { Image, StyleSheet, Text, View } from "react-native";

type ServicoProps = {
  titulo: string;
  image: any;
  descricao: string;
  preco: number;
};

export default function Catalogo({
  titulo,
  image,
  descricao,
  preco,
}: ServicoProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Image source={image} style={styles.imagem} />
      <Text style={styles.descricao}>{descricao}</Text>
      <Text style={styles.preco}>Preço: R$ {preco.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  imagem: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    borderRadius: 8,
    marginBottom: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 8,
  },
  descricao: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 23,
  },
  preco: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#059669",
    marginTop: 8,
  },
});
