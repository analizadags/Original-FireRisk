import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";

const TermsScreen = () => {
  return (
    <ScreenWrapper topEdge="additive">
      <TopNavBar
        text=""
        textBold=""
        visibleBackBtn
        backgroundColor={colors.light.white}
        hiddenBottomBorder
      />
      <ScrollView>
        <View
          style={{ flex: 1, justifyContent: "flex-start", paddingBottom: 80 }}
        >
          <TitleWithSubtitle
            darkLetter
            title="Sample Terms and Conditions ('Terms')"
            subTitle={`Our Terms and Conditions were last updated on July 10th, 2024.\n\nPlease read these terms and conditions carefully before using Our Service. `}
          />
          <TitleWithSubtitle
            darkLetter
            label="INTERPRETATION"
            title="Interpretation and Definitions"
            subTitle={`Our Terms and Conditions were last updated on July 10th, 2024.\n\nPlease read these terms and conditions carefully before using Our Service. `}
          />
          <TitleWithSubtitle
            darkLetter
            label="DEFINITIONS"
            subTitle={`For the purposes of these Terms and Conditions:`}
          />
          <Text style={{ paddingHorizontal: 25, fontSize: 12 }}>
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “Affiliate”
            </Text>{" "}
            means an entity that controls, is controlled by or is under common
            control with a party, where "control" means ownership of 50% or more
            of the shares, equity interest or other securities entitled to vote
            for election of directors or other managing authority. “Account”
            means a unique account created for You to access our Service or
            parts of our Service.{"\n"}
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “Company”
            </Text>
            (referred to as either "the Company", "We", "Us" or "Our" in this
            Agreement) refers to [COMPANY_INFORMATION].{"\n"}
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “Country”
            </Text>{" "}
            refers to [COMPANY_COUNTRY]. “Content” refers to content such as
            text, images, or other information that can be posted, uploaded,
            linked to or otherwise made available by You, regardless of the form
            of that content.{"\n"}
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “Device”
            </Text>{" "}
            means any device that can access the Service such as a computer, a
            cell phone or a digital tablet. “Feedback” means feedback,
            innovations or suggestions sent by You regarding the attributes,
            performance or features of our Service. “Service” refers to the
            Website.{"\n"}
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “Terms and Conditions”
            </Text>{" "}
            (also referred as "Terms") mean these Terms and Conditions that form
            the entire agreement between You and the Company regarding the use
            of the Service.
            {"\n"}
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “Third-party Social Media Service”
            </Text>{" "}
            means any services or content (including data, information, products
            or services) provided by a third-party that may be displayed,
            included or made available by the Service.{"\n"}
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “Website”
            </Text>{" "}
            refers to [WEBSITE_NAME], accessible from [WEBSITE_URL]{"\n"}
            <Text style={{ fontWeight: "bold", lineHeight: 20 }}>
              “You”
            </Text>{" "}
            means the individual accessing or using the Service, or the company,
            or other legal entity on behalf of which such individual is
            accessing or using the Service, as applicable.`
          </Text>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default TermsScreen;

const styles = StyleSheet.create({});
