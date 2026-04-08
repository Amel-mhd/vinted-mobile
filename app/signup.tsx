import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const API = "https://nonargumentative-hyperexcitably-kate.ngrok-free.dev";

export default function Signup() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!username || !email || !password) {
      return Alert.alert("Erreur", "Remplissez tous les champs");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Alert.alert("Erreur", "Veuillez entrer un email valide");
    }
    if (password.length < 6) {
      return Alert.alert(
        "Erreur",
        "Le mot de passe doit faire au moins 6 caractères",
      );
    }
    try {
      setLoading(true);
      const res = await axios.post(`${API}/user/signup`, {
        email,
        username,
        password,
      });
      await AsyncStorage.setItem("token", res.data.token);
      router.replace("/home");
    } catch (err: any) {
      Alert.alert(
        "Erreur",
        err.response?.data?.message || "Inscription impossible",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.logo}>vinted</Text>
        <Text style={styles.subtitle}>Crée ton compte gratuitement</Text>

        <TextInput
          placeholder="Nom d'utilisateur"
          value={username}
          onChangeText={setUsername}
          style={styles.input}
          autoCapitalize="none"
          placeholderTextColor="#aaa"
        />
        <TextInput
          placeholder="Adresse e-mail"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#aaa"
        />
        <TextInput
          placeholder="Mot de passe (min. 6 caractères)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          placeholderTextColor="#aaa"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSignup}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>S'inscrire</Text>
          )}
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.orText}>ou</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.loginText}>Se connecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scroll: { padding: 24, justifyContent: "center", flexGrow: 1 },
  logo: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#09B1BA",
    textAlign: "center",
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginBottom: 40,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    padding: 14,
    marginBottom: 12,
    borderRadius: 4,
    fontSize: 15,
    backgroundColor: "#fafafa",
  },
  button: {
    backgroundColor: "#09B1BA",
    padding: 16,
    borderRadius: 4,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 24 },
  line: { flex: 1, height: 1, backgroundColor: "#e0e0e0" },
  orText: { marginHorizontal: 12, color: "#aaa", fontSize: 14 },
  loginButton: {
    borderWidth: 1,
    borderColor: "#09B1BA",
    padding: 16,
    borderRadius: 4,
    alignItems: "center",
  },
  loginText: { color: "#09B1BA", fontWeight: "bold", fontSize: 16 },
});
