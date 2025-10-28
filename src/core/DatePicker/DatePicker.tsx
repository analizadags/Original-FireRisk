import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC, useState } from "react";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { CalendarIcon } from "@src/assets/icons/CalendarIcon";
import { colors } from "@src/theme/colors/colors";
import { formatDate } from "@src/utils/formatDate";
interface DatePickerProp {
  label?: string;
  selectedDate?: Date;
  onSelect: (date: Date) => void;
}
const DatePicker: FC<DatePickerProp> = ({
  label,
  selectedDate = new Date(),
  onSelect,
}) => {
  console.log("🚀 ~ selectedDate:", selectedDate);
  const [isDatePickerVisible, setDatePickerVisibility] = useState<boolean>(
    false
  );

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date: any) => {
    onSelect(date);
    setDatePickerVisibility(false);
  };

  return (
    <View
      style={{
        justifyContent: "flex-end",
        paddingVertical: 12,
        width: "100%",
        rowGap: 8,
      }}
    >
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.dateField} onPress={showDatePicker}>
        <View
          style={{
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <Text>{selectedDate ? formatDate(selectedDate) : "dd/mm/yyyy"}</Text>
        </View>
        <CalendarIcon />
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />
      </View>
    </View>
  );
};
export default DatePicker;

const styles = StyleSheet.create({
  dateField: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
    flexDirection: "row",
    borderColor: colors.light.lightGray,
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 12,
    fontWeight: "regular",
    paddingBottom: 8,
    color: colors.dark.darkGray,
  },
});
