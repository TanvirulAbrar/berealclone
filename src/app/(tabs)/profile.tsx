import {
  Button,
  Column,
  Host,
  ModalBottomSheet,
  Text,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, paddingAll } from "@expo/ui/jetpack-compose/modifiers";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SimpleColorGrid } from "./SimpleColorGrid";

export default function profile() {
  const [open, setOpen] = useState(false);
  const [themeColor, setThemeColor] = useState("#FF0000");
  return (
    <View style={styles.container}>
      <Host matchContents>
        <Button onClick={() => setOpen(!open)}>
          <Text>Profile</Text>
        </Button>
        <SimpleColorGrid onSelect={(color) => setThemeColor(color)} />
        {open && (
          <ModalBottomSheet onDismissRequest={() => setOpen(false)}>
            <Column
              verticalArrangement={{ spacedBy: 10 }}
              modifiers={[fillMaxWidth(), paddingAll(16)]}
            >
              <Text>Sheet Content</Text>
              <Text>Sheet Content</Text>
              <Text>Sheet Content</Text>
            </Column>
          </ModalBottomSheet>
        )}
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
    color: "green",
  },
  image: {
    width: 200,
    height: 200,
  },
});
