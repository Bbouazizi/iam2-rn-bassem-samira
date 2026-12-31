import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';

const icon = (symbol: string) =>
  function TabIcon() {
    return <Text style={{ fontSize: 18 }}>{symbol}</Text>;
  };

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#1d4ed8' }}>
      <Tabs.Screen name="index" options={{ title: 'Mes échéances', tabBarLabel: 'Échéances', tabBarIcon: icon('📝') }} />
      <Tabs.Screen name="groups" options={{ title: 'Groupes de révision', tabBarLabel: 'Groupes', tabBarIcon: icon('👥') }} />
      <Tabs.Screen name="calendar" options={{ title: 'Jours fériés', tabBarLabel: 'Calendrier', tabBarIcon: icon('📅') }} />
    </Tabs>
  );
}
