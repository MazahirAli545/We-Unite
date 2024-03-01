// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import ImageResizer from 'react-native-image-resizer';
// import {launchImageLibrary} from 'react-native-image-picker';
// import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

// const ImageUpload = () => {
//   const [businessImages, setBusinessImages] = useState([]);

//   const handleBusinessFileUpload = async () => {
//     const newWidth = 500;
//     const newHeight = 500;

//     try {
//       const response = await launchImageLibrary({mediaType: 'photo', multiple: true});

//       if (!response.didCancel && !response.error) {
//         const resizedImages = await Promise.all(response.assets.map(async asset => {
//           const resizedImage = await ImageResizer.createResizedImage(
//             asset.uri,
//             newWidth,
//             newHeight,
//             'JPEG',
//             100,
//           );
//           return {uri: resizedImage.uri};
//         }));
        
//         setBusinessImages([...businessImages, ...resizedImages]);
//       }
//     } catch (error) {
//       console.log('Error selecting image:', error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView horizontal>
//         {businessImages.map((image, index) => (
//           <Image
//             key={index}
//             source={image}
//             resizeMode="cover"
//             style={{
//               height: hp(15),
//               aspectRatio: 2 / 1,
//               borderRadius: wp(3),
//               borderWidth: 1,
//               alignSelf: 'center',
//               marginVertical: hp(2),
//               marginRight: wp(2),
//             }}
//           />
//         ))}
//       </ScrollView>

//       <TouchableOpacity
//         onPress={handleBusinessFileUpload}
//         activeOpacity={0.8}
//         style={[
//           styles.inputContainer,
//           {
//             paddingVertical: hp(2),
//             justifyContent: 'center',
//           },
//         ]}>
//         <Text style={{color: '#706F6F'}}>Upload Business Gallery</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderColor: '#D0D0D0',
//     borderWidth: 1,
//     borderRadius: wp(100),
//     marginHorizontal: wp(8),
//     marginTop: hp(2),
//     paddingHorizontal: wp(5),
//     fontSize: wp(3.5),
//     color: '#000',
//   },
// });

// export default ImageUpload;



// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import ImageResizer from 'react-native-image-resizer';
// import ImagePicker from 'react-native-image-crop-picker';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// const ImageUpload = () => {
//   const [businessImages, setBusinessImages] = useState([]);

//   const handleBusinessFileUpload = async () => {
//     try {
//       const images = await ImagePicker.openPicker({
//         multiple: true,
//         mediaType: 'photo',
//         compressImageQuality: 0.5, // Adjust quality as needed
//         compressImageMaxWidth: 500,
//         compressImageMaxHeight: 500,
//       });

//       const resizedImages = await Promise.all(images.map(async image => {
//         const resizedImage = await ImageResizer.createResizedImage(
//           image.path,
//           500,
//           500,
//           'JPEG',
//           100,
//         );
//         return { uri: resizedImage.uri };
//       }));

//       setBusinessImages([...businessImages, ...resizedImages]);
//     } catch (error) {
//       console.log('Error selecting images:', error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView horizontal>
//         {businessImages.map((image, index) => (
//           <Image
//             key={index}
//             source={image}
//             resizeMode="cover"
//             style={{
//               height: hp(15),
//               aspectRatio: 2 / 1,
//               borderRadius: wp(3),
//               borderWidth: 1,
//               alignSelf: 'center',
//               marginVertical: hp(2),
//               marginRight: wp(2),
//             }}
//           />
//         ))}
//       </ScrollView>

//       <TouchableOpacity
//         onPress={handleBusinessFileUpload}
//         activeOpacity={0.8}
//         style={[
//           styles.inputContainer,
//           {
//             paddingVertical: hp(2),
//             justifyContent: 'center',
//           },
//         ]}>
//         <Text style={{ color: '#706F6F' }}>Upload Business Gallery</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderColor: '#D0D0D0',
//     borderWidth: 1,
//     borderRadius: wp(100),
//     marginHorizontal: wp(8),
//     marginTop: hp(2),
//     paddingHorizontal: wp(5),
//     fontSize: wp(3.5),
//     color: '#000',
//   },
// });

// export default ImageUpload;


// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from 'react-native';
// import ImagePicker from 'react-native-image-crop-picker';

// const ImageUpload = () => {
//   const [businessImages, setBusinessImages] = useState([]);

