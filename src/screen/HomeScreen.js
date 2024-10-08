
/* eslint-disable react/self-closing-comp */
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
//import liraries
import React, {Component, useContext, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ImageBackground,
  Platform,
  Button,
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
import AllIcon from '../provider/local_Image_Provider/png/All.png';
import AllIcon2 from '../provider/local_Image_Provider/png/All_icon2.png';

import {makeRequest} from '../api/ApiInfo';
import {Dropdown} from 'react-native-element-dropdown';

import {useIsFocused} from '@react-navigation/native';
import {async_keys, getData} from '../api/UserPreference';
import ReactNativeModal from 'react-native-modal';
import {CategoryContext, CountryContext} from '../provider/Context';

// import Video from 'react-native-video';
import {Icon} from '@rneui/themed';
import {StatusBar} from 'react-native';
// import VideoPlayer from 'react-native-video-player';
import VideoPlayer from 'react-native-video';
// import {createThumbnail} from 'react-native-create-thumbnail';
// import RNThumbnail from 'react-native-thumbnail';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Iconss from 'react-native-vector-icons/Ionicons';
import IconHeart from 'react-native-vector-icons/FontAwesome';
import LikeButton from '../provider/local_Image_Provider/png/LikeButton.png';
import LikeButton1 from '../provider/local_Image_Provider/png/LikeButton1.png';
import UnLikeButton from '../provider/local_Image_Provider/png/UnLikeButton.png';
import { LogoutNavigator } from '../routes/StackNavigator';
import { LoginNavigator } from '../routes/StackNavigator';

// import { Item } from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import { CommonActions } from '@react-navigation/native';
// create a component

const HomeScreen = props => {
  const [category, setCategory] = useState([]);
  const [post, setpost] = useState([]);
  const [country, setCountry] = useState([]);
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(true); // State to manage loading
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isDropdownVisible1, setIsDropdownVisible1] = useState(false);
  const {selectedCountry, setSelectedCountry} = useContext(CountryContext);
  const {selectedCategory, setSelectedCategory} = useContext(CategoryContext);
  const [thumbnailUri, setThumbnailUri] = useState(false);
  const [thumbnails, setThumbnails] = useState([]);

  const [authToken, setAuthToken] = useState(null);

  useEffect(() => {
    const fetchAuthToken = async () => {
      const token = await getData(async_keys.auth_token);
      setAuthToken(token); // Set the token to state
    };

    fetchAuthToken(); // Call the function to fetch the token
  }, []);

  console.log("TOKEN", authToken)


  const handlePressAuthVerify = () => {
    if (authToken === null) {
      toggleDropdown1();
    } else {
      toggleDropdown();
    }
  };

  const handleCategorySelection = (item) => {
   
    if (authToken === null) {
      toggleDropdown1(); 
    } else {
    
      if (selectedCategory?.id === item?.id) {
        setSelectedCategory({}); 
      } else {
        setSelectedCategory(item); 
      }
      handleDirectory(); 
    }
  };




  const [expandedItems, setExpandedItems] = useState({}); // Track expansion state for each item
  const [readMoreItems, setReadMoreItems] = useState({});

  const toggleExpand = itemKey => {
    setExpandedItems(prevState => ({
      ...prevState,
      [itemKey]: !prevState[itemKey],
    }));
  };

  // Handle text layout to decide whether to show "read more" for each item
  const handleTextLayout = (e, itemKey) => {
    const {lines} = e.nativeEvent;

    if (lines.length > 3) {
      setReadMoreItems(prevState => ({
        ...prevState,
        [itemKey]: true, // Show "read more" only for this item
      }));
    } else {
      setReadMoreItems(prevState => ({
        ...prevState,
        [itemKey]: false, // Hide "read more" for this item
      }));
    }
  };

  ///////////////////////////////

  const focus = useIsFocused();
  useEffect(() => {
    getDetail();
  }, [focus]);

  useEffect(() => {
    getBusinessCategory();
    getHome();
    getCountry();
  }, []);

  // useEffect(() => {
  //   const generateThumbnail = async () => {
  //     try {
  //       const response = await createThumbnail({
  //         url: thumbnailUri ,
  //         timeStamp: 10000, // 10 seconds
  //       });
  //       console.log("MMMMMMMMMMMMMMMMMMMMMMM", response.path)
  //       setThumbnailUri(response.path);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   generateThumbnail();
  // }, [thumbnailUri]);

  // const generateThumbnail = async ()=>{

  // }

  const getDetail = async () => {
    try {
      // setLoading(true);
      const response = await makeRequest('get_profile');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setProfile(Data);
          console.log(Data);
          // setLoading(false);
        }
      }
      // setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
  };

  const getBusinessCategory = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('category');

      if (response) {
        const {Status, Data} = response;
        const allOption = {
          name: 'All',
          id: 0,
        };
        const categoryWithAll = [allOption, ...Data];

        if (Status === true) {
          setCategory(categoryWithAll);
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

      console.log('HHHHHHHHHHHH', response);

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          // fetchThumbnails(Data)
          setpost(Data.map(item => ({...item, paused: true})));
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  // const fetchThumbnails = async (data) => {
  //   const thumbnailPromises = data.map(async (item) => {
  //     console.log('Fetching thumbnail for:', item.src);
  //     try {
  //       if (item.type === 'video') {
  //         const thumbnail = await createThumbnail({
  //           url: item.src,
  //           timeStamp: 10000, // Optional: specify the timestamp for the thumbnail (in milliseconds)
  //         });

  //         return thumbnail;
  //       } else {
  //         console.log(`Skipping thumbnail creation for non-video item: ${item.src}`);
  //         return null;
  //       }
  //     } catch (e) {
  //       console.error(`Failed to create thumbnail for ${item.src}`, e);
  //       return null;
  //     }
  //   });

  //   try {
  //     const thumbnails = await Promise.all(thumbnailPromises);
  //     setThumbnails(thumbnails.filter((thumbnail) => thumbnail !== null));
  //   } catch (error) {
  //     console.error('Failed to generate thumbnails:', error);
  //   }
  // };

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
    // console.log("ewewe", item)
    // console.log('IMAGEEEEE', item?.images )
    // const categoryNameWords = item?.name?.split(' ');÷
    const truncateString = (str, num) => {
      if (str?.length <= num) {
        return str;
      }
      return str?.slice(0, num) + '...';
    };
    const truncatedString = truncateString(item?.name, 3);
    return (
      <View style={{marginHorizontal: wp(2), flex: 1}}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={['#F1E8ED', '#FBE7EE']}
          style={{borderRadius: wp(6), alignItems: 'center'}}>
          <TouchableOpacity
            onPress={handleCategorySelection}
            style={[
              styles.categoryContainer,
              selectedCategory?.id === item?.id && {backgroundColor: 'purple'},
            ]}>
            {item?.name === 'All' ? (
              <Image
                // source={AllIcon}
                source={AllIcon2}
                resizeMode="contain"
                style={[
                  styles.categoryIconAll,
                  selectedCategory?.id === item?.id && {tintColor: '#fff'},
                ]}
              />
            ) : (
              <Image
                source={{uri: item?.images}}
                resizeMode="contain"
                style={[
                  styles.categoryIcon,
                  selectedCategory?.id === item?.id && {tintColor: '#fff'},
                ]}
              />
            )}
            {/* <Image
              source={{uri: item.images}}
              resizeMode="contain"
              style={[
                styles.categoryIcon,
                selectedCategory?.id === item.id && {tintColor: '#fff'},
              ]}
            /> */}
          </TouchableOpacity>
        </LinearGradient>
        {/* <View style={{ flex: 1, alignSelf: 'center', marginTop: hp(1) }}>
        {categoryNameWords.map((word, index) => (
          <Text
            key={index}
            style={[
              styles.categoryName,
              selectedCategory?.id === item.id && { color: 'purple' },
            ]}>
            {word}
          </Text>
        ))}
      </View> */}
        {/* <Text
          numberOfLines={2}
          style={[
            styles.tt,
            styles.categoryName,
            selectedCategory?.id === item?.id && {
              color: 'purple',
            },
          ]}>
          {item?.name.includes('&') ? (
            <>
              {item?.name.split('&')[0]} &{'\n'}
              {item?.name.split('&')[1]}
            </>
          ) : item?.name.includes(' ') ? (
            item?.name.split(' ').map((part, index) => (
              <Text key={index}>
                {part}
                {index !== item?.name.split(' ').length - 1 && '\n'}
              </Text>
            ))
          ) : (
            item?.name
          )}
        </Text> */}
        <Text
          numberOfLines={2}
          style={[
            styles.tt,
            // styles.categoryName,
            {
              color: '#6C3082',
              fontFamily: 'Poppins-Regular',
              // fontSize: hp(1.5),

              fontSize: Platform.OS ? hp(1.2) : hp(1.5),
              marginTop: hp(0.5),
              // fontWeight: "600",
              width: hp(11),
              // borderWidth: wp(.1),
              alignSelf: 'center',
              // marginTop: hp(1),
              textAlign: 'center',
            },
            selectedCategory?.id === item?.id && {
              color: 'purple',
            },
          ]}>
          {item?.name.includes('&') ? (
            <>
              {item.name.split('&')[0]} &{'\n'}
              {item.name.split('&')[1]}
            </>
          ) : item.name.includes(' ') ? (
            item.name.split(' ').map((part, index) => (
              <Text key={index}>
                {part}
                {index !== item.name.split(' ').length - 1 && '\n'}
              </Text>
            ))
          ) : (
            item.name
          )}
        </Text>
      </View>
    );
  };

  const [isPlaying, setIsPlaying] = useState({});
  const [likes, setLikes] = useState({}); 

  // const togglePlay = itemKey => {
  //   setIsPlaying(prev => ({...prev, [itemKey]: !prev[itemKey]}));
  // };

  const toggleLike = itemKey => {
    setLikes(prev => ({
      ...prev,
      [itemKey]: !prev[itemKey], // Toggle like status
    }));
  };

  const [currentPlaying, setCurrentPlaying] = useState(null);

  const togglePlay = key => {
    if (currentPlaying === key) {
      setCurrentPlaying(null); // Stop playing if the same video is pressed
    } else {
      setCurrentPlaying(key); // Play the new video
    }
  };

  const [currentPlayingIndex, setCurrentPlayingIndex] = useState(null);

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 10,
    minimumViewTime: 500,
  }).current;

  const onViewableItemsChanged = useRef(({viewableItems}) => {
    if (viewableItems.length > 0) {
      const visibleIndex = viewableItems[0]?.index;
      console.log('Visible index:', visibleIndex);
      console.log('Currently visible items:', JSON.stringify(viewableItems));

      // Check if the currently visible video is different from the current playing index
      if (visibleIndex !== currentPlayingIndex) {
        // Set the new playing index and pause the old one
        setCurrentPlayingIndex(visibleIndex);
      }
    }
  }).current;

  const postItem = ({item, index}) => {
    const itemKey = item?.id; // Assuming `id` is unique for each item
   
    const isItemLiked = likes[itemKey];
    const isPlaying1 = currentPlayingIndex === index;
    console.log('POST DATA', item)
    setThumbnailUri(item?.src);
    console.log("wwerrrrrrrrrrrr", item);
    return (
      <ImageBackground
        borderRadius={wp(3)}
        source={homePostCard}
        style={{
          marginHorizontal: wp(3),
          marginVertical: hp(1),
          paddingBottom: hp(2),
          padding: wp(2),
        }}>
        <View
          style={{
            marginTop: hp(4),
            alignSelf: 'center',
          }}>
          <Text
            style={{
              color: '#fff',
              fontSize: wp(4),
              fontWeight: '500',
              marginHorizontal: wp(6),
            }}>
            {item?.new_date} {item?.month} {item?.year}
          </Text>

          {/*  */}

          <View
            style={{
              height: hp(40),
              aspectRatio: 0.9 / 1,
              alignSelf: 'center',
              marginVertical: hp(2),
              borderRadius: wp(3),
              backgroundColor: '#000',
              // justifyContent: 'center',
              // alignItems: 'center',
            }}>
            {item?.type === 'image' ? (
              <Image
                source={{uri: item?.src}}
                style={{
                  flex: 1,
                  height: hp(36),
                  aspectRatio: 1 / 1,
                  alignSelf: 'center',
                  marginVertical: hp(2),
                  borderRadius: wp(3),
                  marginHorizontal: wp(3),
                }}
              />
            ) : (
              <TouchableOpacity
                style={{
                  height: hp(40),
                  width: wp(71.7),
                  borderRadius: wp(3),
                  justifyContent: 'center',
                  alignSelf: 'center',
                }}
                onPress={() => togglePlay(itemKey)}>
               
               {isPlaying1 ? (
                <VideoPlayer
                  source={{
                    uri: item.src,
                  }}
                  style={{
                    height: hp(40),
                    width: wp(71.7),
                    borderRadius: wp(3),
                    backgroundColor: 'black',
                    justifyContent: 'center',
                    alignSelf: 'center',
                  }}
                  autoplay={isPlaying1}
                  paused={!isPlaying1}
                  
                  // thumbnail={{uri: item?.thumbnail}}
                  resizeMode="contain"
                  borderRadius={wp(3)}
                  mute={false}
                />
              ) : (
                <Image
                source={{ uri: item?.thumbnail }}
                style={{
                  height: hp(40),
                  width: wp(71.7),
                  borderRadius: wp(3),
                  backgroundColor: 'black',
                  justifyContent: 'center',
                  alignSelf: 'center',
                }}
              />
              )}
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={() => toggleLike(itemKey)}
              style={{
                // top: 0,
                // right: 0,
                // marginRight: wp(4),
                bottom: -14,
                left: 10,
                // top: 4,
                // backgroundColor: isItemLiked ? "#D60B52" : "#D3D3D3",
                // height: hp(4.5),
                // aspectRatio: 1 / 1,
                position: 'absolute',
                // alignItems: 'center',
                // justifyContent: 'center',
                // marginTop: hp(2),

                // borderRadius: wp(100),

                alignSelf: 'center',
              }}>
              {/* <IconHeart
                name={isItemLiked ? 'heart' : 'heart-o'} // 'heart' for filled, 'heart-o' for outline
                size={24}
                color={isItemLiked ? 'red' : '#fff'} // Change color based on liked status
              /> */}

              {isItemLiked ? (
                <Image
                  source={LikeButton1}
                  style={{height: hp(4), aspectRatio: 1 / 1}}
                />
              ) : (
                <Image
                  source={UnLikeButton}
                  style={{height: hp(4), aspectRatio: 1 / 1}}
                />
              )}
            </TouchableOpacity>
          </View>

          <View style={{marginHorizontal: wp(5.5)}}>
            <Text
              // numberOfLines={3}
              // numberOfLines={isExpanded ? undefined : 3}
              onTextLayout={e => handleTextLayout(e, itemKey)}
              numberOfLines={expandedItems[itemKey] ? undefined : 3}
              style={{
                // color: '#fff',
                // fontFamily: 'Poppins-Regular',
                // // alignSelf: 'center',
                // fontWeight: "400",
                // // alignContent: "center",
                // textAlign: 'left',

                // fontSize: hp(1.9),

                color: '#fff',
                // textAlign: 'center',
                // alignSelf: 'center',
                marginTop: hp(1),
                fontSize: wp(3.5),
                fontFamily: 'Poppins-Regular',
              }}>
              {item?.description}
            </Text>

            {readMoreItems[itemKey] && (
              <Text
                // onPress={toggleExpand}
                onPress={() => toggleExpand(itemKey)}
                style={{
                  // borderBottomWidth: wp(.1),
                  color: '#fff',
                  fontFamily: 'Poppins-Medium',
                  alignSelf: 'flex-start',
                  textAlign: 'center',
                  fontSize: hp(1.9),
                  marginTop: hp(0.3),
                  textDecorationLine: 'underline',
                }}>
                {/* {isExpanded ? 'show less' : 'read more'} */}
                {expandedItems[itemKey] ? 'show less' : 'read more'}
              </Text>
            )}
          </View>

          {/* <ExpandableText description={item?.description} /> */}
        </View>
      </ImageBackground>
    );
  };

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const toggleDropdown1 = () => {
    setIsDropdownVisible1(!isDropdownVisible1);
  };

  const handleDirectory = () => {
    props.navigation.navigate('Directory');
  };

  const ListHeader = () => (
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
        We Unite
      </Text>
      <Text
        style={{
          marginTop: hp(2),
          color: '#828282',
          textAlign: 'center',
          alignSelf: 'center',
          fontSize: wp(3.5),
          fontFamily: 'Poppins-Regular',
        }}>
        WeUnite is devoted to creating a welcoming space, uniting women across
        diverse backgrounds and industries to uplift and empower each other...
      </Text>
      <Image
        source={Design_2}
        resizeMode="contain"
        style={{width: '60%', marginVertical: hp(2), alignSelf: 'center'}}
      />

      {/* Horizontal Category FlatList */}
      <FlatList
        showsHorizontalScrollIndicator={false}
        data={category}
        renderItem={categoryItem}
        horizontal={true}
        keyExtractor={item => item.key}
        style={{marginBottom: hp(2)}}
      />
    </View>
  );

  return loading ? (
    ''
  ) : (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <Image
        source={backgroundDesign_1}
        style={{height: hp(12), aspectRatio: 1 / 1, alignSelf: 'flex-end'}}
      />

      {/* Header.... */}
      <View
        style={Platform.select({
          ios: {
            position: 'absolute',
            flex: 1,
            width: '100%',
            paddingVertical: hp(2),
            top: 57,
          },
          android: {
            position: 'absolute',
            flex: 1,
            width: '100%',
            paddingVertical: hp(2),
          },
        })}>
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
              flex: 1,
            }}>
            {/* Hey {profile?.first_name}, how are you? */}
            Ahlan Wa Sahlan {profile?.first_name}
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
            <TouchableOpacity onPress={handlePressAuthVerify}>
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
                style={Platform.select({
                  ios: {
                    position: 'absolute',
                    top: hp(10), // Adjust this value to position the dropdown as needed
                    right: wp(6), // Adjust this value to position the dropdown as needed
                    backgroundColor: '#fff',
                    padding: hp(2),
                    borderRadius: wp(2),
                    borderWidth: 1,
                    borderColor: '#ccc',
                    elevation: 5,
                    zIndex: 999,
                  },
                  android: {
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
                  },
                })}
                // style={{
                //   position: 'absolute',
                //   top: hp(8), // Adjust this value to position the dropdown as needed
                //   right: wp(2), // Adjust this value to position the dropdown as needed
                //   backgroundColor: '#fff',
                //   padding: hp(2),
                //   borderRadius: wp(2),
                //   borderWidth: 1,
                //   borderColor: '#ccc',
                //   elevation: 5,
                //   zIndex: 999,
                // }}
              >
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
                    marginLeft: wp(1),
                    marginVertical: hp(0.5),
                  }}>
                  All
                </Text>

                {country?.map(item => (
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

 {/* Options for logout */}

            <ReactNativeModal
              onBackButtonPress={() => setIsDropdownVisible1(false)}
              onBackdropPress={() => setIsDropdownVisible1(false)}
              isVisible={isDropdownVisible1}>
              <View
                style={Platform.select({
                  ios: {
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
                  android: {
                    position: 'absolute',
                    left: 0,
                    right: 0,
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
  
  <TouchableOpacity onPress={() => props.navigation.navigate('SignIn' )}  style={{borderLeftWidth: wp(.2), borderColor: "#000", paddingHorizontal: wp(16.1),paddingVertical: hp(2), borderBottomRightRadius: wp(2), alignItems: "center"}}><Text style={{ color: '#555',
                    fontFamily: "Poppins-Medium",
                    textAlign: "center",
                    fontSize: hp(1.9),}}>SignIn</Text></TouchableOpacity>
</View>
              </View>
            </ReactNativeModal>
          </View>
        </View>

        <Image
          source={Design_3}
          resizeMode="contain"
          style={{width: '30%', alignSelf: 'center', marginTop: hp(-1)}}
        />
    

     
      </View>
      <FlatList
          data={post}
          renderItem={postItem}
          ListHeaderComponent={ListHeader} // Header instead of ScrollView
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
          keyExtractor={(item, index) =>
            item?.id?.toString() || index.toString()
          }
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          onScroll={() => console.log('Scrolling...')} // Add this for debugging scroll
          // style={{marginVertical: hp(2)}}
        />
      {/* <View style={{position: "absolute", alignSelf: "center", width: wp(100), bottom: 0}}> */}
      <FooterComponent title="Home" />
      {/* </View> */}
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
    // height: hp(6),
    // aspectRatio: 1 / 1,
    // // width: hp(8),
    // alignSelf: 'center',
    // tintColor: '#706F6F',
    // height: hp(6.5),
    height: hp(9),
    aspectRatio: 1 / 1,
    // width: hp(8),
    alignSelf: 'center',
    tintColor: '#706F6F',
  },
  categoryIconAll: {
    // height: hp(6),
    // aspectRatio: 1 / 1,
    // // width: hp(8),
    // alignSelf: 'center',
    // tintColor: '#706F6F',
    // height: hp(6.5),
    height: hp(9),
    aspectRatio: 1 / 1,
    // width: hp(8),
    alignSelf: 'center',
    // tintColor: '#706F6F',
  },
  tt: {
    width: wp(20),
  },
  categoryName: {
    // borderWidth: wp(.1),
    color: '#6C3082',
    fontFamily: 'Poppins-Regi',
    fontSize: hp(1.5),
    marginTop: hp(0.5),
    // fontWeight: "600",
    width: hp(11),
    // borderWidth: wp(.1),
    alignSelf: 'center',
    // marginTop: hp(1),
    textAlign: 'center',
  },
  dropdown: {},
});

//make this component available to the app
export default HomeScreen;
