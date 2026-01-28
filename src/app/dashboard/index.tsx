import { Button } from "@/components/Button";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { styles } from "./styles";

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
