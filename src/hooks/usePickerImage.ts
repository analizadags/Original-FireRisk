import { useCallback, useEffect, useState } from "react";
import {
  ImageLibraryOptions,
  ImagePickerResponse,
  launchImageLibrary,
} from "react-native-image-picker";

const options: ImageLibraryOptions = {
  mediaType: "photo",
  // Gradually add back options like selectionLimit, includeBase64, includeExtra after testing
} as const;

export const usePickerImage = (): {
  onImagePicker: () => void;
  photoUri: string;
  error: string | null;
} => {
  const [response, setResponse] = useState<ImagePickerResponse | null>(null);
  const [photoUri, setPhotoUri] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const onImagePicker = useCallback(async () => {
    try {
      setError(null);
      await launchImageLibrary(options, (res) => {
        if (res.didCancel) {
        } else if (res.errorCode) {
          setError(`ImagePicker Error: ${res.errorMessage}`);
        } else {
          setResponse(res);
        }
      });
    } catch (err) {
      setError("Image picker failed to launch.");
    }
  }, []);

  useEffect(() => {
    if (response?.assets && response.assets[0].uri) {
      setPhotoUri(response.assets[0].uri);
    }
  }, [response]);

  return { onImagePicker, photoUri, error };
};
