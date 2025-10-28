import { Dimensions, StyleSheet, Text, View, ViewStyle } from "react-native";
import React, { FC, PropsWithChildren, useEffect } from "react";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { colors } from "@src/theme/colors/colors";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const MAX_TRANSLATE_Y = SCREEN_HEIGHT / 1.6;
const MIN_TRANSLATE_Y = SCREEN_HEIGHT / 2.2;
interface GestureModalWrapperProp {
  topEdge?: number;
  shadowOpacity?: ViewStyle["shadowOpacity"];
}

const GestureModalWrapper: FC<PropsWithChildren<GestureModalWrapperProp>> = ({
  topEdge = 3.6,
  shadowOpacity = 0.9,
  children,
}) => {
  const translateY = useSharedValue(0);
  const context = useSharedValue({ y: 0 });

  const gesture = Gesture.Pan()
    .onStart((e) => {
      context.value = { y: translateY.value };
    })
    .onUpdate((e) => {
      translateY.value = e.translationY + context.value.y;
      translateY.value = Math.max(translateY.value, -MAX_TRANSLATE_Y);
    })
    .onEnd((e) => {
      if (translateY.value > MIN_TRANSLATE_Y) {
        translateY.value = withSpring(SCREEN_HEIGHT / 4.2);
      }
      if (translateY.value < -MIN_TRANSLATE_Y) {
        translateY.value = withSpring(-MAX_TRANSLATE_Y);
      }
    }).activateAfterLongPress(100)

  /**
   * Animated style for the bottom sheet
   */
  const reanimatedBottomStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  /**
   * Scrolls to a specific destination
   * @param {number} destination - The destination to scroll to
   */
  const scrollTo = (destination: any) => {
    "worklet";
    translateY.value = withSpring(destination, { damping: 50 });
  };

  useEffect(() => {
    // Initial scroll to show the bottom sheet partially
  }, []);
  return (
    <GestureDetector touchAction="none" gesture={gesture}>
      <Animated.View
        style={[
          styles.bottomsheet_container,
          reanimatedBottomStyle,
          {
            height: Dimensions.get("window").height * 2,
            top: SCREEN_HEIGHT / topEdge,
            shadowOpacity,
          },
        ]}
      >
        {children}
      </Animated.View>
    </GestureDetector>
  );
};

export default GestureModalWrapper;

const styles = StyleSheet.create({
  bottomsheet_container: {
    width: "100%",
    height: SCREEN_HEIGHT,
    backgroundColor: colors.light.white,
    position: "absolute",
    zIndex: 12000,
    borderRadius: 25,
    padding: 20,
    paddingHorizontal: 10,
    shadowColor: colors.dark.black,
    shadowOffset: { width: 0, height: 1.2 },
    shadowRadius: 16,
  },
  line: {
    width: 75,
    height: 4,
    backgroundColor: "white",
    borderRadius: 20,
    alignSelf: "center",
    marginVertical: 10,
  },
});
