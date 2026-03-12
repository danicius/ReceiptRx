import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
// This is the screen you will show when someone visits the root of your app. You can delete this and create new files in the app directory to create new screens. 
// To learn more, read the docs: https://expo.github.io/router/docs

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <View style={styles.textContainer}>
     <Text style={styles.text}>Your Pill Alarms </Text>
      </View>
      <ScrollView style={styles.scrollView}>
        <View style={styles.alarmContainer}>
          <Text style={styles.mediText}>Pill 1</Text>
          <Text style={styles.alarmTime}>8:00 AM</Text>
        </View>
        <View style={styles.alarmContainer}>
          <Text style={styles.mediText}>Pill 2</Text>
          <Text style={styles.alarmTime}>12:00 PM</Text>
        </View>
        <View style={styles.alarmContainer}>
          <Text style={styles.mediText}>Pill 3</Text>
          <Text style={styles.alarmTime}>4:00 PM</Text>
          <Text style={styles.alarmTime}>6:00 PM</Text>
        </View>
      </ScrollView>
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
    fontSize: 25,
    paddingTop: 20,
    width: "90%",
    alignSelf: "center",
    color: "#fff",
  },
  textContainer: {
    //this is ugly i want it on the left side of the screen but i also want it to be centered vertically, so i will just add some padding to the left and then center it vertically using flexbox
    alignSelf: "flex-start",
    paddingLeft: 20,
    paddingTop: 40,
    paddingBottom: 20,
    
  },
  button: {
    backgroundColor: "#b93636ff",
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },

  scrollView: {
    marginTop: 20,
    width: "100%",
  },
  alarmContainer: {
    backgroundColor: "#b93636ff",
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    width: "90%",
    alignSelf: "center",
  },
  //this is the text that says the name of the medication, i want it to be bigger than the time and also have a different color
  mediText: {
    color: "#fff",
    fontSize: 18,
  },
  alarmText: { 
    color: "#fff",
    fontSize: 14,
    marginTop: 5,
  },
  alarmTime: {
    color: "#fff",
    fontSize: 16,
    marginTop: 5,
   }
});