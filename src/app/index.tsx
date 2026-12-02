import { ScrollView, View } from "react-native";

import Catalogo from "../components/CinePlayFunção/catalogo";
import Rodape from "../components/CinePlayFunção/footer";
import Cabecalho from "../components/CinePlayFunção/head";

export default function HomeScrean() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Cabecalho />

        <Catalogo
          titulo="A EMPREGADA"
          image={require("../assets/images/AEmpregada.jpg")}
          descricao="A Empregada (The Housemaid) é um filme de suspense psicológico de 2025 dirigido por Paul Feig,
baseado no romance best-seller de Freida McFadden."
          preco={34}
        />

        <Catalogo
          titulo="Codigo Alarum"
          image={require("../assets/images/CodigoAlarum.jpg")}
          descricao="Código Alarum é um filme de ação e suspense de espionagem de 2025, dirigido por Michael Polish,
sobre um casal de ex-agentes que vira alvo de agências de inteligência após encontrar um dispositivo com dados ultrassecretos."
          preco={34}
        />

        <Catalogo
          titulo="Esquema de Risco"
          image={require("../assets/images/EsquemaRisco.jpg")}
          descricao="Esquema de Risco: Operação Fortune (Operation Fortune: Ruse de Guerre) é um filme de ação, comédia e espionagem de 2023 dirigido por Guy Ritchie e estrelado por Jason Statham. Na trama,
 o espião Orson Fortune e sua equipe recrutam o astro de Hollywood Danny Francesco para infiltrar-se e impedir a venda de uma tecnologia de armamento mortal nas mãos do bilionário traficante de armas Greg"
          preco={34}
        />

        <Catalogo
          titulo="X-MEN: O Filme"
          image={require("../assets/images/XMEN.jpg")}
          descricao="X-Men: O Filme é um filme de super-herói de 2023, dirigido por Bryan Singer e estrelado por Patrick Stewart, Hugh Jackman, e outros. Na trama,
 os mutantes X-Men enfrentam uma ameaça global enquanto lutam para proteger a humanidade."
          preco={34}
        />

        <Rodape />
      </ScrollView>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundImage: "linear-gradient(to bottom, #1D4ED8, #3B82F6)",
    padding: 16,
  },
};
