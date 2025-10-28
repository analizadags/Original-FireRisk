import { colors } from "@src/theme/colors/colors";
import React, { FC, useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";

type NavigationDotProps = {
  width: number;
  activeTabIndex: number;
};

export const NavigationDot: FC<NavigationDotProps> = ({
  width,
  activeTabIndex,
}) => {
  const startingPos = (width - 5) / 2;
  const dotWidth = useSharedValue(width / 5);
  const dotHeight = useSharedValue(5);
  const translateX = useSharedValue(startingPos);

  const progressStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: translateX.value,
      },
    ],
    width: interpolate(dotWidth.value, [40, 40, 40], [40, 40, 40]),
    height: dotHeight.value,
  }));

  useEffect(() => {
    translateX.value = withTiming(startingPos + activeTabIndex * width, {
      duration: 600,
    });

    dotWidth.value = withSequence(
      withTiming(5, { duration: 300 }),
      withTiming(5, { duration: 300 })
    );

    dotHeight.value = withSequence(
      withTiming(5, { duration: 300 }),
      withTiming(5, { duration: 300 })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTabIndex]);

  return (
    <Animated.View style={styles.dotContainer}>
      <Animated.View style={[progressStyle, styles.dot]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  dotContainer: {
    height: 10,
    alignItems: "center",
    marginBottom: 5,
    width: 10,

    position: "absolute",
  },
  dot: {
    borderRadius: 2.5,
    width: 0,
    backgroundColor: colors.primary.orange,
  },
});
