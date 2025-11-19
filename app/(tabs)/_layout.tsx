import { TabBarIconProps } from '@/type';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Tabs } from 'expo-router';
import { Text, View } from 'react-native';

const TabBarIcon = ({ focused, icon, title }: TabBarIconProps) => (
  <View style={{ alignItems: 'center', justifyContent: 'center' }}>
    <Ionicons
      name={icon}
      size={24}
      color={focused ? '#007AFF' : '#999'}
    />
    <Text style={{ fontSize: 12, color: focused ? '#007AFF' : '#999' }}>
      {title}
    </Text>
  </View>
);

export default function TabLayout() {
  const isAuthenticated = true;

  if (!isAuthenticated) return <Redirect href="/sign-in" />;

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              focused={focused}
              icon="home"
              title="Home"
            />
          ),
        }}
      />

    </Tabs>
  );
}
