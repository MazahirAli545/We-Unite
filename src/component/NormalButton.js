/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const SubmitButton = ({title, onPress, style, titleStyle}) => {
  return (
      <TouchableOpacity
        onPress={onPress}
        style={[{paddingVertical: hp(2.5), borderColor: '#D0D0D0',
        borderWidth: 1, borderRadius: wp(100),  marginHorizontal: hp(5) ,marginTop: hp(2)}, style]}>
        <Text
          style={[
            {
              alignSelf: 'center',
              justifyContent: 'center',
              color: '#000',
              textTransform: 'uppercase'
            },
            titleStyle,
          ]}>
          {title}
        </Text>
      </TouchableOpacity>
  );
};

export default SubmitButton;

const styles = StyleSheet.create({});
