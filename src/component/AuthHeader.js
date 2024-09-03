import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {Icon} from '@rneui/themed';
// import Octicons from 'react-native-vector-icons/Octicons';
import {useNavigation} from '@react-navigation/native';
import Design from '../provider/local_Image_Provider/png/Design.png';
import back_button from '../provider/local_Image_Provider/png/back_button.png';
import Search from '../provider/local_Image_Provider/png/search.png';

//Vector Icon...
import Octicons from 'react-native-vector-icons/Octicons';

const AuthHeader = ({title, backDisable}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      <View style={styles.homeContainer}>
        <TouchableOpacity
          disabled={backDisable}
          onPress={() => {
            navigation.goBack();
          }}>
          <Image
            source={back_button}
            style={[
              styles.backIconContainer,
              {height: hp(2.5), aspectRatio: 1 / 1},
            ]}
          />
        </TouchableOpacity>
        {/* <Icon
          disabled={backDisable}
          onPress={() => {
            navigation.goBack();
          }}
          activeOpacity={1}
          type="octicon"
          name="arrow-left"
          containerStyle={[
            styles.backIconContainer,
            backDisable && {opacity: 0},
          ]}
        /> */}
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <Image
        source={Design}
        resizeMode="contain"
        style={{
          marginTop: hp(1),
          height: hp(2.5),
          aspectRatio: 7.5 / 1,
          alignSelf: 'center',
          tintColor: title === 'Profile' ? '#fff' : null,
        }}
      />
    </View>
  );
};

export default AuthHeader;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2.5),
  },
  homeContainer: {
    width: '100%',
    // borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIconContainer: {
    marginLeft: wp(8),
    padding: 5,
    // borderWidth: wp(.1),
    // paddingHorizontal: 10,
  },
  titleText: {
    position: 'absolute',
    // alignSelf: "center",
    justifyContent: 'center',
    width: '70%',
    // borderWidth: wp(.1),
    marginLeft: wp(15.5),
    textAlign: 'center',
    zIndex: -999,
    fontWeight: '500',
    color: '#6C3082',
    fontSize: wp(4.5),
    textTransform: 'uppercase',
  },
});
