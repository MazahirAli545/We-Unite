//import liraries
import React, {useEffect, useState} from 'react';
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
import {SearchBar} from '@rneui/themed';

//images
import backgroundDesign_2 from '../provider/local_Image_Provider/png/backgroundDesign_2.png';
import PostImage from '../provider/local_Image_Provider/png/Image.png';
import Design_2 from '../provider/local_Image_Provider/png/Design_2.png';
import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import globe from '../provider/local_Image_Provider/png/globe.png';
import profilePhoto from '../provider/local_Image_Provider/png/profilePhoto.png';
import popularDirectory from '../provider/local_Image_Provider/png/popularDirectory.png';
import Search from '../provider/local_Image_Provider/png/search.png';

import FooterComponent from '../component/FooterComponent';
import {SafeAreaView} from 'react-native-safe-area-context';
import { makeRequest } from '../api/ApiInfo';
// import {TextInput} from 'react-native-paper';

// create a component
const Directory = props => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState([
    {
      key: 1,
      title: 'food',
    },
    {
      key: 2,
      title: 'About',
    },
    {
      key: 3,
      title: 'Night',
    },
    {
      key: 4,
      title: 'Cloths',
    },
    {
      key: 5,
      title: 'food',
    },
    {
      key: 6,
      title: 'food',
    },
  ]);
  const [popular, setPopular] = useState([
    {
      key: 1,
      title: 'food',
    },
    {
      key: 2,
      title: 'About',
    },
    {
      key: 3,
      title: 'Night',
    },
    {
      key: 4,
      title: 'Cloths',
    },
    {
      key: 5,
      title: 'food',
    },
    {
      key: 6,
      title: 'food',
    },
  ]);
  const [directory, setDirectory] = useState([
    {
      key: 1,
      title: 'food',
    },
    {
      key: 2,
      title: 'About',
    },
    {
      key: 3,
      title: 'Night',
    },
    {
      key: 4,
      title: 'Cloths',
    },
    {
      key: 5,
      title: 'food',
    },
    {
      key: 6,
      title: 'food',
    },
  ]);

  useEffect(() => {
    getDirectory();
  }, []);

  const getDirectory = async () => {
    try {
      const response = await makeRequest('directory');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setPopular(Data.filter(item => item.Is_featured === 'on'));
          setDirectory(Data.filter(item => item.Is_featured === 'off'));
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const updateSearch = search => {
    setSearch(search);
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
            style={{
              paddingVertical: hp(2),
              height: hp(10),
              width: hp(10),
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              style={{
                height: hp(4),
                aspectRatio: 1 / 1,
                borderWidth: 1,
              }}></View>
            <Text style={{color: '#706F6F'}}>{item.title}</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  };

  const popularItem = ({item}) => {
    return (
      <TouchableOpacity onPress={handleDetails}
        style={{marginHorizontal: wp(2), marginVertical: hp(2), borderWidth: 1}}>
        <Image
          source={{uri: item.banner_url}}
          resizeMode="cover"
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
            style={{
              paddingVertical: hp(2),
              paddingHorizontal: wp(4),
              flexDirection: 'row',
            }}>
            <Image
              source={{uri: item.banner_url}}
              resizeMode="cover"
              style={{width: wp(25), aspectRatio: 12 / 10}}
            />
            <View style={{marginLeft: wp(4), alignSelf: 'center'}}>
              <Text style={{color: '#D60B52', fontSize: wp(4.5)}}>
                {item.title}
              </Text>
              <Text
                style={{
                  color: '#706F6F',
                  fontSize: wp(4.5),
                  fontStyle: 'italic',
                }}>
                {item.posted_by}
              </Text>
            </View>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  };

  const handleDetails = () => {
    props.navigation.navigate('DirectoryDetails')
  }

  return (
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
        style={{
          position: 'absolute',
          flex: 1,
          width: '100%',
          paddingVertical: hp(2),
        }}>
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
              fontStyle: 'italic',
            }}>
            Hey Eliana, what are you {'\n'}exploring today, Lovely?
          </Text>

          <View style={{flexDirection: 'row'}}>
            <Image
              source={profilePhoto}
              style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
            />

            <Image
              source={globe}
              style={{height: hp(6), width: hp(6), marginLeft: wp(2)}}
            />
          </View>
        </View>

        <Image
          source={Design_3}
          resizeMode="center"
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
          />
        </View>
      </View>

      <ScrollView style={{marginTop: hp(-8)}}>
        <View
          style={
            {
                // marginTop: hp(-8)
            }
          }>
          <FlatList
            data={category}
            renderItem={categoryItem}
            horizontal={true}
            keyExtractor={item => item.key}
            style={{marginBottom: hp(2), marginLeft: wp(4)}}
          />

          <FlatList
            showsHorizontalScrollIndicator={false}
            data={popular}
            renderItem={popularItem}
            horizontal={true}
            keyExtractor={item => item.key}
            style={{marginBottom: hp(1), marginLeft: wp(4)}}
          />

          <FlatList
            data={directory}
            renderItem={postItem}
            keyExtractor={item => item.key}
            style={{marginBottom: hp(2)}}
          />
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
});

//make this component available to the app
export default Directory;
