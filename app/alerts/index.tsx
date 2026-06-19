// 1. Importamos Alert de react-native
import ThemedButton from "@/presentation/shared/ThemedButton";
import ThemedView from "@/presentation/shared/ThemedView";
import { Alert } from "react-native";

// 2. Función para la alerta de 2 botones
const createTwoButtonAlert = () =>
  Alert.alert("Alarma", "Posponer Alarma", [
    {
      text: "Cancel",
      onPress: () => console.log("Cancel Pressed"),
      style: "cancel",
    },
    { text: "OK", onPress: () => console.log("OK Pressed") },
  ]);

// 3. Función para la alerta de 3 botones
const createThreeButtonAlert = () =>
  Alert.alert("Alarma", "Posponer Alarma", [
    {
      text: "Ask me later",
      onPress: () => console.log("Ask me later pressed"),
    },
    {
      text: "Cancel",
      onPress: () => console.log("Cancel Pressed"),
      style: "destructive", // Se verá rojo en iOS
    },
    { text: "OK", onPress: () => console.log("OK Pressed") },
  ]);

const AlertsScreen = () => {
  return (
    // 4. Usamos nuestro contenedor con margen
    <ThemedView margin className="flex-1 ">
      
      {/* 5. Usamos nuestros botones tematizados para invocar las alertas */}
      <ThemedButton className="mb-5" onPress={createTwoButtonAlert}>
        2-Button Alert
      </ThemedButton>
      
      <ThemedButton  onPress={createThreeButtonAlert}>
        3-Button Alert
      </ThemedButton>

    </ThemedView>
  );
};

export default AlertsScreen;