//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import AuthHeader from '../component/AuthHeader';

import PostImage from '../provider/local_Image_Provider/png/Image.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import Design from '../provider/local_Image_Provider/png/Design.png';
import popularDirectory from '../provider/local_Image_Provider/png/popularDirectory.png';
import {makeRequest} from '../api/ApiInfo';
import AppLoader from '../component/AppLoader';
import {SafeAreaView} from 'react-native-safe-area-context';
import pin from '../provider/local_Image_Provider/png/pin.png';
import FooterComponent from '../component/FooterComponent';

// create a component
const PopularEvents = props => {
  const [popular, setPopular] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    getEvent();
  }, []);

  const getEvent = async () => {
    setLoader(true);
    try {
      const response = await makeRequest('event_listing');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setPopular(
            Data.filter(
              item => item.status === 'on' && item.event_status === 'Upcoming',
            ),
          );
          setLoader(false);
        }
      }
      setLoader(false);
    } catch (error) {
      console.log(error.message);
      setLoader(false);
    }
  };

  const handleDetails = id => {
    props.navigation.navigate('EventsDetails', {id});
  };

  const postItem = ({item}) => {
    return (
      <View style={{marginHorizontal: hp(2)}}>
        <TouchableOpacity
          onPress={() => handleDetails(item?.id)}
          style={{
            // paddingVertical: hp(2.5),
            // paddingHorizontal: wp(4),
            // flexDirection: 'row',
            // marginVertical: hp(1),
            // backgroundColor: '#F9F9F9',
            // borderWidth: 1,
            // borderColor: '#DEDEDE',
            // elevation: 3,
            // flex: 1,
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
            source={{uri: item.images}}
            resizeMode="cover"
            style={{
              width: wp(20),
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
                  {/* {item.name} */}
                  {Array.isArray(item?.name) 
  ? item.name.length > 14 
    ? item.name.slice(0, 14).join(' ') + '...' 
    : item.name.slice(0, 14).join(' ') 
  : item?.name.length > 14 
    ? item.name.slice(0, 14) + '...' 
    : item?.name.slice(0, 14)}

                </Text>
                <View style={{flexDirection: "row", alignItems: "center",}}>
                <Image source={pin} style={{width: hp(2), aspectRatio: 1/1}}/>
                <Text
                  style={{
                    color: '#8F959D',
                    fontSize: wp(4),
                    // marginTop: hp(0.5),
                    fontStyle: 'italic',
                    marginLeft: wp(1)
                  }}>
                  {item?.location}
                </Text>
                </View>
              </View>
              {/* <View
                style={{
                  backgroundColor: '#6C3082',
                  paddingVertical: hp(2),
                  paddingHorizontal: wp(2),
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
          
                  {item?.month}
                  {'\n'}
                  <Text>{item?.new_date}</Text>
                </Text>
              </View> */}
                 <View
                style={{
                  backgroundColor: '#6C3082',
                  // paddingVertical: hp(2),
                  // paddingHorizontal: wp(4),
                  height:hp(9),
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
                marginTop: hp(.5),
              }}>
              <TouchableOpacity onPress={() => handleDetails(item?.id)}>
                <Text
                  style={{
                    color: '#6C3082',
                    fontSize: wp(4),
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

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader title="All Events" />
      <AppLoader loading={loader} />
    
      <View style={{marginHorizontal: wp(6), marginVertical: hp(2)}}>
        <Text
          style={{
            textTransform: 'uppercase',
            color: '#6C3082',
            fontSize: wp(4.5),
            letterSpacing: wp(0.5),
          }}>
          Popular Events List
        </Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
      <FlatList
        data={popular}
        renderItem={postItem}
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
        keyExtractor={item => item.key}
        style={{marginBottom: hp(2)}}
      />
 </ScrollView>
       <FooterComponent title="Events" />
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
export default PopularEvents;
