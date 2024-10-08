/* eslint-disable prettier/prettier */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
import React, {useState, useEffect} from 'react';
import {Text, View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {Svg, Path} from 'react-native-svg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
// import {useNavigation} from '@react-navigation/native';
// import {withNavigation} from 'react-navigation';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {async_keys, getData} from '../api/UserPreference';
// Icon
import Home from '../provider/local_Image_Provider/png/Home.png';
import Directory from '../provider/local_Image_Provider/png/Directory.png';
import Events from '../provider/local_Image_Provider/png/Events.png';
import Profile from '../provider/local_Image_Provider/png/Profile.png';
import LinearGradient from 'react-native-linear-gradient';
import ReactNativeModal from 'react-native-modal';
import abouticon from '../provider/local_Image_Provider/png/Aboutusimage.png';

const TabView = props => {
  const navigation = useNavigation();
  const {title} = props;
  const [isDropdownVisible1, setIsDropdownVisible1] = useState(false);
  const [authToken, setAuthToken] = useState(null);

  useEffect(() => {
    const fetchAuthToken = async () => {
      const token = await getData(async_keys.auth_token);
      setAuthToken(token); // Set the token to state
    };

    fetchAuthToken(); // Call the function to fetch the token
  }, []);

  console.log("TOKEN", authToken)


  const toggleDropdown1 = () => {
    setIsDropdownVisible1(!isDropdownVisible1);
  };

  const handleHomeNavigation = () => {
    // Check if the authToken is null
    if (authToken === null) {
      toggleDropdown1(); // Call the function if authToken is null
    } else {
      
    navigation.navigate('Home'); // Navigate to 'Home' if authToken is not null
    }
  };

  const handleDirectoryNavigation = () => {
    // Check if the authToken is null
    if (authToken === null) {
      toggleDropdown1(); // Call the function if authToken is null
    } else {
     navigation.navigate('Directory'); // Navigate to 'Home' if authToken is not null
    }
  };

  const handleEventNavigation = () => {
    
    if (authToken === null) {
      toggleDropdown1(); 
    } else {
      navigation.navigate('Events'); 
    }
  };

  const handleSettingNavigation = () => {
  
    if (authToken === null) {
      toggleDropdown1(); 
    } else {
      navigation.navigate('Setting'); 
    }
  };

  const handleAboutNavigation = () => {
   
    if (authToken === null) {
      toggleDropdown1(); 
      
    } else {
      
      navigation.navigate('About'); 
    }
  };


  return (
    <View>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        colors={['#FFF', '#FFF']}
        style={styles.container}>
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={handleHomeNavigation}>
          <Image
            source={Home}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Home' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Home' ? '#D60B52' : '#D60B52',
                // fontFamily: title === 'Home' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Home' ? '400' : '400',
              },
            ]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={handleDirectoryNavigation}>
          <Image
            source={Directory}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Directory' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Directory' ? '#D60B52' : '#D60B52',
                // fontFamily:
                // title === 'Directory' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Directory' ? '400' : '400',
              },
            ]}>
            Directory
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={handleEventNavigation}>
          <Image
            source={Events}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Events' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Events' ? '#D60B52' : '#D60B52',
                // fontFamily:
                //   title === 'Events' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Events' ? '400' : '400',
              },
            ]}>
            Events
          </Text>
        </TouchableOpacity>

        

        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={handleSettingNavigation}>
          <Image
            source={Profile}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Profile' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Profile' ? '#D60B52' : '#D60B52',
                fontFamily: 'Poppins-Regular',
                //   title === 'Profile' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Profile' ? '400' : '400',
              },
            ]}>
            Profile
          </Text>
        </TouchableOpacity>

         {/* About Navigtion part */}

         <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={handleAboutNavigation}>
          <Image
            source={abouticon}
            resizeMode="contain"
            style={[
              styles.iconStyle,
              // {tintColor: title === 'WE UNITE' ? '#D60B52' : '#929291'},
              {tintColor: title === 'About' ? '#D60B52' : '#929291'}
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'About' ? '#D60B52' : '#D60B52',
                fontFamily: 'Poppins-Regular',
                //   title === 'Profile' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'About' ? '400' : '400',
              },
            ]}>
            About
          </Text>
        </TouchableOpacity>

         {/* Options for logout */}

         <ReactNativeModal
              onBackButtonPress={() => setIsDropdownVisible1(false)}
              onBackdropPress={() => setIsDropdownVisible1(false)}
              isVisible={isDropdownVisible1}>
              <View
                style={Platform.select({
                  ios: {
                    position: 'absolute',
                    top: hp(10), // Adjust this value to position the dropdown as needed
                    right: wp(6), // Adjust this value to position the dropdown as needed
                    backgroundColor: '#fff',
                    // padding: hp(2),
                    borderRadius: wp(2),
                    borderWidth: 1,
                    borderColor: '#ccc',
                    elevation: 5,
                    zIndex: 999,
                  },
                  android: {
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    // top: 0,
                    // bottom: 0,
                    // padding: hp(2),
                    borderRadius: wp(2),
                    borderWidth: 1,
                    borderColor: '#ccc',
                    elevation: 5,
                    zIndex: 999,
                    backgroundColor: "#fff",
                    height: hp(23),
                    width: wp(90)
                    
                    
                  },

                
                })}
                
              >
                <Text
                  style={{
                    marginBottom: hp(1),
                    color: '#555',
                    fontFamily: "Poppins-Medium",
                    textAlign: "center",
                    fontSize: hp(1.9),
                    padding: hp(2)
                  }}>
                 To access this feature, please log in or create an account. Logging in helps us personalize your experience and save your progress.
                </Text>

              
