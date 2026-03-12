import { Link } from "expo-router";
import { Text, View, StyleSheet, ScrollView } from "react-native";
// This is the screen you will show when someone visits the root of your app. You can delete this and create new files in the app directory to create new screens. 
// To learn more, read the docs: https://expo.github.io/router/docs

//List of pills/medications that they scroll, 
export default function Index() {

  return (
   //This is the main, i am not sure what to put here yet, but i will probably put some sort of dashboard or something that shows the user their medication schedule and maybe some other stuff, but for now it's just a placeholder.
    <View
      style={styles.container}
    >
      <Text style={styles.text}>Your Pill Box</Text>
     <ScrollView style={styles.scrollView}>
            <View style={styles.pillContainer}>
              <Text style={styles.mediText}>Pill 1</Text>
            </View>
            <View style={styles.pillContainer}>
              <Text style={styles.mediText}>Pill 2</Text>
            </View>
            <View style={styles.pillContainer}>
              <Text style={styles.mediText}>Pill 3</Text>
            </View>
          </ScrollView>

    </View>

    

  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d39742ff",
    flex: 1,
    //how do i make it so that the text is at the top of the screen but also centered horizontally, i will just add some padding to the top and then center it horizontally using flexbox
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 40,
   
  },
  text:{
    fontSize: 25,
    paddingTop: 20,
    width: "90%",
    alignSelf: "center",
    color: "#fff",
  },
    pillContainer: {
    backgroundColor: "#b93636ff",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  mediText: {
    color: "#fff",
    fontSize: 18,
  },
  scrollView: {
    width: "90%",
  }
});