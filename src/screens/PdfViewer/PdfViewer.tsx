import {
  StyleSheet,
  View,
} from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import { useAppSelector } from "@src/store/hooks";
import { selectPdfFilePath } from "@src/store/slice/pdfSlice";
import { Dimensions } from "react-native";
import { IconButton } from "react-native-paper";
import { CloseIcon } from "@src/assets/icons/CloseIcon";
import { PrintReportIcon } from "@src/assets/icons/PrintReportIcon";
import { DownloadReportIcon } from "@src/assets/icons/DownloadReportIcon";
import { colors } from "@src/theme/colors/colors";
import { useNavigation } from "@react-navigation/native";
import { AddAssessmentLandingPageProp } from "../../navigation/AddAssessmentStack.types";
import Pdf from "react-native-pdf";

const PdfViewer = () => {
  const filePath = useAppSelector(selectPdfFilePath);
  const { goBack } =
    useNavigation<AddAssessmentLandingPageProp["navigation"]>();
  return (
    <ScreenWrapper topEdge="additive">
       <View style={styles.header}>
          <IconButton icon={CloseIcon} onPress={goBack} />
          <View style={styles.bttnsBlock}>
            <View style={styles.btn}>
              <PrintReportIcon />
            </View>
            <View style={styles.btn}>
              <DownloadReportIcon />
            </View>
          </View>
        </View>
      <Pdf
        source={{ uri: filePath }}
        onLoadComplete={(numberOfPages, filePath) => {
          console.log(`Number of pages: ${numberOfPages}`);
        }}
        onPageChanged={(page, numberOfPages) => {
          console.log(`Current page: ${page}`);
        }}
        onError={(error) => {
          console.log(error);
        }}
        onPressLink={(uri) => {
          console.log(`Link pressed: ${uri}`);
        }}
        style={styles.pdf}
      />
    </ScreenWrapper>
  );
};

export default PdfViewer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary.lightOrange,
    alignContent: "center",
    width: Dimensions.get("window").width,
  },
  pdf: {
    flex: 1,
    alignSelf: "center",
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
  bttnsBlock: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    columnGap: 8,
    paddingRight: 16,
  },
  btn: {
    backgroundColor: colors.secondary.lightOrange,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
  },
  header: {
    paddingBottom: 2,
    marginBottom: 24,
    borderBottomWidth: 6,
    borderBottomColor: colors.secondary.lightOrange,
  },
  pdfContainer: {
    paddingHorizontal: 16,
    backgroundColor: colors.light.white,
    flex: 1,
  },
  pdfFile: {
    width: Dimensions.get("window").width,
    backgroundColor: colors.light.white,
  },
});
