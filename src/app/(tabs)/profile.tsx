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

export default function profile() {
  const [open, setOpen] = useState(false);
  const [themeColor, setThemeColor] = useState("#FF0000");
  return (
    <View style={styles.container}>
      {/* Visual Indicator of the selected color */}
      <View style={[styles.preview, { backgroundColor: themeColor }]} />

      <Host matchContents>
        <Button onClick={() => setOpen(true)}>
          <Text>Change Profile Color</Text>
        </Button>

        {open && (
          <ModalBottomSheet onDismissRequest={() => setOpen(false)}>
            <Column
              verticalArrangement={{ spacedBy: 20 }}
              modifiers={[fillMaxWidth(), paddingAll(24)]}
            >
              <Text>Pick a Theme Color</Text>

              <Button onClick={() => setOpen(false)}>
                <Text>Cancel</Text>
              </Button>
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
  preview: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#eee",
  },
});
