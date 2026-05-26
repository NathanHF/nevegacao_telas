import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  Text,
  View,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// ──────────────────────────────────────────────
// TELAS
// ──────────────────────────────────────────────

function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 16 }}>Home Screen</Text>
      <Button
        title="Ir para detalhes"
        onPress={() => navigation.navigate("Details")}
      />
    </View>
  );
}

function DetailsScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 16 }}>Details Screen</Text>
      <Button
        title="Listar filmes"
        onPress={() => navigation.navigate("Movies")}
      />
      <View style={{ marginTop: 8 }}>
        <Button title="Voltar para home" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

function MoviesScreen() {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const getMovies = async () => {
    try {
      const response = await fetch("https://reactnative.dev/movies.json");
      const json = await response.json();
      setData(json.movies);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 16 }}>Lista de Filmes</Text>
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <View style={{ alignItems: "center" }}>
          {data.map((item) => (
            <Text key={item.id} style={{ fontSize: 16, marginVertical: 4 }}>
              {item.title} - {item.releaseYear}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

// ──────────────────────────────────────────────
// NAVEGAÇÃO
// ──────────────────────────────────────────────

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="Movies" component={MoviesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}