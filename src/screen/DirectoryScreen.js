/* eslint-disable react-native/no-inline-styles */
//import liraries
import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  TextInput,
  ImageBackground,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import {SearchBar} from '@rneui/themed';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';

//images
import backgroundDesign_2 from '../provider/local_Image_Provider/png/backgroundDesign_2.png';
import PostImage from '../provider/local_Image_Provider/png/Image.png';
import Design_2 from '../provider/local_Image_Provider/png/Design_2.png';
import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import globe from '../provider/local_Image_Provider/png/globe.png';
import profilePhoto from '../provider/local_Image_Provider/png/profilePhoto.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import Search from '../provider/local_Image_Provider/png/search.png';
import AllIcon from '../provider/local_Image_Provider/png/All.png';
import AllIcon2 from '../provider/local_Image_Provider/png/All_icon2.png';

import FooterComponent from '../component/FooterComponent';
import {SafeAreaView} from 'react-native-safe-area-context';
import {makeRequest} from '../api/ApiInfo';
import {useIsFocused} from '@react-navigation/native';
import {async_keys, getData} from '../api/UserPreference';
import ReactNativeModal from 'react-native-modal';
import {CategoryContext, CountryContext} from '../provider/Context';
// import {TextInput} from 'react-native-paper';

// create a component
const Directory = props => {
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState([]);
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(true); // State to manage loading
  const [category, setCategory] = useState([]);
  const [popular, setPopular] = useState([]);
  const [searchDirectory, setSearchDirectory] = useState([]);
  const [directory, setDirectory] = useState([]);
  console.log('dd', directory);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const {selectedCountry, setSelectedCountry} = useContext(CountryContext);
  const {selectedCategory, setSelectedCategory} = useContext(CategoryContext);

  const focus = useIsFocused();
  useEffect(() => {
    getDetail();
  }, [focus]);

  useEffect(() => {
    if (focus) {
      getDirectory();
    }
  }, [selectedCountry?.id, selectedCategory?.id]);

  useEffect(() => {
    getBusinessCategory();
    getCountry();
  }, []);

  const getDetail = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('get_profile');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setProfile(Data);
          console.log(Data);
          setLoading(false);
        }
      }
      setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
  };

  const getDirectory = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('directory');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          let data = [...Data];
          setPopular(Data.filter(item => item?.Is_featured === 'on'));
          setSearchDirectory(Data);
          if (selectedCountry?.id && selectedCategory?.id) {
            data = Data.filter(item => {
              item.country === selectedCountry.id?.toString() &&
                item.cetogry === selectedCategory.id?.toString();
            });
          } else if (selectedCountry?.id) {
            data = Data.filter(
              item => item.country === selectedCountry.id?.toString(),
            );
          } else if (selectedCategory?.id) {
            data = Data.filter(
              item => item.cetogry === selectedCategory.id?.toString(),
            );
          } else {
            data = Data;
          }
          setDirectory(data);
        }
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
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

  const updateSearch = search => {
    setSearch(search);
  };

  // Filter directory data based on search query
  const filteredDirectory = searchDirectory.filter(item =>
    item?.title.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const categoryItem = ({item}) => {
    // const categoryNameWords = item.name.split(' ');
    // const categoryNameWords = item.name.split(/[\s&]+/);
    // const categoryNameParts = item.name.split(' & ');
    return (
      <View style={{marginHorizontal: wp(2), flex: 1}}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={['#F1E8ED', '#FBE7EE']}
          style={{borderRadius: wp(6), alignItems: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              if (selectedCategory?.id === item.id) {
                setSelectedCategory({});
              } else {
                setSelectedCategory(item);
              }
            }}
            style={[
              styles.categoryContainer,
              selectedCategory?.id === item.id && {backgroundColor: 'purple'},
            ]}>
            {item?.name === 'All' ? (
              <Image
                source={AllIcon2}
                resizeMode="contain"
                style={[
                  styles.categoryIconAll,
                  selectedCategory?.id === item.id && {tintColor: '#fff'},
                ]}
              />
            ) : (
              <Image
                source={{uri: item?.images}}
                resizeMode="contain"
                style={[
                  styles.categoryIcon,
                  selectedCategory?.id === item.id && {tintColor: '#fff'},
                ]}
              />
            )}
            {/* <Image
              source={{uri: item?.images}}
              resizeMode="contain"
              style={[
                styles.categoryIcon,
                selectedCategory?.id === item.id && {tintColor: '#fff'},
              ]}
            /> */}
          </TouchableOpacity>
        </LinearGradient>
        {/* <View style={{flex: 1, alignSelf: 'center', marginTop: hp(1)}}>
          {categoryNameWords.map((word, index) => (
            <Text
              key={index}
              style={[
                styles.categoryName,
                selectedCategory?.id === item.id && {color: 'purple'},
              ]}>
              {word}
            </Text>
          ))}
        </View> */}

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

        {/* <Text style={[
    styles.categoryName,
    selectedCategory?.id === item.id && {color: 'purple'},
]}>
    {item?.name.includes('&') ? (
        <>
            {item.name.split('&')[0].split(' ').length > 1 ? (
                item.name.split('&')[0].split(' ')[0] // Take only the first word
            ) : (
                item.name.split('&')[0] // Otherwise, take the whole part
            )}
            {' &\n'}
            {item.name.split('&')[1]}
        </>
    ) : (
        item.name.includes(' ') ? (
            item.name.split(' ').map((part, index) => (
                <Text key={index}>
                    {part}
                    {index !== item.name.split(' ').length - 1 && '\n'}
                </Text>
            ))
        ) : (
            item.name
        )
    )}
</Text> */}
      </View>
    );
  };

  const popularItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => handleDetails(item?.id)}
        style={{
          marginHorizontal: wp(2),
          marginVertical: hp(2),
          // borderWidth: 1,
        }}>
        <Image
          source={{uri: item?.image}}
          // resizeMode="co"
          style={{height: hp(20), aspectRatio: 1 / 0.6, borderRadius: wp(3)}}
        />
      </TouchableOpacity>
    );
  };

  const postItem = ({item}) => {
    return (
      <View style={{marginHorizontal: hp(2)}}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={['#F1E8ED', '#FBE7EE']}
          style={{borderRadius: wp(6), marginVertical: hp(1)}}>
          <TouchableOpacity
            onPress={() => handleDetails(item?.id)}
            style={{
              paddingVertical: hp(2),
              paddingHorizontal: wp(4),
              flexDirection: 'row',
            }}>
            {/* <View style={{borderRadius: wp(3), borderWidth: wp(.2)}}> */}
            <Image
              source={{uri: item?.image}}
              resizeMode={Platform.OS === 'ios' ? 'stretch' : 'contain'}
              borderRadius={wp(3)}
              // style={{
              //   width: wp(25),
              //   height: hp(10.5),
              //   borderRadius: wp(3),
              //    backgroundColor: "#fff",
              //   //  borderWidth: wp(.1),
              //   //  aspectRatio: 12 / 10,
              //   // aspectRatio: 1.2/1,
              //   alignSelf: 'center',
              // }}

              // style={Platform.select({
              //   ios: [styles.imagecontainer, {paddingVertical: hp(2)}],
              //   android: styles.imagecontainer,
              // })}
              style={Platform.select({
                ios: {
                  // width: wp(25),
                  height: hp(10.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                  backgroundColor: '#fff',
                  alignSelf: 'center',
                },
                android: {
                  // width: wp(25),
                  height: hp(10.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                  backgroundColor: '#fff',
                  alignSelf: 'center',
                },
              })}
            />
            {/* </View> */}
            <View style={{marginLeft: wp(4), alignSelf: 'center', flex: 1}}>
              <Text
                numberOfLines={1}
                style={{
                  color: '#D60B52',
                  fontSize: wp(4.5),
                  textTransform: 'uppercase',
                  // borderWidth: wp(0.3),
                  // width: wp(55),
                  fontFamily: "Poppins-Regular",
                  letterSpacing: wp(.17)
                }}>
                {item?.title}
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  color: '#706F6F',
                  fontSize: wp(3.9),
                  fontStyle: 'italic',
                  marginTop: hp(0.4),
                  marginBottom: hp(0.5),
                  fontFamily: "Poppins-Regular",
                }}>
                {item?.posted_by}
              </Text>
              {/* <Text
                numberOfLines={1}
                style={{color: '#6B6B6B', fontSize: wp(4)}}>
                {item?.Offer}
               
              </Text> */}
            </View>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  };

  const handleDetails = id => {
    props.navigation.navigate('DirectoryDetails', {id});
  };

  return loading ? (
    <View style={{marginHorizontal: wp(4), marginVertical: hp(2)}}>
      {/* Shimmer effect for WE ARE WeUNITE */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{width: '100%', height: hp(5), marginVertical: hp(2)}}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for other text */}
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{width: '80%', height: hp(8), marginVertical: hp(2)}}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for category */}
      <FlatList
        data={[1, 2, 3, 4, 5]} // Placeholder data
        renderItem={() => (
          <ShimmerPlaceHolder
            LinearGradient={LinearGradient}
            style={{
              height: hp(10),
              width: hp(10),
              marginBottom: hp(2),
              marginHorizontal: wp(2),
              marginVertical: wp(2),
            }}
            autoRun={true}
            visible={false}
          />
        )}
        keyExtractor={(_, index) => index.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      />
      {/* Shimmer effect for popular */}
      <FlatList
        showsHorizontalScrollIndicator={false}
        data={[1, 2, 3]} // Placeholder data
        horizontal={true}
        renderItem={() => (
          <View style={{marginVertical: hp(2)}}>
            <ShimmerPlaceHolder
              LinearGradient={LinearGradient}
              style={{
                height: hp(20),
                aspectRatio: 1 / 0.6,
                marginVertical: hp(2),
                marginHorizontal: wp(2),
                borderRadius: wp(4),
              }}
              autoRun={true}
              visible={false}
            />
          </View>
        )}
        keyExtractor={(_, index) => index.toString()}
      />
      {/* Shimmer effect for popular */}
      <FlatList
        data={[1, 2, 3]} // Placeholder data
        renderItem={() => (
          <View style={{marginVertical: hp(2)}}>
            <ShimmerPlaceHolder
              LinearGradient={LinearGradient}
              style={{
                height: hp(15),
                width: '90%',
                // marginBottom: hp(2),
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
        source={backgroundDesign_2}
        style={{
          height: hp(30),
          aspectRatio: 1 / 1,
          alignSelf: 'flex-end',
          resizeMode: 'contain',
          marginRight: wp(-3),
        }}
      />
      {/* Header... */}
      <View
        // style={{
        //   position: 'absolute',
        //   flex: 1,
        //   width: '100%',
        //   paddingVertical: hp(2),
        // }}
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
            // borderWidth: 1,
            // marginHorizontal: wp(2),
            paddingHorizontal: hp(3),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          {/* <AuthHeader title="Home" /> */}
          <Text
            style={{
              color: '#D60B52',
              fontSize: wp(4.5),
              fontWeight: '500',
              fontFamily: 'Lobster-Regular',
              flex: 1,
              // fontStyle: 'italic',
            }}>
            Hey {profile.first_name}, what are you {'\n'}
            exploring today, Lovely?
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
          resizeMode="contain"
          style={{width: '30%', alignSelf: 'center', marginTop: hp(-1)}}
        />

        <View style={styles.SearchContainer}>
          <TouchableOpacity>
            <Image source={Search} style={styles.headerImage} />
          </TouchableOpacity>
          <TextInput
            placeholder="SEARCH DIRECTORY..."
            placeholderTextColor={'rgba(177, 177, 177, 1)'}
            style={styles.searchText}
            onChangeText={updateSearch} // Call updateSearch when text changes
            value={search} // Pass the search state as value to the input field
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginTop: hp(-8)}}>
        {search === '' ? (
          <View>
            <FlatList
              showsHorizontalScrollIndicator={false}
              data={category}
              renderItem={categoryItem}
              horizontal={true}
              keyExtractor={item => item?.key}
              style={{marginBottom: hp(2), marginLeft: wp(4)}}
            />
            <FlatList
              showsHorizontalScrollIndicator={false}
              data={popular}
              renderItem={popularItem}
              horizontal={true}
              keyExtractor={item => item?.key}
              style={{marginBottom: hp(1), marginLeft: wp(4)}}
            />
            <FlatList
              showsVerticalScrollIndicator={false}
              data={directory}
              renderItem={postItem}
              ListEmptyComponent={() => (
                <View style={{alignItems: 'center'}}>
                  <Text style={{color: '#000'}}>No data found!</Text>
                </View>
              )}
              keyExtractor={item => item?.key}
              style={{marginBottom: hp(2)}}
            />
          </View>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={filteredDirectory}
            ListEmptyComponent={() => (
              <View style={{alignItems: 'center'}}>
                <Text style={{color: '#000'}}>No data found!</Text>
              </View>
            )}
            renderItem={postItem}
            keyExtractor={item => item?.key}
            style={{marginBottom: hp(2)}}
          />
        )}
      </ScrollView>

      <FooterComponent title="Directory" />
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchText: {
    flex: 1,
    height: hp(6),
    // fontWeight: 'bold',
    fontFamily: 'Roboto-Bold',
    fontSize: 16,
    color: '#B1B1B1',
  },
  headerImage: {
    height: hp(3.6),
    aspectRatio: 1 / 1,
    // width: wp(6.5),
  },
  SearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: hp(1),
    backgroundColor: '#fff',
    marginHorizontal: wp(5),
    paddingHorizontal: hp(2),
    borderRadius: hp(3),
    elevation: 4,
    shadowRadius: 100,
    shadowColor: '#7F7F7F',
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
  tt: {
    width: wp(20),
  },
  imagecontainer: {
    width: wp(25),
    height: hp(10.5),
    borderRadius: wp(3),
    backgroundColor: '#fff',
    alignSelf: 'center',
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
  dropdown: {
    position: 'absolute',
    top: hp(10), // Adjust this value to position the dropdown as needed
    right: wp(2), // Adjust this value to position the dropdown as needed
    backgroundColor: '#fff',
    padding: hp(2),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#ccc',
    elevation: 5,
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
});

//make this component available to the app
export default Directory;
