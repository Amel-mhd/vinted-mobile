import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Offer = {
  _id: string;
  product_name: string;
  product_price: number;
  product_pictures: { secure_url: string }[];
};

export default function Home() {
  const router = useRouter();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const fetchOffers = async (query = "", min = "", max = "", sortBy = "") => {
    try {
      setLoading(true);
      const params: any = {};
      if (query) params.title = query;
      if (min) params.priceMin = min;
      if (max) params.priceMax = max;
      if (sortBy) params.sort = sortBy;
      const res = await axios.get(
        "https://lereacteur-vinted-api.herokuapp.com/offers",
        { params },
      );
      setOffers(res.data.offers);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>vinted</Text>
        <TouchableOpacity
          style={styles.profileIcon}
          onPress={() => router.push("/profile")}
        >
          <Text style={styles.profileIconText}>👤</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍  Rechercher des articles"
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={() => fetchOffers(search, priceMin, priceMax, sort)}
          returnKeyType="search"
          placeholderTextColor="#aaa"
        />
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setShowFilters(true)}
        >
          <Text style={styles.filterBtnText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {(priceMin || priceMax || sort) && (
        <View style={styles.activeFilters}>
          <Text style={styles.activeFiltersText}>
            {priceMin ? `min ${priceMin}€ ` : ""}
            {priceMax ? `max ${priceMax}€ ` : ""}
            {sort === "price-asc"
              ? "↑ Prix croissant"
              : sort === "price-desc"
                ? "↓ Prix décroissant"
                : ""}
          </Text>
          <TouchableOpacity
            onPress={() => {
              setPriceMin("");
              setPriceMax("");
              setSort("");
              fetchOffers(search);
            }}
          >
            <Text style={styles.clearFilters}>✕ Effacer</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal visible={showFilters} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Filtrer et trier</Text>

            <Text style={styles.modalLabel}>Prix</Text>
            <TextInput
              placeholder="Prix minimum (€)"
              value={priceMin}
              onChangeText={setPriceMin}
              style={styles.modalInput}
              keyboardType="numeric"
              placeholderTextColor="#aaa"
            />
            <TextInput
              placeholder="Prix maximum (€)"
              value={priceMax}
              onChangeText={setPriceMax}
              style={styles.modalInput}
              keyboardType="numeric"
              placeholderTextColor="#aaa"
            />

            <Text style={styles.modalLabel}>Trier par prix</Text>
            <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
              <TouchableOpacity
                style={[
                  styles.sortBtn,
                  sort === "price-asc" && styles.sortBtnActive,
                ]}
                onPress={() => setSort("price-asc")}
              >
                <Text
                  style={[
                    styles.sortBtnText,
                    sort === "price-asc" && styles.sortBtnTextActive,
                  ]}
                >
                  Prix croissant
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.sortBtn,
                  sort === "price-desc" && styles.sortBtnActive,
                ]}
                onPress={() => setSort("price-desc")}
              >
                <Text
                  style={[
                    styles.sortBtnText,
                    sort === "price-desc" && styles.sortBtnTextActive,
                  ]}
                >
                  Prix décroissant
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.modalBtn}
              onPress={() => {
                fetchOffers(search, priceMin, priceMax, sort);
                setShowFilters(false);
              }}
            >
              <Text style={styles.modalBtnText}>Appliquer</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalCancel}
              onPress={() => setShowFilters(false)}
            >
              <Text style={styles.modalCancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#09B1BA"
          style={{ marginTop: 40 }}
        />
      ) : (
        <FlatList
          data={offers}
          keyExtractor={(item) => item._id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/details/${item._id}`)}
            >
              <Image
                source={{ uri: item.product_pictures[0]?.secure_url }}
                style={styles.image}
              />
              <View style={styles.info}>
                <Text style={styles.price}>{item.product_price} €</Text>
                <Text style={styles.title} numberOfLines={1}>
                  {item.product_name}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>Aucun article trouvé</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#09B1BA",
    letterSpacing: -1,
  },
  profileIcon: { padding: 4 },
  profileIconText: { fontSize: 24 },
  searchRow: {
    flexDirection: "row",
    padding: 10,
    gap: 8,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#333",
  },
  filterBtn: {
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  filterBtnText: { fontSize: 18 },
  activeFilters: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#e8f8f8",
  },
  activeFiltersText: { fontSize: 13, color: "#09B1BA" },
  clearFilters: { fontSize: 13, color: "#09B1BA", fontWeight: "bold" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  modalLabel: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#aaa",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
  },
  sortBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
  },
  sortBtnActive: { backgroundColor: "#09B1BA", borderColor: "#09B1BA" },
  sortBtnText: { fontSize: 13, color: "#555" },
  sortBtnTextActive: { color: "#fff", fontWeight: "bold" },
  modalBtn: {
    backgroundColor: "#09B1BA",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  modalBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  modalCancel: { padding: 16, alignItems: "center" },
  modalCancelText: { color: "#aaa", fontSize: 15 },
  row: { justifyContent: "space-between" },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 10,
  },
  image: { width: "100%", height: 180 },
  info: { padding: 8 },
  price: { fontSize: 15, fontWeight: "bold", color: "#333", marginBottom: 2 },
  title: { fontSize: 13, color: "#666" },
  empty: { textAlign: "center", marginTop: 60, color: "#aaa", fontSize: 16 },
});
