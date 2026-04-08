import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const API = "https://nonargumentative-hyperexcitably-kate.ngrok-free.dev";

type Offer = {
  _id: string;
  title: string;
  price: number;
};

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem("user");
        if (stored) {
          const userData = JSON.parse(stored);
          setUser(userData);
          const res = await axios.get(`${API}/offers/myoffers/${userData._id}`);
          setOffers(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.clear();
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.account?.username?.[0]?.toUpperCase() || "?"}
          </Text>
        </View>
        <Text style={styles.username}>
          {user?.account?.username || "Mon profil"}
        </Text>
        <Text style={styles.email}>{user?.email || ""}</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push("/publish")}
        >
          <Text style={styles.menuItemText}>🛍 Vendre un article</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <View style={styles.separator} />
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>📦 Mes achats</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <View style={styles.separator} />
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>❤️ Mes favoris</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Mes annonces ({offers.length})</Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#09B1BA"
          style={{ marginTop: 20 }}
        />
      ) : offers.length === 0 ? (
        <Text style={styles.empty}>Vous n'avez pas encore d'annonces</Text>
      ) : (
        <FlatList
          data={offers}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.offerRow}>
              <View style={styles.offerInfo}>
                <Text style={styles.offerTitle}>{item.title}</Text>
                <Text style={styles.offerPrice}>{item.price} €</Text>
              </View>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  header: {
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#09B1BA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 32 },
  username: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  email: { fontSize: 14, color: "#aaa" },
  menu: {
    backgroundColor: "#fff",
    marginTop: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  menuItemText: { fontSize: 15, color: "#333" },
  arrow: { fontSize: 20, color: "#aaa" },
  separator: { height: 1, backgroundColor: "#eee", marginLeft: 16 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#333",
    margin: 16,
  },
  offerRow: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 8,
    padding: 14,
  },
  offerInfo: { flex: 1 },
  offerTitle: { fontSize: 15, fontWeight: "600", color: "#333" },
  offerPrice: { fontSize: 14, color: "#09B1BA", marginTop: 4 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 20 },
  logoutBtn: {
    margin: 20,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  logoutText: { color: "#888", fontWeight: "bold", fontSize: 15 },
});
