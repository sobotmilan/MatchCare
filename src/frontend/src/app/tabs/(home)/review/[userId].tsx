import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { addReview, mockProfiles, setProfileRelation } from "@/api/mockProfiles";
import { currentUser } from "@/api/mockSession";
import { Screen } from "@/components/Screen";
import { StarRating } from "@/components/StarRating";
import {
  ASSISTANT_CRITERIA,
  PARENT_CRITERIA,
} from "@/constants/reviewCriteria";
import { colors } from "@/theme/colors";

export default function ReviewFormScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const reviewed = mockProfiles.find((p) => p.id === userId);
  const isAssistant = reviewed?.role !== "parent";
  const criteria = isAssistant ? ASSISTANT_CRITERIA : PARENT_CRITERIA;
  const question = isAssistant
    ? "Kako ocjenjujete kvalitet slijedećih aspekata rada asistenta?"
    : "Kako ocjenjujete saradnju s roditeljem u slijedećim aspektima?";

  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comment, setComment] = useState("");

  const allRated = criteria.every((c) => (ratings[c.key] ?? 0) > 0);

  function handleSubmit() {
    if (!allRated || !userId) return;

    addReview(userId, {
      authorName: currentUser.name,
      verified: currentUser.verified,
      text: comment.trim(),
      ratings: criteria.map((c) => ({ label: c.label, value: ratings[c.key] })),
    });
    setProfileRelation(userId, "match"); // TODO: tim odlučuje: "match" ili "none"
    router.back();
  }

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.titleRow}>
          <Ionicons name="star" size={28} color={colors.primary} />
          <Text style={styles.title}>Ostavite recenziju</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.question}>{question}</Text>

          {criteria.map((criterion) => (
            <View key={criterion.key} style={styles.criterion}>
              <Text style={styles.label}>{criterion.label}</Text>
              <StarRating
                value={ratings[criterion.key] ?? 0}
                size={22}
                onChange={(value) =>
                  setRatings((prev) => ({ ...prev, [criterion.key]: value }))
                }
              />
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <TextInput
            style={styles.comment}
            placeholder="Kucajte"
            placeholderTextColor={colors.placeholder}
            value={comment}
            onChangeText={setComment}
            multiline
            textAlignVertical="top"
          />
        </View>

        <Pressable
          style={[styles.button, !allRated && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!allRated}
        >
          <Text style={styles.buttonText}>Pošalji recenziju</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
    gap: 16,
  },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  title: { fontSize: 13, color: colors.textMuted },
  card: { backgroundColor: colors.surface, borderRadius: 24, padding: 16 },
  question: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    lineHeight: 20,
  },
  criterion: { marginTop: 18, gap: 8 },
  label: { fontSize: 13, color: colors.text },
  comment: { minHeight: 110, fontSize: 14, color: colors.text, padding: 0 },
  button: {
    alignSelf: "center",
    marginTop: 24,
    height: 42,
    borderRadius: 21,
    paddingHorizontal: 30,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: colors.surface, fontSize: 14, fontWeight: "600" },
});