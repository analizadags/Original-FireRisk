import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useCallback, useEffect } from "react";
import { colors } from "@src/theme/colors/colors";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { ImageIcon } from "@src/assets/icons/ImageIcon";
import {
  ImageLibraryOptions,
  launchImageLibrary,
  OptionsCommon,
} from "react-native-image-picker";
interface PhotoPremisesProp {
  selectedPhoto?: string | number | ImageSourcePropType;
  onSelect: (photo: any) => void;
}
const PhotoPremises: FC<PhotoPremisesProp> = ({ selectedPhoto, onSelect }) => {
  const [response, setResponse] = React.useState<any>(null);

  const onImagePicker = useCallback(() => {
    try {
      launchImageLibrary({ options: options }, setResponse);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (response && response.assets) onSelect(response.assets[0].uri);
  }, [response, onSelect]);

  return (
    <View style={[styles.container, response && { borderWidth: 0 }]}>
      {response && response.assets ? (
        <View style={{ flex: 1, height: 220, width: "100%" }}>
          <Image
            style={styles.selectImg}
            source={{ uri: response?.assets[0]?.uri }}
          />
          <TouchableOpacity style={styles.replaceBtn} onPress={onImagePicker}>
            <View style={styles.row}>
              <ImageIcon color={colors.light.white} />
              <Text style={styles.textReplace}>Replace photo</Text>
            </View>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Image
            style={styles.img}
            source={require("@src/assets/images/premises.png")}
          />
          <Text style={styles.text}>PHOTO MUST BE IN LANDSCAPE MODE/VIEW</Text>
          <ButtonDefault
            isGroupButton
            type="white"
            leftIcon={<ImageIcon />}
            label="Add a photo"
            handlePress={onImagePicker}
          />
        </>
      )}
    </View>
  );
};

export default PhotoPremises;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.light.cream,
    borderStyle: "dashed",
    alignItems: "center",
    borderWidth: 1.5,
    rowGap: 12,
    height: 220,
    flex: 1,
    borderRadius: 12,
    borderColor: colors.primary.orange,
  },
  text: {
    fontSize: 10,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  textReplace: {
    color: colors.light.white,
    fontWeight: "bold",
    fontSize: 12,
  },
  selectImg: {
    borderRadius: 12,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  img: {
    height: 128,
    width: 128,
  },
  replaceBtn: {
    position: "absolute",
    bottom: 0,
    zIndex: 22,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    width: "100%",
    paddingVertical: 14,
    backgroundColor: "rgba(16,16,16,0.8)",
  },
  row: {
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
  },
});
const includeExtra = true;
const options: Partial<OptionsCommon & ImageLibraryOptions> = {
  selectionLimit: 10,
  mediaType: "photo",
  includeBase64: false,
  includeExtra,
} as const;
