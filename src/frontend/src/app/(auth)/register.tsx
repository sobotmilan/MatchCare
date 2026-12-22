import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Logo } from "@/components/Logo";
import { PillInput } from "@/components/PillInput";
import { Screen } from "@/components/Screen";
import { colors } from "@/theme/colors";
import { currentUser } from "@/api/mockSession";

type Role = "parent" | "assistant";

export default function RegisterScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    firstName: firstName.trim() ? "" : "Unesite ime",
    lastName: lastName.trim() ? "" : "Unesite prezime",
    email: /^\S+@\S+\.\S+$/.test(email.trim()) ? "" : "Unesite ispravan email",
    password:
      password.length >= 8 ? "" : "Lozinka mora imati najmanje 8 znakova",
    confirm: confirm === password ? "" : "Lozinke se ne poklapaju",
    role: role ? "" : "Izaberite vrstu naloga",
  };
  const hasErrors = Object.values(errors).some(Boolean);

  function handleRegister() {
    setSubmitted(true);
    if (hasErrors) return;
    if (role) currentUser.role = role;
    currentUser.name = `${firstName.trim()} ${lastName.trim()}`;
    // Kasnije: poziv na backend, pa ekran za unos koda iz emaila
    router.replace({ pathname: '/verify-email', params: { email: email.trim() } });
  }

  const show = (key: keyof typeof errors) => (submitted ? errors[key] : "");

  return (
    <Screen padded={false}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          style={styles.back}
          onPress={() => router.back()}
          hitSlop={12}
        >
          <Ionicons
            name="arrow-undo-outline"
            size={26}
            color={colors.textMuted}
          />
        </Pressable>

        <Logo size={36} />

        <View style={styles.form}>
          <View style={styles.roles}>
            <RoleOption
              label="Roditelj"
              selected={role === "parent"}
              onPress={() => setRole("parent")}
            />
            <RoleOption
              label="Asistent"
              selected={role === "assistant"}
              onPress={() => setRole("assistant")}
            />
          </View>
          {show("role") ? (
            <Text style={styles.roleError}>{show("role")}</Text>
          ) : null}

          <PillInput
            placeholder="Ime"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
            error={show("firstName")}
          />
          <PillInput
            placeholder="Prezime"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
            error={show("lastName")}
          />
          <PillInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoComplete="email"
            error={show("email")}
          />
          <PillInput
            placeholder="Lozinka"
            value={password}
            onChangeText={setPassword}
            secure
            error={show("password")}
          />
          <PillInput
            placeholder="Potvrdite lozinku"
            value={confirm}
            onChangeText={setConfirm}
            secure
            error={show("confirm")}
          />

          <Pressable style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Registrujte se</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}

function RoleOption({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.role, selected && styles.roleSelected]}
    >
      <Text style={[styles.roleText, selected && styles.roleTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 16, paddingHorizontal: 40, paddingBottom: 40 },
  back: { alignSelf: "flex-start", marginBottom: 24 },
  form: { marginTop: 36 },
  roles: { flexDirection: "row", gap: 12, marginBottom: 14 },
  role: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  roleSelected: { backgroundColor: colors.primary },
  roleText: { fontSize: 15, color: colors.textMuted },
  roleTextSelected: { color: colors.surface, fontWeight: "600" },
  roleError: {
    color: colors.danger,
    fontSize: 12,
    marginLeft: 20,
    marginBottom: 10,
  },
  button: {
    alignSelf: "center",
    marginTop: 18,
    height: 42,
    borderRadius: 21,
    paddingHorizontal: 30,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: colors.surface, fontSize: 14, fontWeight: "600" },
});
