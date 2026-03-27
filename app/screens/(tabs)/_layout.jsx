
import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0D47A1", // Dark blue
          borderTopColor: "#0D47A1",
          height: 60,
          paddingBottom: 5,
        },
        tabBarActiveTintColor: "#00BCD4", // Cyan accent
        tabBarInactiveTintColor: "#FFFFFF",
        tabBarShowLabel: false,
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="home"
              size={28}
              color={focused ? "#00BCD4" : "#FFFFFF"}
            />
          ),
        }}
      />

      {/* Chatbot */}
      <Tabs.Screen
        name="chatbot"
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="robot"
              size={28}
              color={focused ? "#00BCD4" : "#FFFFFF"}
            />
          ),
        }}
      />

      {/* Library */}
      <Tabs.Screen
        name="library"
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="library"
              size={28}
              color={focused ? "#00BCD4" : "#FFFFFF"}
            />
          ),
        }}
      />

      {/* Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons
              name="account"
              size={28}
              color={focused ? "#00BCD4" : "#FFFFFF"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