<View style={{flexDirection: "row",   borderTopWidth: wp(.2), borderColor: "#555",}}>

 <TouchableOpacity onPress={()=> setIsDropdownVisible1(false)} style={{  borderColor: "#000", paddingHorizontal: wp(16.1),paddingVertical: hp(2), borderBottomLeftRadius: wp(2), alignItems: "center"}}><Text style={{ color: '#555',
                    fontFamily: "Poppins-Medium",
                    textAlign: "center",
                    fontSize: hp(1.9),}}>Cancel</Text></TouchableOpacity>
  
  <TouchableOpacity onPress={() => navigation.navigate('SignIn' )}  style={{borderLeftWidth: wp(.2), borderColor: "#000", paddingHorizontal: wp(16.1),paddingVertical: hp(2), borderBottomRightRadius: wp(2), alignItems: "center"}}><Text style={{ color: '#555',
                    fontFamily: "Poppins-Medium",
                    textAlign: "center",
                    fontSize: hp(1.9),}}>SignIn</Text></TouchableOpacity>
</View>
              </View>
            </ReactNativeModal>


      </LinearGradient>
    </View>
  );
};

export default TabView;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(5),
    paddingVertical: wp(0.8),
    elevation: 4,
    shadowColor: '#000',
    borderTopWidth: 0.3,
    borderTopColor: '#ccc',
  },
  iconStyle: {
    height: hp(3.4),
    aspectRatio: 1 / 1,
    marginTop: hp(1.3),
  },
  footerText: {
    fontSize: wp(3.7),
    marginBottom: hp(1),
  },
  footerContainer: {
    position: 'absolute',
    width: wp(100),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(8),
    // marginVertical: hp(1),
    bottom: 0,
  },
  footerNavigatorIcon: {
    height: hp(4),
    aspectRatio: 1 / 1,
  },
  footerMenuText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0c00f4',
  },
  footerMenuText1: {
    fontSize: 11,
    fontWeight: '700',
    color: '#929291',
  },
  //   inActiveTabButton: {
  //     alignItems: 'center',
  //     justifyContent: 'center',
  //     width: 62,
  //     height: 53,
  //     borderRadius: 7,
  //     marginLeft: 7,
  //   },
  activeTabButton: {
    alignItems: 'center',
    width: wp(20),
    height: hp(6),
    justifyContent: 'center',
    marginVertical: hp(1),
  },
  singleMenu: {
    alignItems: 'center',
  },
  homeContainer: {
    height: hp(8),
    width: wp(16),
    elevation: 5,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(20),
    bottom: hp(5),
  },
});