//   const handleBusinessFileUpload = async () => {
//     try {
//       const images = await ImagePicker.openPicker({
//         multiple: true,
//         mediaType: 'photo',
//       });

//       if (images) {
//         const selectedImages = images.map(image => ({
//           uri: image.path,
//           base64: image.data,
//         }));
//         setBusinessImages([...businessImages, ...selectedImages]);
//       }
//     } catch (error) {
//       console.log('Error selecting images:', error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView horizontal>
//         {businessImages.map((image, index) => (
//           <Image
//             key={index}
//             source={{ uri: image.uri }}
//             resizeMode="cover"
//             style={{
//               height: 100,
//               width: 100,
//               borderRadius: 10,
//               margin: 10,
//             }}
//           />
//         ))}
//       </ScrollView>

//       <TouchableOpacity
//         onPress={handleBusinessFileUpload}
//         activeOpacity={0.8}
//         style={[
//           styles.button,
//           {
//             backgroundColor: '#D0D0D0',
//           },
//         ]}
//       >
//         <Text style={{ color: '#FFFFFF' }}>Upload Business Gallery</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//   },
//   button: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     marginTop: 20,
//   },
// });

// export default ImageUpload;


// import React, { useState } from 'react';
// import { View, Button, Image, ScrollView } from 'react-native';
// import ImagePicker from 'react-native-image-picker';

// const YourComponent = () => {
//   const [images, setImages] = useState([]);

//   const selectImages = () => {
//     const options = {
//       title: 'Select Images',
//       storageOptions: {
//         skipBackup: true,
//         path: 'images',
//       },
//       multiple: true,
//     };

//     ImagePicker.showImagePicker(options, (response) => {
//       if (response.didCancel) {
//         console.log('User cancelled image picker');
//       } else if (response.error) {
//         console.log('ImagePicker Error: ', response.error);
//       } else {
//         const newImages = [...images, { uri: response.uri }];
//         setImages(newImages);
//       }
//     }); 
//   };

//   return (
//     <View>
//       <Button title="Select Images" onPress={selectImages} />
//       <ScrollView horizontal>
//         {images.map((image, index) => (
//           <Image
//             key={index}
//             source={{ uri: image.uri }}
//             style={{ width: 100, height: 100, margin: 5 }}
//           />
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// export default YourComponent;



import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import ImageResizer from 'react-native-image-resizer';
import {launchImageLibrary} from 'react-native-image-picker';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ImageUpload = () => {
  const [businessImages, setBusinessImages] = useState([]);

  const handleBusinessFileUpload = async () => {
    const newWidth = 500;
    const newHeight = 500;

    // Limiting the selection to only 5 images
    if (businessImages.length >= 5) {
      alert('You can only select up to 5 images.');
      return;
    }

    try {
      const response = await launchImageLibrary({mediaType: 'photo', multiple: true});

      if (!response.didCancel && !response.error) {
        const resizedImages = await Promise.all(response.assets.map(async asset => {
          const resizedImage = await ImageResizer.createResizedImage(
            asset.uri,
            newWidth,
            newHeight,
            'JPEG',
            100,
          );
          return {uri: resizedImage.uri};
        }));

        // Combining new images with existing ones but limiting to 5
        setBusinessImages([...businessImages, ...resizedImages.slice(0, 5 - businessImages.length)]);
      }
    } catch (error) {
      console.log('Error selecting image:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        {businessImages.map((image, index) => (
          <Image
            key={index}
            source={image}
            resizeMode="cover"
            style={{
              height: hp(15),
              aspectRatio: 2 / 1,
              borderRadius: wp(3),
              borderWidth: 1,
              alignSelf: 'center',
              marginVertical: hp(2),
              marginRight: wp(2),
            }}
          />
        ))}
      </ScrollView>

      <TouchableOpacity
        onPress={handleBusinessFileUpload}
        activeOpacity={0.8}
        style={[
          styles.inputContainer,
          {
            paddingVertical: hp(2),
            justifyContent: 'center',
          },
        ]}>
        <Text style={{color: '#706F6F'}}>Upload Business Gallery</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#D0D0D0',
    borderWidth: 1,
    borderRadius: wp(100),
    marginHorizontal: wp(8),
    marginTop: hp(2),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
    color: '#000',
  },
});

export default ImageUpload;

