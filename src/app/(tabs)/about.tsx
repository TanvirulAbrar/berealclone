import { Image } from "expo-image";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function about() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Edit src/app/index.tsx to edit this screen.
      </Text>
      <Image
        source={{
          uri: "https://img.freepik.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
        }}
        style={styles.image}
      />
      <TextInput placeholder="email" />
      {/* <ActivityIndicator size={"target"}/> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "green",
  },
  image: {
    width: 200,
    height: 200,
  },
});
