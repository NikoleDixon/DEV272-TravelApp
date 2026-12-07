import { Calendar } from "react-native-calendars";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useColorMode } from "@/context/ColorMode";
import { colors, fontSize, spacing } from "@/design/themes";
import Ionicons from "@expo/vector-icons/Ionicons";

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
    <View style={{ marginBottom: spacing.lg }}>
      <Text
        style={{
          color: theme.mainText,
          fontSize: fontSize.label,
          fontWeight: "600",
          marginBottom: spacing.xs,
        }}
      >
        {label}
      </Text>
      <Pressable
        onPress={() => setIsOpen(!isOpen)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || "Select a date"}`}
        accessibilityState={{ expanded: isOpen }}
        style={{
          backgroundColor: theme.elementBackground,
          borderColor: error ? theme.errorTextColor : theme.inputBorder,
          borderWidth: error ? 2 : 1,
          borderRadius: 12,
          minHeight: 48,
          paddingHorizontal: spacing.md,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            color: value ? theme.mainText : theme.secondaryText,
            fontSize: fontSize.label,
          }}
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
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.sm,
            marginTop: spacing.sm,
          }}
          accessibilityLiveRegion="polite"
        >
          <Ionicons
            name="alert-circle-outline"
            size={18}
            color={theme.errorTextColor}
          />
          <Text
            style={{
              flex: 1,
              color: theme.errorTextColor,
              fontSize: fontSize.caption,
            }}
          >
            {error}
          </Text>
        </View>
      )}
    </View>
  );
}
