import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getMessages, sendMessage } from "@/api/mockChats";
import { mockProfiles } from "@/api/mockProfiles";
import { Avatar } from "@/components/Avatar";
import { BackButton } from "@/components/BackButton";
import { Screen } from "@/components/Screen";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { colors } from "@/theme/colors";

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const profile = mockProfiles.find((p) => p.id === id);
  const [messages, setMessages] = useState(() => getMessages(id));
  const [draft, setDraft] = useState("");

  if (!profile) {
    return (
      <Screen>
        <BackButton />
        <Text style={{ marginTop: 20 }}>Razgovor nije pronađen.</Text>
      </Screen>
    );
  }

  // razgovor je moguć samo dok traje saradnja
  const canSend = profile.relation === "collaboration";

  function handleSend() {
    const text = draft.trim();
    if (!text) return;
    sendMessage(id, text);
    setMessages(getMessages(id));
    setDraft("");
  }

  return (
    <Screen padded={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={insets.top}
      >
        <View style={styles.header}>
          <BackButton />
          <Avatar name={profile.name} size={40} />
          <Text style={styles.name}>{profile.name}</Text>
          {profile.verified ? <VerifiedBadge /> : null}
        </View>

        <FlatList
          data={[...messages].reverse()}
          inverted
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          renderItem={({ item }) => (
            <View
              style={[styles.bubble, item.fromMe ? styles.mine : styles.theirs]}
            >
              <Text style={styles.bubbleText}>{item.text}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          )}
        />

        {canSend ? (
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={draft}
              onChangeText={setDraft}
              placeholder="Napišite poruku"
              placeholderTextColor={colors.placeholder}
              multiline
            />
            <Pressable style={styles.send} onPress={handleSend}>
              <Ionicons name="send" size={18} color={colors.surface} />
            </Pressable>
          </View>
        ) : (
          <Text style={styles.locked}>
            Razgovor je moguć samo dok traje saradnja.
          </Text>
        )}
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.surface,
  },
  name: { fontSize: 16, fontWeight: "600", color: colors.text },
  list: { padding: 16 },
  bubble: {
    maxWidth: "78%",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  mine: { alignSelf: "flex-end", backgroundColor: colors.primary },
  theirs: { alignSelf: "flex-start", backgroundColor: colors.surface },
  bubbleText: { fontSize: 14, color: colors.text },
  time: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
    alignSelf: "flex-end",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    padding: 12,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    borderRadius: 20,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
  },
  send: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  locked: {
    textAlign: "center",
    padding: 16,
    fontSize: 12,
    color: colors.textMuted,
    backgroundColor: colors.surface,
  },
});
