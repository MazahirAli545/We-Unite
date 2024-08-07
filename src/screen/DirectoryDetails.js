/* eslint-disable react-native/no-inline-styles */
//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  Linking,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import AuthHeader from '../component/AuthHeader';
// import LinearGradient from 'react-native-linear-gradient';
import PostImage from '../provider/local_Image_Provider/png/Image.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import Design from '../provider/local_Image_Provider/png/Design.png';
import Facebook from '../provider/local_Image_Provider/png/Facebook.png';
import Instagram from '../provider/local_Image_Provider/png/Instagram.png';
import Linkedin from '../provider/local_Image_Provider/png/Linkedin.png';
import TikTok from '../provider/local_Image_Provider/png/TikTok.png';
import LinearGradient from 'react-native-linear-gradient';
import {makeRequest} from '../api/ApiInfo';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {SafeAreaView} from 'react-native-safe-area-context';
import FooterComponent from '../component/FooterComponent';

// create a component
const DirectoryDetails = props => {
  const [loading, setLoading] = useState(false);

  

  const id = props.route?.params?.id;

  const [directory, setDirectory] = useState({});

  useEffect(() => {
    getDirectory();
  }, []);

  const getDirectory = async () => {
    try {
      setLoading(true);
      const response = await makeRequest(`directory_detail/${id}`);

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setDirectory(Data?.buisness_details);
        }
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const handleRedeem = directory => {
    props.navigation.navigate('Redeem', {directory});
  };

  const renderImage = ({item}) => {
    return (
      <View
        style={{
          marginTop: hp(3),
          marginRight: wp(4),
        }}>
        <Image
          source={{uri: item?.image}}
          // style={{
          //   height: hp(20),
          //   width: hp(30),
          //   borderRadius: wp(5),
          //   marginBottom: hp(1),
          // }}
          resizeMode={Platform.OS === 'ios' ? 'cover' : 'cover'}
          style={Platform.select({
            ios: {
              height: hp(20),
              width: hp(30),
              borderRadius: wp(5),
              marginBottom: hp(1),
            },
            android: {
              height: hp(20),
              width: hp(30),
              borderRadius: wp(5),
              marginBottom: hp(1),
            },
          })}
        />
      </View>
    );
  };

  const handleWebsite = () => {
    const websiteURL = directory?.website;
    if (websiteURL) {
      Linking.openURL(websiteURL);
    } else {
      alert('Website URL is not provided.');
      console.log('Website URL is not provided.');
    }
  };

  const handleEmail = () => {
    const recipientEmail = directory?.email;
    if (recipientEmail) {
      Linking.openURL(`mailto:${recipientEmail}`);
    } else {
      alert('Email is not Provided.');
    }
  };

  const handleFacebook = () => {
    const facebookURL = directory?.facebook;
    if (facebookURL) {
      Linking.openURL(facebookURL);
    } else {
      alert('Facebook is not provided.');
      console.log('Facebook is not provided.');
    }
  };

  const handleInsta = () => {
    const instagramURL = directory?.instagram;
    if (instagramURL) {
      Linking.openURL(instagramURL);
    } else {
      alert('Instagram is not provided.');
      console.log('Instagram is not provided.');
    }
  };

  const handleLinkedin = () => {
    const linkedInURL = directory?.linkedIn;
    if (linkedInURL) {
      Linking.openURL(linkedInURL);
    } else {
      alert('LinkedIn is not provided.');
      console.log('LinkedIn is not provided.');
    }
  };

  const handleTiktok = () => {
    const tiktokURL = directory?.tiktok;
    if (tiktokURL) {
      Linking.openURL(tiktokURL);
    } else {
      alert('Tiktok is not provided.');
      console.log('Tiktok is not provided.');
    }
  };

  return loading ? (
    <SafeAreaView style={{marginHorizontal: wp(4), marginVertical: hp(2)}}>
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
    </SafeAreaView>
  ) : (
    <SafeAreaView style={styles.container}>
      <AuthHeader title={directory?.title} />

      <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
        <View style={{marginHorizontal: wp(6), flex: 1}}>
          <FlatList
            data={directory?.images}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            renderItem={renderImage}
          />
          {/* <View
            style={{
              paddingVertical: hp(3),
              flexDirection: 'row',
            }}>
 <LinearGradient
 start={{x: 0, y: 0}}
 end={{x: 0, y: 1}}
      colors={['#D90E55', '#6C3082']}
      style={{
        borderRadius: wp(100),
        padding: .8, // Adjust the padding to match the border width
     
        backgroundColor: '#fff',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: wp(100),
        borderColor: '#6C3082',
        borderWidth: 1,
        marginRight: hp(2),
      }}
    >
            <TouchableOpacity
              onPress={handleWebsite}
              style={{
               backgroundColor: "#fff",
               width: wp(39.3),
              //  height: hp(3)
              paddingVertical: hp(2.4),
              borderRadius: wp(100),
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center"

              }}>
              <Text
                style={
                
                  {
                    textAlign: 'justify',
                    fontWeight: '400',
                    color: '#D90E55',
                    textTransform: 'uppercase',
                    fontSize: wp(3.5),
                  }
                }>
                website
              </Text>
            </TouchableOpacity>
            </LinearGradient>



<LinearGradient
 start={{x: 0, y: 0}}
 end={{x: 0, y: 1}}
      colors={['#D90E55', '#6C3082']}
      style={{
        borderRadius: wp(100),
        padding: .8, // Adjust the padding to match the border width
     
        backgroundColor: '#fff',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: wp(100),
        borderColor: '#6C3082',
        borderWidth: 1,
        marginRight: hp(2),
      }}
    >
            <TouchableOpacity
              onPress={handleEmail}
              style={{
                backgroundColor: "#fff",
                width: wp(39.3),
               //  height: hp(3)
               paddingVertical: hp(2.4),
               borderRadius: wp(100),
               alignSelf: "center",
               justifyContent: "center",
               alignItems: "center"
 
               }}>
              <Text
                style={[
                  styles.tabText,
                  {
                    textAlign: 'justify',
                    fontWeight: '400',
                    color: '#D90E55',
                    textTransform: 'uppercase',
                    fontSize: wp(3.5),
                  },
                ]}>
                Email
              </Text>
            </TouchableOpacity>
            </LinearGradient>
          </View> */}

          {/* <View
  style={{
    paddingVertical: hp(3),
    flexDirection: 'row',
  }}>
  <LinearGradient
    start={{x: 0, y: 0}}
    end={{x: 0, y: 1}}
    colors={['#D90E55', '#6C3082']}
    style={{
      borderRadius: wp(100),
      padding: .8, // Adjust the padding to match the border width
      backgroundColor: '#fff',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: wp(100),
      borderColor: '#6C3082',
      borderWidth: 1,
      marginRight: hp(2),
    }}
  >
    <TouchableOpacity
      onPress={handleWebsite}
      style={{
        backgroundColor: "#fff",
        width: wp(39.3), // Increased width
        paddingVertical: hp(1.5), // Decreased height
        borderRadius: wp(100),
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center"
      }}>
      <Text
        style={{
          textAlign: 'justify',
          fontWeight: '400',
          color: '#D90E55',
          textTransform: 'uppercase',
          fontSize: wp(3.5),
        }}>
        website
      </Text>
    </TouchableOpacity>
  </LinearGradient>

  <LinearGradient
    start={{x: 0, y: 0}}
    end={{x: 0, y: 1}}
    colors={['#D90E55', '#6C3082']}
    style={{
      borderRadius: wp(100),
      padding: .8, // Adjust the padding to match the border width
      backgroundColor: '#fff',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: wp(100),
      borderColor: '#6C3082',
      borderWidth: 1,
      marginRight: hp(2),
    }}
  >
    <TouchableOpacity
      onPress={handleEmail}
      style={{
        backgroundColor: "#fff",
        width: wp(39.3), // Increased width
        paddingVertical: hp(1.5), // Decreased height
        borderRadius: wp(100),
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center"
      }}>
      <Text
        style={{
          textAlign: 'justify',
          fontWeight: '400',
          color: '#D90E55',
          textTransform: 'uppercase',
          fontSize: wp(3.5),
        }}>
        Email
      </Text>
    </TouchableOpacity>
  </LinearGradient>
</View> */}


<View
  style={{
    paddingVertical: hp(3),
    justifyContent: "space-between",
    flexDirection: 'row',
  }}>
  <LinearGradient
    start={{x: 0, y: 0}}
    end={{x: 0, y: 1}}
    colors={['#D90E55', '#6C3082']}
    style={{
      borderRadius: wp(100),
      padding: .5, // Adjusted padding to match the border width
      backgroundColor: '#fff',
      width: wp(43), // Increased width
      height: hp(7), // Increased height
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: wp(100),
      borderColor: '#6C3082',
      borderWidth: 1.5, // Slightly increased border width
      marginRight: hp(1.5),
    }}
  >
    <TouchableOpacity
      onPress={handleWebsite}
      style={{
        backgroundColor: "#fff",
        width: wp(42), // Slightly increased width
        paddingVertical: hp(2.1), // Slightly increased height
        borderRadius: wp(100),
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center"
      }}>
      <Text
        style={{
          textAlign: 'justify',
          fontWeight: '400',
          color: '#D90E55',
          textTransform: 'uppercase',
          fontSize: wp(3.5),
        }}>
        website
      </Text>
    </TouchableOpacity>
  </LinearGradient>

  <LinearGradient
    start={{x: 0, y: 0}}
    end={{x: 0, y: 1}}
    colors={['#D90E55', '#6C3082']}
    style={{
      borderRadius: wp(100),
      padding: .5, // Adjusted padding to match the border width
      backgroundColor: '#fff',
      width: wp(43), // Increased width
      height: hp(7), // Increased height
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: wp(100),
      borderColor: '#6C3082',
      borderWidth: 1.5, // Slightly increased border width
      // marginRight: hp(2),
    }}
  >
    <TouchableOpacity
      onPress={handleEmail}
      style={{
        backgroundColor: "#fff",
        width: wp(42), // Slightly increased width
        paddingVertical: hp(2.1), // Slightly increased height
        borderRadius: wp(100),
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center"
      }}>
      <Text
        style={{
          textAlign: 'justify',
          fontWeight: '400',
          color: '#D90E55',
          textTransform: 'uppercase',
          fontSize: wp(3.5),
        }}>
        Email
      </Text>
    </TouchableOpacity>
  </LinearGradient>
</View>




          <Text
            style={{
              color: '#6C3082',

              fontSize: wp(6),
              marginTop: hp(2),
              letterSpacing: 1,
              fontFamily: 'Lobster-Regular',
            }}>
            {directory?.posted_by}
          </Text>

          <View>
            <Text
              style={{
                textTransform: "uppercase",
                color: '#D90E55',
                fontSize: wp(8),
                fontWeight: '500',
              }}>
              {directory?.title}
            </Text>
            <Image
              source={Design}
              resizeMode="contain"
              style={{
                //   marginTop: hp(1),
                height: hp(4),
                aspectRatio: 4 / 1,
                //   alignSelf: 'center',
              }}
            />
          </View>

          <Text
            style={{
              color: '#706F6F',
              textTransform: 'uppercase',
              fontSize: wp(4),
              letterSpacing: 1,
            }}>
            About My Business
          </Text>

          <Text
            style={{
              color: '#706F6F',
              marginVertical: hp(1),
              fontSize: wp(4),
              fontFamily: 'Poppins-Light',
            }}>
            {directory?.description}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              marginTop: hp(3),
              justifyContent: 'space-around',
              width: '70%',
              marginBottom: hp(13),
            }}>
            {directory.facebook && (
              <TouchableOpacity onPress={handleFacebook}>
                <Image
                  source={Facebook}
                  style={{height: hp(6), width: hp(6)}}
                />
              </TouchableOpacity>
            )}
            {directory?.instagram && (
              <TouchableOpacity onPress={handleInsta}>
                <Image
                  source={Instagram}
                  style={{height: hp(6), aspectRatio: 1 / 1}}
                />
              </TouchableOpacity>
            )}
            {directory?.linkedIn && (
              <TouchableOpacity onPress={handleLinkedin}>
                <Image
                  source={Linkedin}
                  style={{height: hp(6), width: hp(6)}}
                />
              </TouchableOpacity>
            )}

            {directory?.tiktok && (
              <TouchableOpacity onPress={handleTiktok}>
                <Image source={TikTok} style={{height: hp(6), width: hp(6)}} />
              </TouchableOpacity>
            )}
          </View>

          <View
            style={{
              backgroundColor: '#fff',
              borderWidth: 1,
              paddingHorizontal: wp(3),
              paddingVertical: hp(1),
              marginTop: hp(2),
              borderRadius: wp(100),
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginVertical: hp(2),
              position: 'absolute',
              bottom: 5,
              // marginHorizontal: wp(6),
            }}>
            <View style={{flex: 1}}>
              <Text style={{color: '#6C3082'}}>WE OFFER YOU:</Text>
              <Text numberOfLines={2} style={{color: '#6B6B6B'}}>
                {directory?.Offer}
              </Text>
            </View>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              colors={['#701750', '#D80D54']}
              style={{
                borderRadius: wp(100),
              }}>
              <TouchableOpacity
                onPress={() => handleRedeem(directory)}
                style={{
                  alignItems: 'center',
                  flex: 1,
                  paddingHorizontal: wp(3),
                  // borderWidth: 1,
                  justifyContent: 'center',
                }}>
                <Text style={{color: '#fff', fontSize: wp(3.5)}}>
                  REDEEM OFFER
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
      <FooterComponent title="Directory" />
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
});

//make this component available to the app
export default DirectoryDetails;
