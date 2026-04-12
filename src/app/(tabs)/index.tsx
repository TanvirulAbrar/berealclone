import { Button, Host, Text as NativeText } from "@expo/ui/jetpack-compose";
import { Image } from "expo-image";
import { Link, router } from "expo-router";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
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
      <Link href={"/about"}> go to about </Link>
      <Host matchContents>
        <Button onClick={() => router.push("/about")}>
          <NativeText> nav </NativeText>
        </Button>
      </Host>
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
    color: "red",
  },
  image: {
    width: 200,
    height: 200,
  },
});
