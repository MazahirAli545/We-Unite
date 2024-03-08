/* eslint-disable react/self-closing-comp */
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
//import liraries
import React, {Component, useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ImageBackground,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import FooterComponent from '../component/FooterComponent';
import {SafeAreaView} from 'react-native-safe-area-context';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';

//images
import backgroundDesign_1 from '../provider/local_Image_Provider/png/backgroundDesign_1.png';
import PostImage from '../provider/local_Image_Provider/png/Image.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import Design_2 from '../provider/local_Image_Provider/png/Design_2.png';
import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import globe from '../provider/local_Image_Provider/png/globe.png';

import {makeRequest} from '../api/ApiInfo';
import {Dropdown} from 'react-native-element-dropdown';

import {useIsFocused} from '@react-navigation/native';
import {async_keys, getData} from '../api/UserPreference';
import ReactNativeModal from 'react-native-modal';
import {CountryContext} from '../provider/Context';

// create a component
const HomeScreen = props => {
  const [category, setCategory] = useState([]);
  const [post, setpost] = useState([]);
  const [country, setCountry] = useState([]);
  const [profile, setProfile] = useState([]);
  const [globeDrop, setglobeDrop] = useState([]);
  const [selectedglobeDrop, setSelectedglobeDrop] = useState('');
  const [loading, setLoading] = useState(true); // State to manage loading
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const {selectedCountry, setSelectedCountry} = useContext(CountryContext);

  const focus = useIsFocused();
  useEffect(() => {
    if (focus) {
      getData(async_keys.user_detail)
        .then(detail => setProfile(detail))
        .catch(e => console.log(e));
    }
  }, [focus]);

  useEffect(() => {
    getBusinessCategory();
    getHome();
    getCountry();
  }, []);

  const getBusinessCategory = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('category');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setCategory(Data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const getHome = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('home');

      console.log(response);

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setpost(Data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const getCountry = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('country');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setCountry(Data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const categoryItem = ({item}) => {
    return (
      <View style={{marginHorizontal: wp(2)}}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={['#F1E8ED', '#FBE7EE']}
          style={{borderRadius: wp(6)}}>
          <TouchableOpacity
            onPress={() => setSelectedCategory(item)}
            style={[
              styles.categoryContainer,
              selectedCategory === item && {backgroundColor: 'purple'},
            ]}>
            <View
              style={{
                height: hp(4),
                aspectRatio: 1 / 1,
                // borderWidth: 1,
              }}>
              <Image
                source={{uri: item.images}}
                style={[
                  styles.categoryIcon,
                  selectedCategory === item && {tintColor: '#fff'},
                ]}
              />
            </View>
            <Text
              style={[
                styles.categoryName,
                selectedCategory === item && {color: '#fff'},
              ]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  };

  const postItem = ({item}) => {
    return (
      <ImageBackground
        borderRadius={wp(3)}
        source={homePostCard}
        style={{
          marginHorizontal: hp(2),
          marginVertical: hp(1),
          paddingBottom: hp(2),
        }}>
        <View
          style={{
            marginTop: hp(4),
            alignSelf: 'center',
          }}>
          <Text style={{color: '#fff', fontSize: wp(4.5), fontWeight: '500'}}>
            {item.new_date}{' '}{item.month}{' '}{item.year}
          </Text>

          <Image
            source={{uri: item.images}}
            style={{
              height: hp(38),
              aspectRatio: 1 / 1,
              alignSelf: 'center',
              marginVertical: hp(2),
              borderRadius: wp(3),
            }}
          />

          <View style={{alignSelf: 'center'}}>
            <Text
              numberOfLines={3}
              style={{
                color: '#fff',
                alignSelf: 'center',
                textAlign: 'justify',
              }}>
              {item.description}
            </Text>
          </View>
        </View>
      </ImageBackground>
    );
  };

  const dropdown = () => {
    <View>
      <Dropdown
        // mode="auto"
        style={[
          styles.dropdown,
          {
            borderWidth: 1,
            borderColor: '#D0D0D0',
            borderRadius: wp(100),
            marginHorizontal: wp(8),
            marginTop: hp(2),
            paddingHorizontal: wp(5),
            paddingVertical: hp(1),
            color: '#000',
          },
          // isFocus && {borderColor: 'blue'},
        ]}
        itemTextStyle={{color: '#000'}}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={globeDrop}
        maxHeight={300}
        labelField="name"
        valueField="name"
        placeholder="BUSINESS CATEGORY"
        value={selectedglobeDrop}
      />
    </View>;
  };

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  return loading ? (
    <View style={{marginHorizontal: wp(4), marginVertical: hp(2)}}>
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{
          width: '100%',
          height: hp(5),
          marginVertical: hp(5),
          alignSelf: 'center',
        }}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for WE ARE WeUNITE */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{
          width: '40%',
          height: hp(5),
          marginBottom: hp(2),
          alignSelf: 'center',
        }}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for other text */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{
          width: '90%',
          height: hp(10),
          marginBottom: hp(2),
          alignSelf: 'center',
        }}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for category */}
      <FlatList
        data={[1, 2, 3, 4]} // Placeholder data
        renderItem={() => (
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={{
              height: hp(10),
              width: hp(10),
              marginBottom: hp(2),
              marginHorizontal: wp(2),
            }}
            autoRun={true}
            visible={false}
          />
        )}
        keyExtractor={(_, index) => index.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      />
      {/* Shimmer effect for post */}
      <FlatList
        data={[1, 2, 3]} // Placeholder data
        showsVerticalScrollIndicator={false}
        renderItem={() => (
          <View style={{marginVertical: hp(2)}}>
            <ShimmerPlaceHolder
              LinearGradient={LinearGradient}
              style={{
                height: hp(60),
                width: wp(90),
                marginBottom: hp(2),
                borderRadius: wp(4),
              }}
              autoRun={true}
              visible={false}
            />
          </View>
        )}
        keyExtractor={(_, index) => index.toString()}
      />
    </View>
  ) : (
    <SafeAreaView style={styles.container}>
      <Image
        source={backgroundDesign_1}
        style={{height: hp(25), aspectRatio: 1 / 1, alignSelf: 'flex-end'}}
      />

      {/* Header.... */}
      <View
        style={{
          position: 'absolute',
          flex: 1,
          width: '100%',
          paddingVertical: hp(2),
        }}>
        <View
          style={{
            paddingHorizontal: hp(3),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              color: '#D60B52',
              fontSize: wp(4.5),
              fontWeight: '500',
              // fontStyle: 'italic',
              fontFamily: 'Lobster-Regular',
            }}>
            Hey {profile?.first_name}, how are you?
          </Text>

          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={() => props.navigation.navigate('Setting')}>
              {profile?.profile === null ? (
                <Image
                  source={businessProfile}
                  style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
                />
              ) : (
                <Image
                  source={{uri: profile?.profile}}
                  style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleDropdown}>
              <Image
                borderRadius={wp(100)}
                source={
                  selectedCountry?.image ? {uri: selectedCountry?.image} : globe
                }
                style={{height: hp(6), width: hp(6), marginLeft: wp(2)}}
              />
            </TouchableOpacity>

            {/* Dropdown List Of Country */}
            <ReactNativeModal
              onBackButtonPress={() => setIsDropdownVisible(false)}
              onBackdropPress={() => setIsDropdownVisible(false)}
              isVisible={isDropdownVisible}>
              <View
                style={{
                  position: 'absolute',
                  top: hp(8), // Adjust this value to position the dropdown as needed
                  right: wp(2), // Adjust this value to position the dropdown as needed
                  backgroundColor: '#fff',
                  padding: hp(2),
                  borderRadius: wp(2),
                  borderWidth: 1,
                  borderColor: '#ccc',
                  elevation: 5,
                  zIndex: 999,
                }}>
                <Text
                  style={{
                    marginBottom: hp(1),
                    color: '#555',
                  }}>
                  Select Country
                </Text>

                <Text
                  onPress={() => {
                    setSelectedCountry({});
                    setIsDropdownVisible(false);
                  }}
                  style={{
                    color: '#000',
                    marginLeft: wp(2),
                    marginVertical: hp(0.5),
                  }}>
                  All
                </Text>

                {country.map(item => (
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedCountry(item);
                      setIsDropdownVisible(false);
                    }}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginVertical: hp(0.5),
                    }}>
                    <Image
                      source={{
                        uri: item?.image,
                      }}
                      style={{
                        height: hp(3),
                        width: hp(3),
                      }}
                      borderRadius={hp(3)}
                    />
                    <Text style={{color: '#000', marginLeft: wp(2)}}>
                      {item?.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ReactNativeModal>
          </View>
        </View>

        <Image
          source={Design_3}
          resizeMode="center"
          style={{width: '30%', alignSelf: 'center', marginTop: hp(-1)}}
        />
      </View>

      <ScrollView style={{marginTop: hp(-12)}}>
        <View
          style={{
            marginHorizontal: wp(4),
          }}>
          <Text
            style={{
              color: 'rgba(214, 11, 82, 1)',
              fontSize: wp(5),
              letterSpacing: 2,
              alignSelf: 'center',
            }}>
            WE ARE WeUNITE
          </Text>
          <Text
            style={{
              marginTop: hp(2),
              color: '#828282',
              textAlign: 'center',
              fontStyle: 'italic',
              alignSelf: 'center',
            }}>
            WeUnite is devoted to creating a welcoming space, uniting women
            across diverse backgrounds and industries to uplift and empower each
            other...
          </Text>
          <Image
            source={Design_2}
            resizeMode="center"
            style={{width: '60%', marginVertical: hp(2), alignSelf: 'center'}}
          />

          {/* category */}
          <FlatList
            showsHorizontalScrollIndicator={false}
            data={category}
            renderItem={categoryItem}
            horizontal={true}
            keyExtractor={item => item.key}
            style={{marginBottom: hp(2)}}
          />

          {/* post */}
          <FlatList
            data={post}
            renderItem={postItem}
            ListEmptyComponent={() => (
              <ImageBackground
                borderRadius={wp(3)}
                source={homePostCard}
                style={{
                  marginHorizontal: hp(2),
                  marginVertical: hp(1),
                  paddingBottom: hp(2),
                }}>
                <View
                  style={{
                    marginTop: hp(4),
                    alignSelf: 'center',
                  }}>
                  <Text
                    style={{
                      color: '#fff',
                      fontSize: wp(4.5),
                      fontWeight: '500',
                    }}></Text>

                  <View
                    style={{
                      height: hp(28),
                      aspectRatio: 1 / 1,
                      alignSelf: 'center',
                      marginVertical: hp(2),
                      borderRadius: wp(3),
                    }}>
                    <Text
                      numberOfLines={3}
                      style={{
                        color: '#fff',
                        alignSelf: 'center',
                        textAlign: 'justify',
                      }}>
                      No posts to display
                    </Text>
                  </View>

                  <View style={{alignSelf: 'center'}}>
                    <Text
                      numberOfLines={3}
                      style={{
                        color: '#fff',
                        alignSelf: 'center',
                        textAlign: 'justify',
                      }}></Text>
                  </View>
                </View>
              </ImageBackground>
            )}
            keyExtractor={item => item.key}
            style={{marginVertical: hp(2)}}
          />
        </View>
      </ScrollView>
      <FooterComponent title="Home" />
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  categoryContainer: {
    paddingVertical: hp(2),
    height: hp(11),
    width: hp(11),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(6),
  },
  categoryIcon: {
    height: hp(4),
    width: hp(4),
    alignSelf: 'center',
    tintColor: '#706F6F',
    marginBottom: hp(4),
  },
  categoryName: {
    color: '#706F6F',
  },
  dropdown: {},
});

//make this component available to the app
export default HomeScreen;
