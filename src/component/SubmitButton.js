/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const SubmitButton = ({title, onPress, style, containerStyle, titleStyle}) => {
  return (
    <LinearGradient
    start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
      colors={['#701750', '#D80D54']}
      style={[
        {
          marginTop: hp(2),
          borderRadius: wp(100),
          marginHorizontal: hp(5)
        },
        style,
      ]}>
      <TouchableOpacity
        onPress={onPress}
        style={[{paddingVertical: hp(2.5), borderRadius: wp(100)}, containerStyle]}>
        <Text
          style={[
            {
              alignSelf: 'center',
              justifyContent: 'center',
              color: '#fff',
              textTransform: 'uppercase'
            },
            titleStyle,
          ]}>
          {title}
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default SubmitButton;

const styles = StyleSheet.create({});
