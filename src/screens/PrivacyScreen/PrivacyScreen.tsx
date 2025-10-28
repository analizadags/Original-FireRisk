import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";

const Screen = () => {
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
            subTitle={
              "Lorem ipsum dolor sit amet consectetur. Ornare sed urna arcu eu tincidunt. Amet in lorem sem sed. Arcu pretium quam ultricies arcu. Dui faucibus leo egestas habitant tincidunt. Molestie et nunc elit porttitor tincidunt mollis.\n\nElementum ut ultricies malesuada suspendisse nec a amet sed. Tellus sed ultrices vehicula morbi ut fusce. Nulla eget vitae vivamus in et ut hendrerit. Eu congue arcu pharetra senectus eget lectus posuere. Eget tincidunt risus pharetra quis massa aliquam commodo. Magna eros auctor iaculis at cras.\n\nAliquet viverra aenean ipsum ac libero. Venenatis sodales aliquam arcu tincidunt integer lacus nibh in eget. Mauris dolor tellus id metus duis ipsum vitae. Fermentum ullamcorper arcu nibh viverra diam pulvinar donec ut. Enim dignissim at nulla gravida mattis amet nisi."
            }
          />
          <TitleWithSubtitle
            darkLetter
            title="Sample sub-heading"
            subTitle={
              "Lorem ipsum dolor sit amet consectetur. Lectus urna ipsum nibh lorem pharetra facilisis ullamcorper. Pharetra ut dignissim semper maecenas nibh malesuada purus augue sed. Libero facilisi placerat porttitor sapien feugiat posuere feugiat.\n\nAmet elit dolor vulputate suspendisse urna cursus. Ac congue massa consectetur ultricies. Tortor mauris etiam malesuada amet ipsum. Aliquet imperdiet et risus enim massa. Nunc aliquet et integer sem posuere adipiscing egestas mauris. Sed et viverra netus scelerisque ultrices quam. Id volutpat ac pulvinar lobortis lorem eget congue pulvinar. Id eu neque in feugiat sapien sapien lectus.\n\nFeugiat euismod vel ut neque sodales. Volutpat et adipiscing amet nunc consectetur tortor ullamcorper. Magna massa in aenean nunc in. Ut at leo amet mattis odio pharetra aliquam congue. Blandit dolor tempor amet risus quis. Pulvinar nulla nunc pretium elit etiam semper nunc mollis. Mauris nibh velit nunc convallis neque nullam. Arcu risus amet libero volutpat ut. Placerat faucibus viverra arcu neque venenatis blandit imperdiet. Tristique platea in volutpat faucibus sodales sed. Ac habitant morbi sit in eu rutrum iaculis.Amet commodo a justo pharetra ut tellus facilisis varius arcu. Scelerisque amet porttitor in a gravida ut eget in tellus. Imperdiet enim a nibh sit ut. Nullam dolor gravida euismod feugiat ornare rutrum ipsum. Odio phasellus consectetur interdum amet. Congue vitae id turpis ultrices tincidunt aliquam. Nibh eget purus donec in varius est tempus vulputate tristique. Id lectus adipiscing."
            }
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default Screen;

const styles = StyleSheet.create({});
