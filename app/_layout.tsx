import { Stack } from "expo-router";
// This is the root layout of your app. You should follow this pattern for defining the root layout of your app to ensure that you have the best performance and a great user experience. Read more here: https://expo.github.io/router/docs/routing/restoring-and-preserving-state#root-layouts

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
    
  )
}
