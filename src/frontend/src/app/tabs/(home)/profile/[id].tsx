import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { ComponentProps, useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import {
  mockProfiles,
  setProfileRelation,
  type Relation,
} from "@/api/mockProfiles";
import { Avatar } from "@/components/Avatar";
import { BackButton } from "@/components/BackButton";
import { ReviewCard } from "@/components/ReviewCard";
import { Screen } from "@/components/Screen";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { colors } from "@/theme/colors";

type IconName = ComponentProps<typeof Ionicons>["name"];

function Action({
  icon,
  label,
  color,
  onPress,
  disabled,
}: {
  icon: IconName;
  label: string;
  color: string;
  onPress?: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable style={styles.action} onPress={onPress} disabled={disabled}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={[styles.actionLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

export default function ProfileDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const profile = mockProfiles.find((p) => p.id === id);
  const [relation, setRelation] = useState<Relation>(
    profile?.relation ?? "none",
  );

  const [, forceRender] = useState(0);
  useFocusEffect(
    useCallback(() => {
      const current = mockProfiles.find((p) => p.id === id);
      if (current) setRelation(current.relation);
    }, [id]),
  );

  if (!profile) {
    return (
      <Screen>
        <BackButton />
        <Text style={{ marginTop: 20 }}>Profil nije pronađen.</Text>
      </Screen>
    );
  }

  function changeRelation(next: Relation) {
  setRelation(next);
  setProfileRelation(id, next);
}

  const roleLabel = profile.role === "parent" ? "Roditelj" : "Asistent";

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <BackButton />

        <View style={styles.card}>
          <View style={styles.header}>
            <Avatar name={profile.name} size={52} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{profile.name}</Text>
                {profile.verified ? <VerifiedBadge /> : null}
              </View>
              <Text style={styles.subtitle}>
                {roleLabel} · {profile.city}
              </Text>
            </View>
          </View>

          <View style={styles.actions}>
            {relation === "none" && (
              <Action
                icon="person-add-outline"
                label="Zahtjev za match"
                color={colors.success}
                onPress={() => changeRelation("requested")}
              />
            )}
            {relation === "requested" && (
              <Action
                icon="time-outline"
                label="Zahtjev poslan"
                color={colors.textMuted}
                disabled
              />
            )}
            {relation === "match" && (
              <>
                <Action
                  icon="person-add-outline"
                  label="Saradnja"
                  color={colors.success}
                  onPress={() => changeRelation("collaborationRequested")}
                />
                <Action
                  icon="person-add-outline"
                  label="Završi match"
                  color={colors.danger}
                  onPress={() => changeRelation("none")}
                />
              </>
            )}
            {relation === "collaborationRequested" && (
              <>
                <Action
                  icon="time-outline"
                  label="Saradnja poslana"
                  color={colors.textMuted}
                  disabled
                />
                <Action
                  icon="person-add-outline"
                  label="Završi match"
                  color={colors.danger}
                  onPress={() => changeRelation("none")}
                />
              </>
            )}
            {relation === "collaboration" && (
              <>
                <Action
                  icon="person-add-outline"
                  label="Završi saradnju"
                  color={colors.danger}
                  onPress={() =>
                    router.push({
                      pathname: "/tabs/review/[userId]",
                      params: { userId: profile.id },
                    })
                  }
                />
                <Action
                  icon="chatbubble-ellipses-outline"
                  label="Poruke"
                  color={colors.success}
                  onPress={() =>
                    router.push({
                      pathname: "/tabs/chat/[id]",
                      params: { id: profile.id },
                    })
                  }
                />
              </>
            )}
            <Action
              icon="warning-outline"
              label="Prijavi profil"
              color={colors.placeholder}
            />
          </View>
        </View>

        {(relation === "none" || relation === "requested") && profile.adText ? (
          <View style={styles.adCard}>
            <Text style={styles.adText}>{profile.adText}</Text>
          </View>
        ) : null}

        <View style={styles.reviewsHeader}>
          <Ionicons name="star" size={26} color={colors.primary} />
          <Text style={styles.reviewsTitle}>Recenzije</Text>
        </View>

        <View style={{ gap: 16 }}>
          {profile.reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 16 },
  card: { backgroundColor: colors.surface, borderRadius: 24, padding: 16 },
  header: { flexDirection: "row", alignItems: "center" },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  name: { fontSize: 18, fontWeight: "600", color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    paddingHorizontal: 4,
  },
  action: { alignItems: "center", gap: 4 },
  actionLabel: { fontSize: 12 },
  adCard: { backgroundColor: colors.surface, borderRadius: 20, padding: 16 },
  adText: { fontSize: 13, color: colors.text, lineHeight: 19 },
  reviewsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  reviewsTitle: { fontSize: 13, color: colors.textMuted },
});
