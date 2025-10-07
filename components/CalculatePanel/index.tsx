import { RustButton } from "@/components/ui/Button";
import { formatWithZeros } from "@/utils/formatted-value";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAudioPlayer } from "expo-audio";
import LottieView from "lottie-react-native";
import { useEffect, useRef, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import PixelBorderBox from "../ui/PixelBorder";
import { SoundIcon } from "../ui/SoundIcon";

const valueButtonSound = require("../../assets/audio/schelchok-vyiklyucheniya.mp3");
const resetButtonSound = require("../../assets/audio/sbros.mp3");
const gearsAnimation = require("../../assets/animations/gears.json");
const swordAnimation = require("../../assets/animations/sword.json");

type Props = {
  data: { value: number }[];
  title: string;
  type: "money" | "power";
  isMuteButton?: boolean;
  isMuted?: boolean;
  setIsMuted?: (value: boolean) => void;
};

export function CalculatePanel({
  data,
  title,
  type,
  isMuteButton,
  isMuted,
  setIsMuted,
}: Props) {
  const animation = useRef<LottieView>(null);
  const player = useAudioPlayer(valueButtonSound);
  const playerReset = useAudioPlayer(resetButtonSound);
  const [moneyValue, setMoneyValue] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const loadMoney = async () => {
      try {
        const stored = await AsyncStorage.getItem(type);
        if (stored !== null) {
          setMoneyValue(Number(stored));
        }
      } catch (e) {
        console.log("Ошибка загрузки:", e);
      }
    };
    loadMoney();
  }, [type]);

  useEffect(() => {
    const saveMoney = async () => {
      try {
        await AsyncStorage.setItem(type, String(moneyValue));
      } catch (e) {
        console.log("Ошибка сохранения:", e);
      }
    };
    saveMoney();
  }, [moneyValue, type]);

  const handlePlayAnimaton = () => {
    animation.current?.play();
    setIsPlaying(true);
  };

  const playSound = (player: ReturnType<typeof useAudioPlayer>) => {
    if (isMuted) return;

    if (!player.playing) {
      player.play();
    }
    player.seekTo(0);
  };

  const handleResetAnimaton = () => {
    animation.current?.reset();
    setIsPlaying(true);
  };

  const handleButtonPress = (value: number) => {
    if (moneyValue === 0 && value < 0) return;

    if (isPlaying) {
      handleResetAnimaton();
    }

    handlePlayAnimaton();

    setMoneyValue((prev) => {
      if (prev + value < 0) {
        return 0;
      }

      return prev + value;
    });

    playSound(player);
  };

  const resetValue = () => {
    if (moneyValue === 0) return;

    setMoneyValue(0);

    playSound(playerReset);
  };

  const muteSound = () => {
    if (setIsMuted) {
      setIsMuted(!isMuted);
    } else {
      console.warn("setIsMuted function is not provided");
    }
  };

  return (
    <View style={styles.panel}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: -4,
          paddingLeft: 2,
          paddingRight: 10,
        }}
      >
        <Text style={styles.title}>{title}</Text>
        {isMuteButton && (
          <Pressable onPress={muteSound}>
            <SoundIcon isMuted={isMuted} />
          </Pressable>
        )}
      </View>

      <View style={styles.valueContainer}>
        <PixelBorderBox height={47} width={320} position="right" />
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            paddingHorizontal: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <LottieView
            autoPlay={false}
            loop={false}
            ref={animation}
            style={{
              width: 42,
              height: 42,
              marginBottom: -2,
            }}
            speed={2}
            onAnimationFinish={() => {
              setIsPlaying(false);
            }}
            source={type === "money" ? gearsAnimation : swordAnimation}
          />
          <View>
            <Text style={styles.value}>{formatWithZeros(moneyValue)}</Text>
          </View>
        </View>
      </View>

      <FlatList
        numColumns={2}
        data={data}
        contentContainerStyle={{ gap: 10, marginBottom: 10 }}
        columnWrapperStyle={{ gap: 10, marginBottom: 10 }}
        renderItem={({ item }) => (
          <RustButton
            customStyles={{
              flex: 1,
            }}
            onPress={() => handleButtonPress(item.value)}
            title={`${item.value > 0 ? "+" : ""}${item.value}`}
            positionBorder={item.value > 0 ? "left" : "right"}
          />
        )}
      />
      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flex: 1 }} />
        <RustButton
          onPress={resetValue}
          customStyles={{
            flex: 1,
          }}
          customTextStyles={{
            fontFamily: "PixelifySans",
          }}
          title="сброс"
          variant="secondary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: "#FFFFF6",
  },
  value: {
    color: "black",
    fontSize: 32,
    fontFamily: "Monobloco",
    textAlign: "center",
  },
  valueContainer: {
    marginBottom: 10,
    position: "relative",
    height: 47,
  },
  title: {
    color: "black",
    fontSize: 48,
    fontFamily: "PixelifySans",
    textAlign: "left",
  },
});
