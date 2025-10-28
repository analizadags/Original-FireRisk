import {
  Image,
  ImageSourcePropType,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, FC, useCallback } from "react";
import {
  CameraOptions,
  ImageLibraryOptions,
  launchImageLibrary,
} from "react-native-image-picker";
interface ImagePickerProps {
  label?: string;
  selectedImage?: string | number | ImageSourcePropType;
  placeholderImage?: string | number | ImageSourcePropType;
  onSelectImage: (img: any) => void;
}
const ImagePicker: FC<ImagePickerProps> = ({
  placeholderImage,
  label,
  selectedImage,
  onSelectImage,
}) => {
  const [response, setResponse] = React.useState<any>(null);
  const options: ImageLibraryOptions = {
    selectionLimit: 10,
    mediaType: "photo",
    includeBase64: false,
    includeExtra,
  };
  const onPicker = useCallback(() => {
    try {
      launchImageLibrary(
        {
          options: options,
        },
        setResponse
      );
    } catch (error) {}
  }, []);
  useEffect(() => {
    console.log(response?.assets);
    if (response && response.assets) onSelectImage(response.assets[0].uri);
  }, [response]);

  return (
    <View style={styles.textField}>
      <Text>Upload a company logo</Text>

      <TouchableOpacity onPress={onPicker}>
        {(placeholderImage || selectedImage) && (
          <Image
            style={{
              alignSelf: "center",
              width: 215,
              borderRadius: selectedImage ? 999 : 0,
              height: 215,
              resizeMode: "cover",
            }}
            source={
              selectedImage && selectedImage !== ""
                ? ({ uri: selectedImage } as ImageSourcePropType)
                : ((placeholderImage as unknown) as ImageSourcePropType)
            }
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default ImagePicker;

const styles = StyleSheet.create({
  textField: { paddingVertical: 12, width: "100%", rowGap: 16 },
});
interface Action {
  title: string;
  type: "capture" | "library";
  options: CameraOptions | ImageLibraryOptions;
}
const includeExtra = true;

const actions: Action[] = [
  {
    title: "Take Image",
    type: "capture",
    options: {
      saveToPhotos: true,
      mediaType: "photo",
      includeBase64: false,
      includeExtra,
    },
  },
  {
    title: "Select Image",
    type: "library",
    options: {
      selectionLimit: 0,
      mediaType: "photo",
      includeBase64: false,
      includeExtra,
    },
  },
  {
    title: "Take Video",
    type: "capture",
    options: {
      saveToPhotos: true,
      formatAsMp4: true,
      mediaType: "video",
      includeExtra,
    },
  },
  {
    title: "Select Video",
    type: "library",
    options: {
      selectionLimit: 0,
      mediaType: "video",
      formatAsMp4: true,
      includeExtra,
    },
  },
  {
    title: "Select Image or Video\n(mixed)",
    type: "library",
    options: {
      selectionLimit: 0,
      mediaType: "mixed",
      includeExtra,
    },
  },
];

if (Platform.OS === "ios") {
  actions.push({
    title: "Take Image or Video\n(mixed)",
    type: "capture",
    options: {
      saveToPhotos: true,
      mediaType: "mixed",
      includeExtra,
      presentationStyle: "fullScreen",
    },
  });
}
