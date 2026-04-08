import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Offer = {
  _id: string;
  product_name: string;
  product_description: string;
  product_price: number;
  product_pictures: { secure_url: string }[];
  product_details: { [key: string]: string }[];
  owner: { account: { username: string; avatar?: { secure_url: string } } };
};

export default function Details() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [offer, setOffer] = useState<Offer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const res = await axios.get(
          `https://lereacteur-vinted-api.herokuapp.com/offer/${id}`,
        );
        setOffer(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOffer();
  }, [id]);

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="#09B1BA"
        style={{ flex: 1, marginTop: 60 }}
      />
    );
  }

  if (!offer) return null;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: offer.product_pictures[0]?.secure_url }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.body}>
        <Text style={styles.price}>{offer.product_price} €</Text>
        <Text style={styles.title}>{offer.product_name}</Text>
        <Text style={styles.description}>{offer.product_description}</Text>

        {offer.product_details.length > 0 && (
          <View style={styles.detailsBox}>
            {offer.product_details.map((detail, index) => {
              const key = Object.keys(detail)[0];
              const value = detail[key];
              return (
                <View key={index} style={styles.detailRow}>
                  <Text style={styles.detailKey}>{key}</Text>
                  <Text style={styles.detailValue}>{value}</Text>
                </View>
              );
            })}
          </View>
        )}

        <View style={styles.ownerRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {offer.owner.account.username[0].toUpperCase()}
            </Text>
          </View>
          <Text style={styles.ownerName}>{offer.owner.account.username}</Text>
        </View>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>
            Acheter • {offer.product_price} €
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  image: { width: "100%", height: 400 },
  body: { padding: 16 },
  price: { fontSize: 26, fontWeight: "bold", color: "#333", marginBottom: 6 },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 10, color: "#333" },
  description: {
    fontSize: 14,
    color: "#888",
    lineHeight: 22,
    marginBottom: 16,
  },
  detailsBox: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  detailKey: { color: "#888", fontSize: 14 },
  detailValue: { fontWeight: "600", fontSize: 14, color: "#333" },
  ownerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 24,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#09B1BA",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  ownerName: { fontSize: 15, fontWeight: "600", color: "#333" },
  buyButton: {
    backgroundColor: "#09B1BA",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buyButtonText: { color: "#fff", fontWeight: "bold", fontSize: 17 },
});
