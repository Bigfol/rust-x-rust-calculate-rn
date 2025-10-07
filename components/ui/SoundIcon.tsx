import Svg, { Path, Rect } from "react-native-svg";

export function SoundIcon({ isMuted }: { isMuted?: boolean }) {
  return isMuted ? (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <Path d="M1 8.85451H4.81818V22.7527H1V8.85451Z" fill="black" />
      <Path d="M15 11.2133H16.9091V21.1406H15V11.2133Z" fill="black" />
      <Path
        d="M6.38462 8.95636L12.1119 3H14.021V28.8109H12.1119L6.38462 22.8545V8.95636Z"
        fill="black"
      />
      <Rect
        x="30"
        y="20.4809"
        width="2.14836"
        height="13.9643"
        transform="rotate(135 30 20.4809)"
        fill="black"
      />
      <Rect
        x="20.1257"
        y="22"
        width="2.14836"
        height="13.9643"
        transform="rotate(-135 20.1257 22)"
        fill="black"
      />
    </Svg>
  ) : (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <Path d="M20 7H22.1538V9H20V7Z" fill="black" />
      <Path d="M24.1539 5H26.3077V7H24.1539V5Z" fill="black" />
      <Path d="M22 3H24.1538L24.1539 5H22V3Z" fill="black" />
      <Path d="M20 22H22.1538V24H20V22Z" fill="black" />
      <Path d="M24.1539 24H26.3077V26H24.1539V24Z" fill="black" />
      <Path d="M22 26H24.1539L24.1538 28H22V26Z" fill="black" />
      <Path d="M22.1538 9H24.3077V22H22.1538V9Z" fill="black" />
      <Path d="M26.3077 7H28.4615V24H26.3077V7Z" fill="black" />
      <Path d="M1 8.97451H4.81818V22.8727H1V8.97451Z" fill="black" />
      <Path d="M15 11.3333H16.9091V21.2606H15V11.3333Z" fill="black" />
      <Path
        d="M6.38462 9.07636L12.1119 3.12H14.021V28.9309H12.1119L6.38462 22.9745V9.07636Z"
        fill="black"
      />
    </Svg>
  );
}
