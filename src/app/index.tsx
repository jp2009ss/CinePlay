import { ScrollView, StyleSheet, View } from "react-native";

import Catalogo from "../components/CinePlayFunção/catalogo";
import Rodape from "../components/CinePlayFunção/footer";
import Cabecalho from "../components/CinePlayFunção/head";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Cabecalho />

        <Catalogo
          titulo="A EMPREGADA"
          image={require("@/assets/img/Aempregada.png")}
          descricao="A Empregada (The Housemaid) é um filme de suspense psicológico de 2025 dirigido por Paul Feig, baseado no romance best-seller de Freida McFadden."
          preco={34}
        />

        <Catalogo
          titulo="Código Alarum"
          image={require("@/assets/img/CodigoAlarum.png")}
          descricao="Código Alarum é um filme de ação e suspense de espionagem de 2025, dirigido por Michael Polish, sobre um casal de ex-agentes que vira alvo de agências de inteligência após encontrar um dispositivo com dados ultrassecretos."
          preco={34}
        />

        <Catalogo
          titulo="Esquema de Risco"
          image={require("@/assets/img/EsquemaDeRisco.png")}
          descricao="Esquema de Risco: Operação Fortune (Operation Fortune: Ruse de Guerre) é um filme de ação, comédia e espionagem de 2023 dirigido por Guy Ritchie e estrelado por Jason Statham."
          preco={34}
        />

        <Catalogo
          titulo="X-MEN: O Filme"
          image={require("@/assets/img/X-Men.png")}
          descricao="X-Men: O Filme é um filme de super-herói de 2000, dirigido por Bryan Singer e estrelado por Patrick Stewart e Hugh Jackman. Na trama, os mutantes X-Men enfrentam uma ameaça global enquanto lutam para proteger a humanidade."
          preco={34}
        />

        <Rodape />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1D4ED8",
    padding: 16,
  },

  content: {
    paddingBottom: 24,
  },
});
