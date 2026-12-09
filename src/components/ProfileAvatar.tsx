// Profile picture: tap it to pick one of 16 avatars.

import { useAuth } from "@/context/AuthContext";
import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import { supabase } from "@/lib/supabase";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

// Avatar list (DiceBear)
// Each "seed" word always makes the same picture
// 8 landscapes + 8 marbles = 16 avatars
const LANDSCAPE_SEEDS = [
  "Duncan",
  "Isaac",
  "Cedric",
  "Emil",
  "Bram",
  "Eden",
  "Ava",
  "Rocco",
];

const MARBLE_SEEDS = [
  "Diana",
  "Ilaria",
  "Cora",
  "Eli",
  "Boris",
  "Ethan",
  "Alma",
  "Ronan",
];

// Builds the web link for one avatar.
const makeAvatarUrl = (style: string, seed: string, options = "") =>
  `https://api.dicebear.com/11.x/${style}/png?seed=${seed}&size=192${options}`;

// Extra settings for the marbles only. Each one starts with &
// noseProbability=0 means "0% chance of a nose".
const MARBLE_PRESET =
  "&tags=mood:positive&eyesVariant=happy,dots,wide,wink&sphereColor=ffc93c,ff9a6b,ff8fae&tintColor=fff3d6";

// Join both groups into one list.
const AVATAR_LIST = [
  ...LANDSCAPE_SEEDS.map((seed) => ({
    url: makeAvatarUrl("landscape", seed),
    label: `Landscape ${seed}`,
  })),
  ...MARBLE_SEEDS.map((seed) => ({
    url: makeAvatarUrl("marbles", seed, MARBLE_PRESET),
    label: `Marble ${seed}`,
  })),
];

export default function ProfileAvatar() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const { user, refreshUser } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // The link to the picture is saved on the user's account.
  // If they have not picked one yet, use the first landscape.
  const avatarUrl: string =
    user?.user_metadata?.avatar_url ?? AVATAR_LIST[0].url;

  const handlePickAvatar = async (url: string) => {
    setMenuOpen(false);
    setErrorMessage("");
    setSaving(true);

    try {
      const { error } = await supabase.auth.updateUser({
        data: { avatar_url: url },
      });
      if (error) throw error;
      await refreshUser();
    } catch {
      setErrorMessage("Could not update picture. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={() => setMenuOpen(true)}
        disabled={saving}
        accessibilityRole="button"
        accessibilityLabel="Change profile picture"
        accessibilityState={{ busy: saving, disabled: saving }}
      >
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: theme.placeholderBackground,
              borderColor: theme.inputBorder,
            },
          ]}
        >
          {saving ? (
            <ActivityIndicator color={theme.mainText} />
          ) : (
            <Image
              source={{ uri: avatarUrl }}
              style={styles.fill}
              contentFit="cover"
            />
          )}
        </View>
        {/* Small pencil badge so users know they can tap */}
        <View style={[styles.badge, { backgroundColor: theme.btnBackground }]}>
          <Ionicons name="pencil" size={14} color={theme.elementBackground} />
        </View>
      </Pressable>

      {errorMessage !== "" && (
        <Text
          style={[styles.errorText, { color: theme.errorTextColor }]}
          accessibilityRole="alert"
        >
          {errorMessage}
        </Text>
      )}

      {/* The menu that slides up from the bottom */}
      <Modal
        visible={menuOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setMenuOpen(false)}
      >
        <View style={styles.overlay}>
          <View
            style={[styles.sheet, { backgroundColor: theme.elementBackground }]}
          >
            <ScrollView contentContainerStyle={styles.sheetContent}>
              <Text style={[styles.title, { color: theme.mainText }]}>
                Choose an avatar
              </Text>

              <View style={styles.grid}>
                {AVATAR_LIST.map((item) => (
                  <Pressable
                    key={item.url}
                    onPress={() => handlePickAvatar(item.url)}
                    accessibilityRole="button"
                    accessibilityLabel={item.label}
                    accessibilityState={{ selected: item.url === avatarUrl }}
                    style={[
                      styles.option,
                      {
                        borderColor:
                          item.url === avatarUrl
                            ? theme.highlightColor
                            : "transparent",
                      },
                    ]}
                  >
                    <Image source={{ uri: item.url }} style={styles.fill} />
                  </Pressable>
                ))}
              </View>

              <Pressable
                onPress={() => setMenuOpen(false)}
                accessibilityRole="button"
                style={styles.cancelButton}
              >
                <Text
                  style={[
                    styles.cancelText,
                    {
                      color: theme.mainText,
                      backgroundColor: theme.background,
                    },
                  ]}
                >
                  Cancel
                </Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    maxWidth: spacing.xxxxxxl,
  },
  avatar: {
    width: spacing.xxxxl,
    height: spacing.xxxxl,
    borderRadius: spacing.lg,
    borderWidth: 1,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  fill: {
    width: "100%",
    height: "100%",
  },
  badge: {
    position: "absolute",
    right: -10,
    bottom: -10,
    width: spacing.xl,
    height: spacing.xl,
    borderRadius: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: fontSize.caption,
    marginTop: spacing.xs,
    textAlign: "center",
  },

  // Menu
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  sheet: {
    maxHeight: "80%",
    borderTopLeftRadius: spacing.lg,
    borderTopRightRadius: spacing.lg,
  },
  sheetContent: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    fontSize: fontSize.sectionTitle,
    fontFamily: fontFamily.title,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.md,
  },
  option: {
    width: spacing.xxxxl,
    height: spacing.xxxxl,
    borderRadius: spacing.lg,
    borderWidth: 3,
    overflow: "hidden",
  },
  cancelButton: {
    minHeight: spacing.xxxxl,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: {
    fontSize: fontSize.body,
    fontFamily: fontFamily.roovia,
    fontWeight: "600",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: spacing.lg,
  },
});
