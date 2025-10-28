import { Source } from "@d11/react-native-fast-image";
import { useNavigation } from "@react-navigation/native";
import { DownloadReportIcon } from "@src/assets/icons/DownloadReportIcon";
import { PrintReportIcon } from "@src/assets/icons/PrintReportIcon";
import { ViewReportIcon } from "@src/assets/icons/ViewReportIcon";
import { DashboardStackProps } from "@src/navigation/DashboardStack.types";
import { QuestionStackProp } from "@src/navigation/QuestionStack.type";
import { JSX, useCallback } from "react";
interface IActionReport {
  icon: Source;
  label: string;
  onPress: () => void;
}
export const useData = () => {
  const navigation = useNavigation<DashboardStackProps["navigation"]>();
  const { push } = useNavigation<QuestionStackProp["navigation"]>();
  const actionsReportList: IActionReport[] = [
    {
      icon: require("@src/assets/images/viewReport.png"),
      label: "View report",
      onPress: () => {
        push("PdfViewer");
      },
    },
    {
      icon: require("@src/assets/images/printReport.png"),
      label: "Print report",
      onPress: () => {},
    },
    {
      icon: require("@src/assets/images/downloadReport.png"),
      label: "Download report",
      onPress: () => {},
    },
  ];
  const onGoDashboard = useCallback(() => {
    navigation.navigate("DashboardScreen");
  }, []);

  return { actionsReportList, onGoDashboard };
};
