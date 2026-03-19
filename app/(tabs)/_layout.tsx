import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
        headerShown: true,
        tabBarActiveTintColor: '#a2c3f9', 
        tabBarInactiveTintColor: '#a2c3f9', 
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Início",
            tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color={color} />,
            tabBarBadge:3,
         }}
      />
      <Tabs.Screen
        name="cafe"
        options={{ 
            title: "Café",
            tabBarIcon: ({ color }) => <AntDesign name="coffee" size={24} color={color} />,
            tabBarBadge:3,
         }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Perfil", 
            tabBarIcon: ({ color }) => <AntDesign name="user" size={24} color={color} />
        }}
      />
    </Tabs>
  );
}