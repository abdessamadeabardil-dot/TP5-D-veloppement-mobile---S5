import { Tabs } from 'expo-router';
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#123568',
        },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#123568',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          headerTitle: 'CampusActivités',
        }}
      />
      <Tabs.Screen
        name="activites"
        options={{
          title: 'Activités',
          headerTitle: 'Nos activités',
        }}
      />
      <Tabs.Screen
        name="infos"
        options={{
          title: 'Infos',
          headerTitle: 'Informations',
        }}
      />
    </Tabs>
  );
}