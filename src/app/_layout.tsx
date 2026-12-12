import { Stack } from 'expo-router';
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="services/[id]"
        options={{ title: 'Détail du service' }}
      />
    </Stack>
  );
}
