//This I will make later once I make the rest of the app, this is gonna be shown when you first open the app, and then you can click a button to go to the main part of the app. I will make it look nice later, but for now it's just a placeholder.
//This is like a mini introduction to the app, and it will show some cool features of the app, and then you can click a button to go to the main part of the app. I will make it look nice later, but for now it's just a placeholder.
import { StyleSheet, Text, View } from "react-native";

// This is the screen you will show when someone visits the root of your app. You can delete this and create new files in the app directory to create new screens. 
// To learn more, read the docs: https://expo.github.io/router/docs

export default function Onboarding() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.text}>Welcome to the app!</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d39742ff",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text:{
    fontSize: 20,
      color: "#fff",  
  },
});