import { CalculatePanel } from "@/components/CalculatePanel";
import { Logo } from "@/components/ui/Logo";
import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const moneyButtons = [
  { value: -10 },
  { value: 10 },
  { value: -50 },
  { value: 50 },
  { value: -100 },
  { value: 100 },
  { value: -500 },
  { value: 500 },
];

const powerButtons = [
  { value: -1 },
  { value: 1 },
  { value: -3 },
  { value: 3 },
  { value: -4 },
  { value: 4 },
  { value: -5 },
  { value: 5 },
];

export default function HomeScreen() {
  const [isMuted, setIsMuted] = useState(false);

  return (
    <FlatList
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <View>
          <View style={{ alignItems: "center", marginBottom: 8 }}>
            <Logo />
          </View>
          <View>
            <Text
              style={{
                fontFamily: "Roboto",
                fontSize: 11,
                textAlign: "center",
              }}
            >
              {`Калькулятор для настольной игры\n “Раст на Раст”`}
            </Text>
          </View>
        </View>
      }
      data={[
        { title: "Сила", type: "power", data: powerButtons },
        { title: "Скрап", type: "money", data: moneyButtons },
      ]}
      renderItem={({ item }) => (
        <CalculatePanel
          title={item.title}
          type={item.type as "power" | "money"}
          data={powerButtons}
          isMuteButton={item.type === "power"}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    color: "#F78A2F",
    backgroundColor: "#FFFFF6",
    paddingHorizontal: 50,
    paddingVertical: 16,
    flexDirection: "column",
    gap: 10,
  },
});
