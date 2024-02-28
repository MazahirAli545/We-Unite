// /* eslint-disable prettier/prettier */
import React, {useRef, useState, useEffect} from 'react';
import {
  OTPInputContainer,
  SplitBoxText,
  SplitBoxes,
  SplitBoxesFocused,
  SplitOTPBoxesContainer,
  TextInputHidden,
} from './Styles';
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';

const OTPInput = ({
  code,
  setCode,
  maximumLength,
  border,
  autoFill,
  testID,
  setOtpError,
}) => {
  const boxArray = new Array(maximumLength).fill(0);
  const inputRef = useRef();

  const boxDigit = (_, index) => {
    const emptyInput = '';
    const digit = code[index] || emptyInput;

    const isCurrentValue = index === code.length;
    const isLastValue = index === maximumLength - 1;
    const isCodeComplete = code.length === maximumLength;

    const isValueFocused = isCurrentValue || (isLastValue && isCodeComplete);

    const isFocus = isInputBoxFocused && isValueFocused ? true : false;

    return (
      <View
        style={
          border
            ? [styles.splitBox2, isFocus && styles.focus2]
            : [styles.splitBox, isFocus && styles.focus]
        }
        key={index}>
        <Text style={styles.otpText}>{digit}</Text>
      </View>
    );
  };

  const [isInputBoxFocused, setIsInputBoxFocused] = useState(false);

  const handleOnPress = () => {
    if (isInputBoxFocused) {
      Keyboard.dismiss();
      inputRef.current.blur();
    }
    inputRef.current.focus();
    setIsInputBoxFocused(true);
  };

  const handleOnBlur = () => {
    setIsInputBoxFocused(false);
  };

  return (
    <View style={styles.OtpInputContainer}>
      <TouchableOpacity
        activeOpacity={1}
        style={styles.splitBoxContainer}
        onPress={handleOnPress}>
        {boxArray.map(boxDigit)}
      </TouchableOpacity>

      <TextInput
        testID={testID}
        style={styles.textInputHidden}
        value={code}
        onChangeText={text => {
          setOtpError(false);
          setCode(text.replace(/[^0-9]/g, ''));
        }}
        maxLength={maximumLength}
        ref={inputRef}
        textContentType="oneTimeCode"
        onBlur={handleOnBlur}
        onFocus={handleOnPress}
        keyboardType="phone-pad"
        autoComplete={autoFill ? 'sms-otp' : 'off'}
        importantForAutofill={autoFill ? 'yes' : 'no'}
      />
    </View>
  );
};

// export default OTPInput;

const styles = StyleSheet.create({
  OtpInputContainer: {
    // alignSelf: 'center',
    justifyContent: 'center',
    width: '100%',
    // opacity: 0.10
    // borderWidth: 1,
  },
  splitBoxContainer: {
    flexDirection: 'row',
    // alignSelf: 'center',
    justifyContent: 'space-between',
    // opacity: 0.1,
    // paddingHorizontal: 10,
    // borderWidth: 1,
  },
  splitBox: {
    borderRadius: widthPercentageToDP(23),
    minWidth: '19%',
    minHeight: '95%',
    elevation: 5,
    shadowOpacity: 0.3,
    shadowRadius: 3,
    shadowOffset: {height: 1, width: 0},
    backgroundColor: '#F1E8ED',
    // opacity: widthPercentageToDP(0.10),
    bottom: -2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splitBox2: {
    minWidth: '16%',
    minHeight: '75%',
    backgroundColor: '#F1E8ED',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    bottom: -2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focus: {
    borderColor: '#EDEDED',
    borderWidth: 2,
    elevation: 5,
  },
  focus2: {
    borderBottomColor: '#EDEDED',
    borderBottomWidth: 2,
    elevation: 5,
  },
  textInputHidden: {
    position: 'absolute',
    opacity: 0,
    zIndex: -999,
  },
  otpText: {
    color: '#6C3082',
    fontWeight: '500',
    fontSize: widthPercentageToDP(7)
    // fontFamily: 'Roboto-Regular',
    // position: 'absolute'
  },
});

export default OTPInput;
