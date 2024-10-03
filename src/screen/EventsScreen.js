/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react/self-closing-comp */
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
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

//images
import backgroundDesign_2 from '../provider/local_Image_Provider/png/backgroundDesign_2.png';
import PostImage from '../provider/local_Image_Provider/png/Image.png';
import Design from '../provider/local_Image_Provider/png/Design.png';
import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import globe from '../provider/local_Image_Provider/png/globe.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import popularDirectory from '../provider/local_Image_Provider/png/popularDirectory.png';
import Search from '../provider/local_Image_Provider/png/search.png';
import pin from '../provider/local_Image_Provider/png/pin.png';
import FooterComponent from '../component/FooterComponent';
import {SafeAreaView} from 'react-native-safe-area-context';
import {BASE_URL, makeRequest} from '../api/ApiInfo';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import ReactNativeModal from 'react-native-modal';
import {CountryContext} from '../provider/Context';
import {useIsFocused} from '@react-navigation/native';

// import {TextInput} from 'react-native-paper';

// create a component
const Events = props => {
  const [search, setSearch] = useState('');
  const [selectedTab, setSelectedTab] = useState(1);
  const [profile, setProfile] = useState([]);
  const [events, setEvents] = useState([]);
  const [popularEvents, setPopularEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [country, setCountry] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(false); // State to manage loading
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const {selectedCountry, setSelectedCountry} = useContext(CountryContext);

  const focus = useIsFocused();

  //   Tab Functionality
  const handleChangeTab = () => {
    setSelectedTab(1);
  };

  const handleChangeTab2 = () => {
    setSelectedTab(2);
  };

  useEffect(() => {
    if (focus) {
      getEvent();
    }
  }, [selectedCountry?.id]);

  useEffect(() => {
    getDetail();
    getCountry();
  }, []);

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

  const getEvent = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('event_listing');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          const data = selectedCountry?.id
            ? Data.filter(
                item => item.country === selectedCountry.id?.toString(),
              )
            : Data;

          setEvents(data);
          setPopularEvents(
            data.filter(
              item =>
                item?.status === 'on' && item?.event_status === 'Upcoming',
            ),
          );
          setUpcomingEvents(
            data.filter(item => item?.event_status === 'Upcoming'),
          );
          setPastEvents(data.filter(item => item?.event_status === 'Past'));
        }
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const getDetail = async () => {
    try {
      const response = await makeRequest('get_profile');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setProfile(Data);
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const updateSearch = search => {
    setSearch(search);
  };

  // Filter events data based on search query
  const filteredEvents = events.filter(item =>
    item?.name.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const popularItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => handleDetails(item?.id)}
        activeOpacity={0.5}
        style={{marginHorizontal: hp(2), marginBottom: hp(9)}}>
        <Image
          source={homePostCard}
          style={{
            height: hp(25),
            aspectRatio: 1 / 1,
            marginVertical: hp(1),
            borderRadius: wp(4),
          }}
        />
        <View
          style={{
            position: 'absolute',
            marginTop: hp(3),
            marginHorizontal: wp(3),
          }}>
          <Image
            source={{uri: item?.images}}
            style={{
              height: hp(25),
              aspectRatio: 1 / 1,
              borderRadius: wp(3),
            }}
          />

          <View style={{position: 'absolute', alignSelf: 'flex-end'}}>
            <View
              style={{
                backgroundColor: '#fff',
                // paddingVertical: hp(2),
                // paddingHorizontal: wp(2),
                height: hp(9),
                width: wp(13),
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: wp(100),
                marginHorizontal: wp(2),
                marginTop: hp(1),
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  color: '#6C3082',
                  textTransform: 'uppercase',
                }}>
                {item?.month} {'\n'}
                <Text>{item?.new_date}</Text>
              </Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: '#fff',
              paddingHorizontal: wp(3.7),
              paddingVertical: hp(1.2),
              marginTop: hp(-3),
              marginHorizontal: wp(5),
              alignItems: 'center',
              borderRadius: wp(3),
              elevation: 5,
            }}>
            <Text
              style={{
                color: '#D60B52',
                marginBottom: hp(1),
                textTransform: 'uppercase',
                fontSize: wp(3.5),
                textAlign: 'center',
              }}>
              {/* {item?.name.slice(0, 2).join(' ')}
              {Array.isArray(item?.name) ? item.name.slice(0, 14).join(' ') : item?.name.slice(0, 14)} */}
              {Array.isArray(item?.name)
                ? item.name.length > 14
                  ? item.name.slice(0, 14).join(' ') + '...'
                  : item.name.slice(0, 14).join(' ')
                : item?.name.length > 14
                ? item.name.slice(0, 14) + '...'
                : item?.name.slice(0, 14)}
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={pin} style={{width: hp(2), aspectRatio: 1 / 1}} />
              <Text
                style={{
                  marginLeft: wp(0.5),
                  color: '#8F959D',
                  fontSize: wp(3.5),
                  fontStyle: 'italic',
                  textAlign: 'center',
                }}>
                {item?.location}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const postItem = ({item}) => {
    return (
      <View style={{marginHorizontal: hp(2)}}>
        <TouchableOpacity
          onPress={() => handleDetails(item?.id)}
          // onPress={() => alert('coming')}
          style={{
            paddingVertical: hp(2.5),
            paddingHorizontal: wp(4),
            flexDirection: 'row',
            borderRadius: wp(6),
            marginVertical: hp(1),
            borderWidth: 1,
            borderColor: '#DEDEDE',
            flex: 1,
          }}>
          <Image
            source={{uri: item?.images}}
            resizeMode="cover"
            style={{
              width: wp(22),
              aspectRatio: 1 / 1,
              borderRadius: wp(3),
              alignSelf: 'center',
            }}
          />

          <View
            style={{
              width: wp(0.5),
              backgroundColor: '#000',
              marginHorizontal: wp(2),
            }}></View>

          <View style={{flex: 1}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View style={{alignSelf: 'center', flex: 1}}>
                <Text
                  style={{
                    color: '#D60B52',
                    fontSize: wp(4),

                    textTransform: 'uppercase',
                  }}>
                  {/* {item?.name} */}
                  {Array.isArray(item?.name)
                    ? item.name.length > 14
                      ? item.name.slice(0, 14).join(' ') + '...'
                      : item.name.slice(0, 14).join(' ')
                    : item?.name.length > 14
                    ? item.name.slice(0, 14) + '...'
                    : item?.name.slice(0, 14)}
                </Text>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Image
                    source={pin}
                    style={{width: hp(2), aspectRatio: 1 / 1}}
                  />
                  <Text
                    style={{
                      color: '#8F959D',
                      fontSize: wp(4),
                      // marginTop: hp(0.5),
                      fontStyle: 'italic',
                      marginLeft: wp(1),
                    }}>
                    {item?.location}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  backgroundColor: '#6C3082',
                  // paddingVertical: hp(2),
                  height: hp(9),
                  // paddingHorizontal: wp(4),
                  width: wp(15),
                  alignItems: 'center',
                  borderRadius: wp(100),
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    textAlign: 'center',
                    color: '#fff',
                    textTransform: 'uppercase',
                  }}>
                  {/* 12{'\n'} */}
                  {item?.month}
                  {'\n'}
                  <Text>{item?.new_date}</Text>
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: hp(0.5),
              }}>
              <TouchableOpacity onPress={() => handleDetails(item?.id)}>
                <Text
                  style={{
                    color: '#6C3082',
                    fontSize: wp(3.5),
                    //   fontStyle: 'italic',
                    // marginTop: hp(1),
                    textTransform: 'uppercase',
                  }}>
                  Read More
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const handleDetails = id => {
    props.navigation.navigate('EventsDetails', {id});
  };

  const handleUpcoming = () => {
    props.navigation.navigate('Upcoming');
  };

  const handlePopular = () => {
    props.navigation.navigate('Popular');
  };

  return loading ? (
    <View style={{marginHorizontal: wp(4), marginVertical: hp(2)}}>
      {/* Shimmer effect for WE ARE WeUNITE */}
      <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        style={{width: '100%', height: hp(5), marginVertical: hp(2)}}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for other text */}
      <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        style={{width: '80%', height: hp(8), marginVertical: hp(2)}}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for category */}
      <FlatList
        data={[1, 2, 3, 4, 5]} // Placeholder data
        renderItem={() => (
          <ShimmerPlaceholder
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
            <ShimmerPlaceholder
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
            <ShimmerPlaceholder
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
        <View>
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
                fontFamily: 'Lobster-Regular',
                flex: 1,
              }}>
              Hey {profile.first_name}, what are you {'\n'}exploring today,
              Lovely?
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
                    selectedCountry?.image
                      ? {uri: selectedCountry?.image}
                      : globe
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
        </View>

        {/* {isDropdownVisible && (
          // Render your dropdown component here
          <View style={styles.dropdown}>
            Dropdown content goes here
            <Text>UAE</Text>
            <Text>KSA</Text>
          </View>
        )} */}

        <View style={styles.SearchContainer}>
          <TouchableOpacity>
            <Image source={Search} style={styles.headerImage} />
          </TouchableOpacity>
          <TextInput
            placeholder="SEARCH EVENTS..."
            placeholderTextColor={'rgba(177, 177, 177, 1)'}
            style={styles.searchText}
            onChangeText={updateSearch} // Call updateSearch when text changes
            value={search} // Pass the search state as value to the input field
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginTop: hp(-8), flex: 1}}>
        {search === '' ? (
          <View>
            {/* Popular... */}
            <View
              style={{
                // marginTop: hp(-8),
                marginHorizontal: wp(6),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View>
                <Text
                  style={{
                    textTransform: 'uppercase',
                    color: '#6C3082',
                    fontSize: wp(4.5),
                    letterSpacing: wp(0.5),
                  }}>
                  Popular Events
                </Text>
                <Image
                  source={Design}
                  resizeMode="contain"
                  style={{
                    //   marginTop: hp(1),
                    height: hp(3),
                    aspectRatio: 4 / 1,
                    //   alignSelf: 'center',
                  }}
                />
              </View>
              <TouchableOpacity onPress={handlePopular}>
                <Text
                  style={{
                    color: '#8F959D',
                    fontSize: wp(4),
                    fontWeight: '500',
                  }}>
                  View All
                </Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={popularEvents}
              showsHorizontalScrollIndicator={false}
              ListEmptyComponent={() => (
                <Text
                  style={{
                    color: '#000',
                    textAlign: 'center',
                    marginVertical: hp(2),
                    marginLeft: wp(10),
                  }}>
                  No popular events found!
                </Text>
              )}
              renderItem={popularItem}
              horizontal={true}
              keyExtractor={item => item?.key}
              style={{marginBottom: hp(2)}}
            />

            <View style={styles.tabSection}>
              <TouchableOpacity
                style={{
                  backgroundColor: selectedTab === 1 ? '#F1E8ED' : '#fff',
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: wp(100),
                }}
                onPress={handleChangeTab}>
                <Text
                  style={[
                    styles.tabText,
                    {
                      textAlign: 'justify',
                      fontWeight: '400',
                      color: selectedTab === 1 ? '#6C3082' : '#D90E55',
                    },
                    // selectedTab === 1 && {fontWeight: '900'},
                  ]}>
                  Current Events
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  backgroundColor: selectedTab === 2 ? '#F1E8ED' : '#fff',
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: wp(100),
                }}
                onPress={handleChangeTab2}>
                <Text
                  style={[
                    styles.tabText,
                    {
                      textAlign: 'justify',
                      fontWeight: '400',
                      color: selectedTab === 2 ? '#6C3082' : '#D90E55',
                    },
                    // selectedTab === 2 && {fontWeight: '900'},
                  ]}>
                  Past Events
                </Text>
              </TouchableOpacity>
            </View>

            {selectedTab === 1 ? (
              <View style={{marginTop: hp(2)}}>
                <View
                  style={{
                    marginHorizontal: wp(6),
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <View>
                    <Text
                      style={{
                        textTransform: 'uppercase',
                        color: '#6C3082',
                        fontSize: wp(4.5),
                        letterSpacing: wp(0.5),
                      }}>
                      Upcoming Events
                    </Text>
                    <Image
                      source={Design}
                      resizeMode="contain"
                      style={{
                        //   marginTop: hp(1),
                        height: hp(3),
                        aspectRatio: 4 / 1,
                        //   alignSelf: 'center',
                      }}
                    />
                  </View>
                  {/* <TouchableOpacity onPress={handleUpcoming}>
                    <Text
                      style={{
                        color: '#8F959D',
                        fontSize: wp(4),
                        fontWeight: '500',
                      }}>
                      View All
                    </Text>
                  </TouchableOpacity> */}
                </View>
                <FlatList
                  data={upcomingEvents}
                  showsVerticalScrollIndicator={false}
                  ListEmptyComponent={() => (
                    <Text
                      style={{
                        color: '#000',
                        textAlign: 'center',
                        marginVertical: hp(2),
                      }}>
                      No upcoming events found!
                    </Text>
                  )}
                  renderItem={postItem}
                  keyExtractor={item => item?.key}
                  style={{marginBottom: hp(2)}}
                />
              </View>
            ) : selectedTab === 2 ? (
              <FlatList
                data={pastEvents}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                  <Text
                    style={{
                      color: '#000',
                      textAlign: 'center',
                      marginVertical: hp(2),
                    }}>
                    No past events found!
                  </Text>
                )}
                renderItem={postItem}
                keyExtractor={item => item?.key}
                style={{marginBottom: hp(2)}}
              />
            ) : null}
          </View>
        ) : (
          <FlatList
            data={filteredEvents}
            showsVerticalScrollIndicator={false}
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

      <FooterComponent title="Events" />
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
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
  tabSection: {
    flex: 1,
    height: hp(7),
    elevation: 5,
    // width: '80%',
    borderWidth: 1,
    marginVertical: hp(1),
    flexDirection: 'row',
    justifyContent: 'space-around',
    // alignItems: 'center',
    // alignSelf: 'center',
    borderRadius: wp(100),
    borderColor: '#DEDEDE',
    backgroundColor: '#fff',
    marginHorizontal: wp(6),
  },
  tabText: {
    fontSize: wp(4),
    fontFamily: 'Roboto-Bold',
    textTransform: 'uppercase',
    // fontWeight: '500',
  },
});

//make this component available to the app
export default Events;
