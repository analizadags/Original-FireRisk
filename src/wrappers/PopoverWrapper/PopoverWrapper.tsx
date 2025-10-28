import { FC, JSX, PropsWithChildren } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import Popover, { PopoverPlacement } from "react-native-popover-view";

interface PopoverWrapperProp {
  from: () => JSX.Element;
}
const PopoverWrapper: FC<PropsWithChildren<PopoverWrapperProp>> = ({
  children,
  from,
}) => {
  return (
    <Popover
      popoverStyle={styles.popover}
      arrowSize={styles.arrowSize}
      placement={PopoverPlacement.TOP}
      offset={10}
      from={
        <TouchableOpacity style={{ width: "40%" }}>{from()}</TouchableOpacity>
      }
    >
      {children}
    </Popover>
  );
};

export default PopoverWrapper;

const styles = StyleSheet.create({
  popover: { borderRadius: 12, padding: 20, rowGap: 10 },
  arrowSize: { height: 0, width: 0 },
});
