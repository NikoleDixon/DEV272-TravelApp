import { useColorMode } from "@/context/ColorMode";
import { colors, fontSize, spacing } from "@/design/themes";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { Tabs } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function TabLayout() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  return (
    <Tabs>
      {/* Explore Tab/Home Screen */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Explore",
          headerTitle: () => (
            <View style={styles.headerContainer}>
              <Image
                source={require("@/assets/images/roovialogo.svg")}
                style={styles.logo}
                tintColor={theme.btnBackground}
              />
              <Text style={[styles.appName, { color: theme.mainText }]}>
                Roovia
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
          headerTitleStyle: { color: theme.mainText },
          headerStyle: { backgroundColor: theme.elementBackground },
          tabBarActiveTintColor: theme.background,
          tabBarActiveBackgroundColor: theme.activeTabColor,
          tabBarInactiveBackgroundColor: theme.elementBackground,
          tabBarInactiveTintColor: theme.secondaryText,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Bucket List Tab */}
      <Tabs.Screen
        name="bucketList"
        options={{
          title: "Bucket List",
          headerTitle: () => (
            <View style={styles.headerContainer}>
              <Image
                source={require("@/assets/images/roovialogo.svg")}
                style={styles.logo}
                tintColor={theme.btnBackground}
              />
              <Text style={[styles.appName, { color: theme.mainText }]}>
                Roovia
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
          headerTitleStyle: { color: theme.mainText },
          headerStyle: { backgroundColor: theme.elementBackground },
          tabBarActiveTintColor: theme.background,
          tabBarActiveBackgroundColor: theme.activeTabColor,
          tabBarInactiveBackgroundColor: theme.elementBackground,
          tabBarInactiveTintColor: theme.secondaryText,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Plan Tab */}
      <Tabs.Screen
        name="plan"
        options={{
          title: "Plan",
          headerTitle: () => (
            <View style={styles.headerContainer}>
              <Image
                source={require("@/assets/images/roovialogo.svg")}
                style={styles.logo}
                tintColor={theme.btnBackground}
              />
              <Text style={[styles.appName, { color: theme.mainText }]}>
                Roovia
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
          headerTitleStyle: { color: theme.mainText },
          headerStyle: { backgroundColor: theme.elementBackground },
          tabBarActiveTintColor: theme.background,
          tabBarActiveBackgroundColor: theme.activeTabColor,
          tabBarInactiveBackgroundColor: theme.elementBackground,
          tabBarInactiveTintColor: theme.secondaryText,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Profile Tab */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerTitle: () => (
            <View style={styles.headerContainer}>
              <Image
                source={require("@/assets/images/roovialogo.svg")}
                style={styles.logo}
                tintColor={theme.btnBackground}
              />
              <Text style={[styles.appName, { color: theme.mainText }]}>
                Roovia
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
          headerTitleStyle: { color: theme.mainText },
          headerStyle: { backgroundColor: theme.elementBackground },
          tabBarActiveTintColor: theme.background,
          tabBarActiveBackgroundColor: theme.activeTabColor,
          tabBarInactiveBackgroundColor: theme.elementBackground,
          tabBarInactiveTintColor: theme.secondaryText,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

// Styles that stay the same in light and dark mode
const styles = StyleSheet.create({
  // The row that holds the logo and app name
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: spacing.xxl,
    height: spacing.xxl,
  },
  appName: {
    fontSize: fontSize.caption,
    fontWeight: "600",
    padding: spacing.md,
  },
});
