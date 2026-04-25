import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#bbb',
        tabBarActiveBackgroundColor: '#E57373',
        tabBarInactiveBackgroundColor: '#fff',
      }}
    >
      <Tabs.Screen
        name="consulta"
        options={{ title: 'consulta' }}
      />
      <Tabs.Screen
        name="reg-estud"
        options={{ title: 'reg. estud' }}
      />
      <Tabs.Screen
        name="reg-nota"
        options={{ title: 'reg. nota' }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    borderTopColor: '#dfdede',
    height: 52,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'lowercase',
    paddingBottom: 4,
  },
});
