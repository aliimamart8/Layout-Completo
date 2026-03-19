import { View, Text } from "react-native";
import styles from "../css/perfilStyle";

export default function Cafe() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela de Café</Text>
      <Text style={styles.texto}>Essa é a aba de café.</Text>
    </View>
  );
}