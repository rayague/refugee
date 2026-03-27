import { Tabs } from "expo-router";
import { Bell, CheckCircle2, Home, User } from "lucide-react";
import React from "react";
import { Platform, useColorScheme, View } from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDark ? "#000000" : "#ffffff",
          borderTopWidth: 0,
          elevation: 0,
          height: Platform.OS === "ios" ? 88 : 64,
          paddingBottom: Platform.OS === "ios" ? 32 : 8,
          paddingTop: 8,
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
        tabBarActiveTintColor: "#3b82f6",
        tabBarInactiveTintColor: isDark ? "#52525b" : "#a1a1aa",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="mon-profil"
        options={{
          title: "Mon Profil",
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="confirmer-infos"
        options={{
          title: "Confirmer",
          tabBarIcon: ({ color, size }) => (
            <View className="bg-primary w-12 h-12 rounded-full items-center justify-center -mt-8 shadow-lg shadow-primary/30">
              <CheckCircle2 color="white" size={28} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="aide-retour"
        options={{
          title: "Aide Retour",
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: "Alertes",
          tabBarIcon: ({ color, size }) => <Bell color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

