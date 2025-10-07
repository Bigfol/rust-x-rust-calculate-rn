import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

import PixelBorderBox from "../ui/PixelBorder";

type Proprs = {
  title: string;
  customStyles?: StyleProp<ViewStyle>;
  customTextStyles?: StyleProp<TextStyle>;
  onPress?: () => void;
  variant?: "primary" | "secondary";
  positionBorder?: "left" | "right";
};

export function RustButton({
  title,
  onPress,
  customStyles,
  customTextStyles,
  variant = "primary",
  positionBorder = "left",
}: Proprs) {
  return (
    <Pressable
      style={({ pressed }) => [
        pressed
          ? { transform: "translateY(2px)" }
          : { transform: "translateY(0)" },
        styles.buttonConainer,
        customStyles,
        variant === "primary" && styles.buttonPrimaryContainer,
        variant === "secondary" && styles.buttonSecondaryContainer,
      ]}
      onPress={onPress}
    >
      <PixelBorderBox
        height={37}
        width={150}
        position={positionBorder}
        color={variant === "primary" ? "#000" : "#E30000"}
        bg={variant === "secondary" ? "#E30000" : undefined}
      />
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          paddingHorizontal: 10,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={[
            styles.buttonText,
            variant === "primary" && styles.buttonPrimaryText,
            variant === "secondary" && styles.buttonSecondaryText,
            customTextStyles,
          ]}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buttonConainer: {
    height: 37,
    position: "relative",
  },
  buttonText: {
    fontSize: 24,
    fontFamily: "Monobloco",
    textAlign: "center",
  },
  buttonPrimaryContainer: {},
  buttonPrimaryText: {
    color: "black",
  },
  buttonSecondaryText: {
    color: "white",
  },
  buttonSecondaryContainer: {},
});
