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

import { addMyAd, getMyAd, updateMyAd } from "@/api/mockAds";
import { Screen } from "@/components/Screen";
import { ScreenHeader } from "@/components/ScreenHeader";
import { colors } from "@/theme/colors";

// TODO: kasnije lista gradova dolazi sa backenda
const LOCATIONS = ["Banjaluka", "Bijeljina", "Doboj"];

export default function NewAdScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const existing = id ? getMyAd(id) : undefined;
  const [title, setTitle] = useState(existing?.title ?? "");
  const [description, setDescription] = useState(existing?.text ?? "");
  const [locations, setLocations] = useState<string[]>(
    existing?.locations ?? [],
  );
  const [open, setOpen] = useState(false);

  const canSubmit = Boolean(
    title.trim() && description.trim() && locations.length > 0,
  );

  function toggle(location: string) {
    setLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location],
    );
  }

  function handleSubmit() {
    if (!canSubmit) return;
    if (id) {
      updateMyAd(id, {
        title: title.trim(),
        text: description.trim(),
        locations,
      });
    } else {
      addMyAd({ title: title.trim(), text: description.trim(), locations });
    }
    router.back();
  }

  return (
    <Screen padded={false}>
      <ScreenHeader title={id ? "Izmjena oglasa" : "Kreiranje oglasa"} />

      <View style={styles.body}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.label}>Naslov oglasa:</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={[styles.label, { marginTop: 24 }]}>
            Detaljan opis oglasa:
          </Text>
          <TextInput
            style={styles.textarea}
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          <Pressable style={styles.dropdown} onPress={() => setOpen(!open)}>
            <Text style={styles.dropdownText}>Lokacija</Text>
            <Ionicons
              name={open ? "chevron-up" : "chevron-down"}
              size={18}
              color={colors.surface}
            />
          </Pressable>

          {open ? (
            <View style={styles.options}>
              {LOCATIONS.map((location) => {
                const selected = locations.includes(location);
                return (
                  <Pressable
                    key={location}
                    style={styles.option}
                    onPress={() => toggle(location)}
                  >
                    <Ionicons
                      name={selected ? "checkbox" : "square-outline"}
                      size={18}
                      color={selected ? colors.textMuted : colors.placeholder}
                    />
                    <Text
                      style={[
                        styles.optionText,
                        !selected && styles.optionTextMuted,
                      ]}
                    >
                      {location}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : null}
        </ScrollView>

        <Pressable
          style={[styles.submit, !canSubmit && styles.submitDisabled]}
          onPress={handleSubmit}
          disabled={!canSubmit}
        >
          <Ionicons name="checkmark" size={20} color={colors.surface} />
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 90 },
  label: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    paddingHorizontal: 18,
    fontSize: 14,
    color: colors.text,
  },
  textarea: {
    minHeight: 140,
    borderRadius: 24,
    backgroundColor: colors.surface,
    padding: 16,
    fontSize: 14,
    color: colors.text,
  },
  dropdown: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    height: 34,
    borderRadius: 17,
    paddingHorizontal: 16,
    marginTop: 24,
    backgroundColor: colors.primary,
  },
  dropdownText: { fontSize: 13, color: colors.surface },
  options: {
    marginTop: 12,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  option: { flexDirection: "row", alignItems: "center", gap: 10 },
  optionText: { fontSize: 13, color: colors.textMuted },
  optionTextMuted: { color: colors.placeholder },
  submit: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  submitDisabled: { opacity: 0.5 },
});
