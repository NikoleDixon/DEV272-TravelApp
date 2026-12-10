import { useColorMode } from "@/context/ColorMode";
import { colors, fontSize, spacing } from "@/design/themes";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";

type Props = {
  label: string;
  value: string;
  onChange: (date: string) => void;
  error?: string;
  minDate?: string;
};
export default function DatePicker({
  label,
  value,
  onChange,
  error,
  minDate,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.mainText }]}>{label}</Text>
      <Pressable
        onPress={() => setIsOpen(!isOpen)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || "Select a date"}`}
        accessibilityState={{ expanded: isOpen }}
        style={[
          styles.input,
          {
            backgroundColor: theme.elementBackground,
            borderColor: error ? theme.errorTextColor : theme.inputBorder,
            borderWidth: error ? 2 : 1,
          },
        ]}
      >
        <Text
          style={[
            styles.inputText,
            { color: value ? theme.mainText : theme.secondaryText },
          ]}
        >
          {value || "YYYY-MM-DD"}
        </Text>
        <Ionicons name="calendar-outline" size={22} color={theme.mainText} />
      </Pressable>

      {isOpen && (
        <Calendar
          minDate={minDate}
          onDayPress={(day) => {
            onChange(day.dateString);
            setIsOpen(false);
          }}
          markedDates={{
            [value]: { selected: true },
          }}
        />
      )}
      {error && (
        <View style={styles.errorRow} accessibilityLiveRegion="polite">
          <Ionicons
            name="alert-circle-outline"
            size={18}
            color={theme.errorTextColor}
          />
          <Text style={[styles.errorText, { color: theme.errorTextColor }]}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.label,
    fontWeight: "600",
    marginBottom: spacing.xs,
  },
  input: {
    borderRadius: spacing.md,
    minHeight: spacing.xxxl,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  inputText: {
    fontSize: fontSize.label,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  errorText: {
    flex: 1,
    fontSize: fontSize.caption,
  },
});
