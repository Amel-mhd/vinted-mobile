import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const API = "https://nonargumentative-hyperexcitably-kate.ngrok-free.dev";

const CONDITIONS = [
  "Neuf avec étiquette",
  "Neuf sans étiquette",
  "Très bon état",
  "Bon état",
  "Satisfaisant",
];

export default function Publish() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("");
  const [brand, setBrand] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      return Alert.alert(
        "Permission refusée",
        "Vous devez autoriser l'accès à vos photos",
      );
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePublish = async () => {
    if (!title || !price) {
      return Alert.alert("Erreur", "Titre et prix sont obligatoires");
    }
    try {
      setLoading(true);
      const user = await AsyncStorage.getItem("user");
      const userData = user ? JSON.parse(user) : null;

      await axios.post(`${API}/offers/publish`, {
        title,
        description,
        price: Number(price),
        condition,
        brand,
        size,
        color,
        owner: userData?._id,
      });
      Alert.alert("Succès", "Annonce publiée !");
      router.replace("/home");
    } catch (err: any) {
      Alert.alert(
        "Erreur",
        err.response?.data?.message || "Publication impossible",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.sectionTitle}>Photo</Text>
        <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.photoPreview} />
          ) : (
            <>
              <Text style={styles.photoIcon}>📷</Text>
              <Text style={styles.photoText}>Ajouter des photos</Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Informations</Text>
        <TextInput
          placeholder="Titre *"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          placeholderTextColor="#aaa"
        />
        <TextInput
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.textarea]}
          multiline
          placeholderTextColor="#aaa"
        />
        <TextInput
          placeholder="Prix *"
          value={price}
          onChangeText={setPrice}
          style={styles.input}
          keyboardType="numeric"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.sectionTitle}>État *</Text>
        <View style={styles.conditionRow}>
          {CONDITIONS.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.chip, condition === c && styles.chipActive]}
              onPress={() => setCondition(c)}
            >
              <Text
                style={[
                  styles.chipText,
                  condition === c && styles.chipTextActive,
                ]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Détails</Text>
        <TextInput
          placeholder="Marque"
          value={brand}
          onChangeText={setBrand}
          style={styles.input}
          placeholderTextColor="#aaa"
        />
        <TextInput
          placeholder="Taille"
          value={size}
          onChangeText={setSize}
          style={styles.input}
          placeholderTextColor="#aaa"
        />
        <TextInput
          placeholder="Couleur"
          value={color}
          onChangeText={setColor}
          style={styles.input}
          placeholderTextColor="#aaa"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handlePublish}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Mettre en vente</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#aaa",
    marginTop: 20,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  photoBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderStyle: "dashed",
    borderRadius: 8,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
    overflow: "hidden",
  },
  photoPreview: { width: "100%", height: 120 },
  photoIcon: { fontSize: 32, marginBottom: 8 },
  photoText: { color: "#aaa", fontSize: 14 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 14,
    fontSize: 15,
    color: "#333",
    marginBottom: 4,
  },
  textarea: { height: 100, textAlignVertical: "top" },
  conditionRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  chipActive: { backgroundColor: "#09B1BA", borderColor: "#09B1BA" },
  chipText: { fontSize: 13, color: "#555" },
  chipTextActive: { color: "#fff", fontWeight: "bold" },
  button: {
    backgroundColor: "#09B1BA",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 32,
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
