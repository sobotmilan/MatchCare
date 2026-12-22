import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { ComponentProps, useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { mockMyAds, removeMyAd, type Ad } from "@/api/mockAds";
import { currentUser } from "@/api/mockSession";
import { AdCard } from "@/components/AdCard";
import { Avatar } from "@/components/Avatar";
import { Screen } from "@/components/Screen";
import { colors } from "@/theme/colors";

type IconName = ComponentProps<typeof Ionicons>["name"];

function MenuRow({
  icon,
  label,
  badge,
  onPress,
}: {
  icon: IconName;
  label: string;
  badge?: number;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.menuRow} onPress={onPress}>
      <View>
        <Ionicons name={icon} size={26} color={colors.placeholder} />
        {badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
    </Pressable>
  );
}

export default function ProfileScreen() {
  const [myAds, setMyAds] = useState([...mockMyAds]);

  useFocusEffect(
    useCallback(() => {
      setMyAds([...mockMyAds]);
    }, []),
  );

  const roleLabel = currentUser.role === "parent" ? "Roditelj" : "Asistent";

  const ads: Ad[] = myAds.map((ad) => ({
    ...ad,
    authorName: currentUser.name,
    role: currentUser.role,
    city: currentUser.city,
    verified: currentUser.verified,
  }));

  function confirmDelete(id: string) {
    Alert.alert(
      "Brisanje oglasa",
      "Da li ste sigurni da želite da obrišete oglas?",
      [
        { text: "Otkaži", style: "cancel" },
        {
          text: "Obriši",
          style: "destructive",
          onPress: () => {
            removeMyAd(id);
            setMyAds([...mockMyAds]);
          },
        },
      ],
    );
  }

  return (
    <Screen padded={false}>
      <View style={styles.top}>
        <Text style={styles.screenTitle}>Profil</Text>

        <View style={styles.userRow}>
          <Avatar name={currentUser.name} size={52} />
          <View style={styles.userText}>
            <Text style={styles.userName}>{currentUser.name}</Text>
            <Text style={styles.userSubtitle}>
              {roleLabel} · {currentUser.city}
            </Text>
          </View>
          <Pressable onPress={() => router.push("/tabs/settings")} hitSlop={10}>
            <Ionicons name="settings" size={30} color={colors.primary} />
          </Pressable>
        </View>

        <MenuRow
          icon="person-add-outline"
          label="Lista matcheva"
          onPress={() => router.push("/tabs/matches")}
        />
        <MenuRow
          icon="star"
          label="Pristigle recenzije"
          badge={currentUser.unreadReviews}
          onPress={() => router.push("/tabs/received-reviews")}
        />
      </View>

      <FlatList
        data={ads}
        keyExtractor={(ad) => ad.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        renderItem={({ item }) => (
          <AdCard
            ad={item}
            actions={
              <View style={styles.actions}>
                <Pressable
                  style={styles.action}
                  onPress={() =>
                    router.push({
                      pathname: "/tabs/ad/new",
                      params: { id: item.id },
                    })
                  }
                  hitSlop={8}
                >
                  <Ionicons
                    name="create-outline"
                    size={16}
                    color={colors.placeholder}
                  />
                  <Text style={styles.actionText}>Izmijeni</Text>
                </Pressable>
                <Pressable
                  style={styles.action}
                  onPress={() => confirmDelete(item.id)}
                  hitSlop={8}
                >
                  <Ionicons
                    name="close-circle"
                    size={16}
                    color={colors.placeholder}
                  />
                  <Text style={styles.actionText}>Brisanje</Text>
                </Pressable>
              </View>
            }
          />
        )}
      />

      <Pressable
        style={styles.create}
        onPress={() => router.push("/tabs/ad/new")}
      >
        <View style={styles.createButton}>
          <Ionicons name="add" size={30} color={colors.surface} />
        </View>
        <Text style={styles.createLabel}>Kreiraj oglas</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
  },
  screenTitle: { fontSize: 16, color: colors.textMuted, marginBottom: 14 },
  userRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  userText: { flex: 1, marginLeft: 12 },
  userName: { fontSize: 18, fontWeight: "600", color: colors.text },
  userSubtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 8,
  },
  menuLabel: { fontSize: 14, color: colors.text },
  badge: {
    position: "absolute",
    top: -3,
    right: -5,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: colors.surface, fontSize: 9, fontWeight: "700" },
  list: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  actions: { flexDirection: "row", gap: 16 },
  action: { flexDirection: "row", alignItems: "center", gap: 4 },
  actionText: { fontSize: 13, color: colors.placeholder },
  create: { alignItems: "center", gap: 6, paddingVertical: 14 },
  createButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  createLabel: { fontSize: 12, color: colors.textMuted },
});
