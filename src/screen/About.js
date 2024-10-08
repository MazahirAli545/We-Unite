//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import {makeRequest} from '../api/ApiInfo';
import {SafeAreaView} from 'react-native-safe-area-context';
import FooterComponent from '../component/FooterComponent';
import {WebView} from 'react-native-webview';

import Design from '../provider/local_Image_Provider/png/Design.png';
import GroupImage from '../provider/local_Image_Provider/png/GroupImage.png';
import GirlPower from '../provider/local_Image_Provider/png/GirlPower.png';
import GroupofGirls from '../provider/local_Image_Provider/png/GroupofGirls.png';
import RenderHtml from 'react-native-render-html';
import {ColorProperties} from 'react-native-reanimated/lib/typescript/Colors';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {color, fonts} from '@rneui/base';

import LubnaAllana from '../provider/local_Image_Provider/png/LubnaAllana.png';
import Maryam from '../provider/local_Image_Provider/png/Maryam.png';
import Ingie from '../provider/local_Image_Provider/png/Ingie.png';
import Jeehan from '../provider/local_Image_Provider/png/Jeehan.png';
import Mona from '../provider/local_Image_Provider/png/Mona.png';
import saharImage from '../provider/local_Image_Provider/png/saharImage.png';

// create a component
const Privacy = () => {
  const {width} = Dimensions.get('window');

  const [detail, setDetail] = useState([]);

  const content1 = detail?.about;
  const content2 = detail?.empower_technology;
  const content3 = detail?.how_it_starts;
  const content4 = detail?.vision;

  console.log('wwewewewewe', detail);

  useEffect(() => {
    getTerm();
  }, []);

  const getTerm = async () => {
    try {
      const response = await makeRequest('app_details');

      // console.log('2323232', response)
      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setDetail(Data);
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const injectedCSS = `
  <style>
    @import url('https://fonts.googleapis.com/css2?&display=swap');
    body {
     font-size: 42px; /* Font size */
      font-family: 'Poppins-Regular', sans-serif; /* Font family */
      font-weight: 400; /* Font weight */ line-height: 58px; /* Line height */
      color: #706F6F;
      text-align: justify; 
      letter-spacing: 0.02em;
      line-height: 58px;
    }
      h1, h2, h3, h4, h5, h6 {
      font-family: 'Poppins', sans-serif; /* Font family for headers */
      color: #6C3082; /* Text color for headers */
      letter-spacing: 0.15em;
      text-transform: uppercase;
      font-weight: 400;
    }
   
  </style>
`;

  const htmlContent1 = `
  <!DOCTYPE html>
  <html>
    <head>
      ${injectedCSS}
    </head>
    <body>
      ${content1}
    </body>
  </html>
`;

  const htmlContent2 = `
  <!DOCTYPE html>
  <html>
    <head>
      ${injectedCSS}
    </head>
    <body>
      ${content2}
    </body>
  </html>
`;

  const htmlContent3 = `
  <!DOCTYPE html>
  <html>
    <head>
      ${injectedCSS}
    </head>
    <body>
      ${content3}
    </body>
  </html>
`;

  const htmlContent4 = `
  <!DOCTYPE html>
  <html>
    <head>
      ${injectedCSS}
    </head>
    <body>
      ${content4}
    </body>
  </html>
`;

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader title="WE UNITE" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: wp(3), flex: 1, height: hp(100)}}>
        <View
          style={{
            alignSelf: 'center',
            // marginTop: hp(4),
            marginTop: hp(2),
            justifyContent: 'center',
          }}>
          <Text
            style={{
              fontSize: hp(3.5),
              fontFamily: 'Lobster-Regular',
              color: '#6C3082',
              alignSelf: 'center',
              // marginTop: hp(2.5),
            }}>
            About We Unite
          </Text>
          <Image
            source={Design}
            resizeMode="contain"
            style={{
              marginTop: hp(1),
              height: hp(1.95),
              aspectRatio: 7.5 / 1,
              alignSelf: 'center',
            }}
          />
        </View>

        <View style={{marginHorizontal: wp(0.5)}}>
          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(4),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            About WE UNITE: WE UNITE, based in the United Arab Emirates, was
            founded in March 2009 by the esteemed Mrs. Sahar Ghazi Madani, a
            Saudi national. Mrs. Madani, the former president of the Diplomatic
            Ladies Group in Dubai and the wife of the former general consul of
            Saudi Arabia, has been instrumental in our journey.
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#6C3082',
              fontSize: hp(2.4),
              marginTop: hp(2.3),
            }}>
            Our BIGINNINGS
          </Text>

          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(2),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            The group started with just a handful of women but proliferated as
            more like-minded ladies joined. Sahar recognised the need for a safe
            and expansive platform where women with common interests could
            connect and thrive.
          </Text>
        </View>

        <View
          style={{
            alignSelf: 'center',
            // marginTop: hp(2),
            justifyContent: 'center',
            marginHorizontal: wp(10.31),
            // flex: 1,
          }}>
          <Text
            style={{
              fontSize: hp(3.5),
              fontFamily: 'Lobster-Regular',
              color: '#6C3082',
              alignSelf: 'center',
              marginTop: hp(2.5),
            }}>
            Members of the board
          </Text>
          <Image
            source={Design}
            resizeMode="contain"
            style={{
              marginTop: hp(1),
              height: hp(1.95),
              aspectRatio: 7.5 / 1,
              alignSelf: 'center',
            }}
          />

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              justifyContent: 'space-between',
              marginTop: hp(3),
            }}>
            <Image
              source={LubnaAllana}
              style={{width: hp(10), aspectRatio: 1 / 1}}
            />

            <View style={{marginLeft: wp(2)}}>
              <Text
                style={{
                  fontSize: hp(2.4),
                  fontFamily: 'Lobster-Regular',
                  color: '#6C3082',
                }}>
                Lubna Allana
              </Text>

              <Text
                style={{
                  marginTop: hp(0.3),
                  fontSize: hp(1.7),
                  color: '#D60B52',
                  fontFamily: 'Poppins-Light',
                  fontWeight: '300',
                  letterSpacing: 2,
                }}>
                Founder & Creative Director, LA MAISON Board Member, Allana
                Foundation (est. 1990)
              </Text>
            </View>
          </View>

          <Text
            style={{
              color: 'rgba(0, 0, 0, 0.6)',
              fontSize: hp(2),
              letterSpacing: 1,
              marginTop: hp(0.5),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            "Lubna brings her extensive experience in creative direction and
            philanthropy to We Unite Women, leveraging her leadership in the
            luxury fashion world."
          </Text>

          {/* Maryam othman */}

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              justifyContent: 'space-between',
              marginTop: hp(3),
            }}>
            <View style={{marginRight: wp(2)}}>
              <Text
                style={{
                  fontSize: hp(2.4),
                  fontFamily: 'Lobster-Regular',
                  color: '#6C3082',
                  alignSelf: 'flex-end',
                  marginTop: hp(1),
                }}>
                Mariyam Othman
              </Text>

              <Text
                style={{
                  marginTop: hp(0.7),
                  fontSize: hp(1.7),
                  color: '#D60B52',
                  fontFamily: 'Poppins-Light',
                  fontWeight: '300',
                  letterSpacing: 2,
                }}>
                CEO, Rashid Center (since 1994)
              </Text>
            </View>
            <Image
              source={Maryam}
              style={{width: hp(10), aspectRatio: 1 / 1}}
            />
          </View>

          <Text
            style={{
              color: 'rgba(0, 0, 0, 0.6)',
              fontSize: hp(2),
              letterSpacing: 1,
              marginTop: hp(0.2),
              fontWeight: '300',
              textAlign: 'right',
              fontFamily: 'Poppins-Light',
            }}>
            "With decades of leadership in the non-profit sector, Mariam has
            dedicated her life to improving education and health services for
            people of determination."
          </Text>

          {/* Ingie Chalhoub */}

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              justifyContent: 'space-between',
              marginTop: hp(3),
            }}>
            <Image source={Ingie} style={{width: hp(10), aspectRatio: 1 / 1}} />

            <View style={{marginLeft: wp(2)}}>
              <Text
                style={{
                  fontSize: hp(2.4),
                  fontFamily: 'Lobster-Regular',
                  color: '#6C3082',
                  marginTop: hp(1),
                }}>
                Ingie Chalhoub
              </Text>

              <Text
                style={{
                  marginTop: hp(0.3),
                  fontSize: hp(1.7),
                  color: '#D60B52',
                  fontFamily: 'Poppins-Light',
                  fontWeight: '300',
                  letterSpacing: 2,
                }}>
                Founder, Etoile Group (est. 1983)
              </Text>
            </View>
          </View>

          <Text
            style={{
              color: 'rgba(0, 0, 0, 0.6)',
              fontSize: hp(2),
              letterSpacing: 1,
              marginTop: hp(0.5),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            "A pioneer in the fashion industry, Ingie’s entrepreneurial journey
            has paved the way for countless women in business across the
            region."
          </Text>

          {/* Dr. Jeehan Abdul Qadir */}

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              justifyContent: 'space-between',
              marginTop: hp(3),
            }}>
            <View style={{marginRight: wp(2)}}>
              <Text
                style={{
                  fontSize: hp(2.4),
                  fontFamily: 'Lobster-Regular',
                  color: '#6C3082',
                  alignSelf: 'flex-end',
                  marginTop: hp(1),
                }}>
                Dr. Jeehan Abdul Qadir
              </Text>

              <Text
                style={{
                  marginTop: hp(0.7),
                  fontSize: hp(1.7),
                  color: '#D60B52',
                  fontFamily: 'Poppins-Light',
                  fontWeight: '300',
                  letterSpacing: 2,
                }}>
                Founder, Etoile Group (est. 1983)
              </Text>
            </View>
            <Image
              source={Jeehan}
              style={{width: hp(10), aspectRatio: 1 / 1}}
            />
          </View>

          <Text
            style={{
              color: 'rgba(0, 0, 0, 0.6)',
              fontSize: hp(2),
              letterSpacing: 1,
              marginTop: hp(0.2),
              fontWeight: '300',
              textAlign: 'right',
              fontFamily: 'Poppins-Light',
            }}>
            "Dr.Jeehan’s expertise in healthcare leadership has made her a
            trailblazer in cosmetic surgery and women's health empowerment."
          </Text>

          {/* Mona Lutah */}

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              justifyContent: 'space-between',
              marginTop: hp(3),
            }}>
            <Image source={Mona} style={{width: hp(10), aspectRatio: 1 / 1}} />

            <View style={{marginLeft: wp(2)}}>
              <Text
                style={{
                  fontSize: hp(2.4),
                  fontFamily: 'Lobster-Regular',
                  color: '#6C3082',
                  marginTop: hp(1),
                }}>
                Mona Lutah
              </Text>

              <Text
                style={{
                  marginTop: hp(0.3),
                  fontSize: hp(1.7),
                  color: '#D60B52',
                  fontFamily: 'Poppins-Light',
                  fontWeight: '300',
                  letterSpacing: 2,
                }}>
                Head of Private Education Sector, HRH Private Office for
                Healthcare (since 2006)
              </Text>
            </View>
          </View>

          <Text
            style={{
              color: 'rgba(0, 0, 0, 0.6)',
              fontSize: hp(2),
              letterSpacing: 1,
              marginTop: hp(0.5),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            "Mona has championed private education and healthcare reforms,
            helping shape policies that support women's advancement in these
            sectors."
          </Text>

          {/*Sahar Madani */}

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              justifyContent: 'space-between',
              marginTop: hp(3),
            }}>
            <View style={{marginRight: wp(2)}}>
              <Text
                style={{
                  fontSize: hp(2.4),
                  fontFamily: 'Lobster-Regular',
                  color: '#6C3082',
                  alignSelf: 'flex-end',
                  marginTop: hp(1),
                }}>
                Sahar Madani
              </Text>

              <Text
                style={{
                  marginTop: hp(0.7),
                  fontSize: hp(1.7),
                  color: '#D60B52',
                  fontFamily: 'Poppins-Light',
                  fontWeight: '300',
                  letterSpacing: 2,
                }}>
                Founder, We Unite Women | Advocate for Women Empowerment
              </Text>
            </View>
            <Image
              source={saharImage}
              style={{width: hp(10), aspectRatio: 1 / 1}}
            />
          </View>

          <Text
            style={{
              color: 'rgba(0, 0, 0, 0.6)',
              fontSize: hp(2),
              letterSpacing: 1,
              marginTop: hp(0.2),
              fontWeight: '300',
              textAlign: 'right',
              fontFamily: 'Poppins-Light',
            }}>
            As the driving force behind We Unite Women, Sahar’s passion for
            advocacy is centered on creating impactful platforms for women to
            thrive."
          </Text>
        </View>

        <Image
          source={Design}
          resizeMode="contain"
          style={{
            marginTop: hp(2),
            height: hp(3.2),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />

        <Image
          source={GroupImage}
          style={{
            height: hp(33),
            width: wp(100),
            marginTop: hp(7),
            alignSelf: 'center',
          }}
        />

        <Text
          style={{
            fontSize: hp(3.5),
            fontFamily: 'Lobster-Regular',
            color: '#6C3082',
            alignSelf: 'center',
            marginTop: hp(2.5),
          }}>
          Mission & Vision
        </Text>
        <Image
          source={Design}
          resizeMode="contain"
          style={{
            marginTop: hp(1),
            height: hp(1.95),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />

        <View style={{marginHorizontal: wp(0.5)}}>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#6C3082',
              fontSize: hp(2.4),
              marginTop: hp(2.3),
            }}>
            Our MISSION
          </Text>

          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(2),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            Our mission is to create a supportive and nurturing environment
            where women can grow personally and professionally. We aim to
            enhance their economic independence and leadership capabilities. Our
            primary focus will be workshops, seminars, and mentorship programs
            to boost self-confidence, promote career development, and build
            financial literacy.
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#6C3082',
              fontSize: hp(2.4),
              marginTop: hp(4),
            }}>
            Our VISION
          </Text>

          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(2),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            To target women from diverse backgrounds, including established
            businesswomen, working women, homemakers, students, and aspiring
            entrepreneurs, with the aim of creating a more inclusive and
            equitable society.
          </Text>
        </View>

        <Image
          source={GirlPower}
          style={{
            height: hp(33),
            width: wp(100),
            marginTop: hp(7),
            alignSelf: 'center',
          }}
        />

        <Text
          style={{
            fontSize: hp(3.5),
            fontFamily: 'Lobster-Regular',
            color: '#6C3082',
            alignSelf: 'center',
            marginTop: hp(2.5),
            textAlign: 'center',
          }}>
          What Makes We Unite Empowerment Stand Out?
        </Text>

        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#6C3082',
            fontSize: hp(2.4),
            marginTop: hp(2.3),
            alignSelf: 'center',
            textAlign: 'center',
          }}>
          OUR STRONG MOTIVATION SETS US APART...
        </Text>

        <Image
          source={Design}
          resizeMode="contain"
          style={{
            marginTop: hp(1),
            height: hp(1.95),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />
        <View style={{marginHorizontal: wp(0.5)}}>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#6C3082',
              fontSize: hp(2.4),
              marginTop: hp(2.3),
            }}>
            EMPOWERMENT:
          </Text>

          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(1.5),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            We empower women to overcome barriers, face challenges, and achieve
            their goals, regardless of background or age.
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#6C3082',
              fontSize: hp(2.4),
              marginTop: hp(4),
            }}>
            COMMUNITY:{' '}
          </Text>

          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(1.5),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            We cultivate a supportive and inclusive community of women who
            inspire, mentor and uplift each other.
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#6C3082',
              fontSize: hp(2.4),
              marginTop: hp(2.3),
            }}>
            EXPERTISE:
          </Text>

          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(1.5),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            Our team brings a wealth of experience and knowledge to guide women
            in their personal and professional journeys.
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#6C3082',
              fontSize: hp(2.4),
              marginTop: hp(4),
            }}>
            IMPACT:{' '}
          </Text>

          <Text
            style={{
              color: '#706F6F',
              fontSize: hp(1.8),
              letterSpacing: 1,
              marginTop: hp(1.5),
              fontWeight: '300',
              textAlign: 'left',
              fontFamily: 'Poppins-Light',
            }}>
            We gauge our success by our positive impact on the lives of women,
            families, and societies.
          </Text>
        </View>

        <Image
          source={Design}
          resizeMode="contain"
          style={{
            // marginTop: hp(2),
            height: hp(3.2),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />

        <Image
          source={GroupofGirls}
          style={{
            height: hp(33),
            width: wp(100),
            marginTop: hp(7),
            alignSelf: 'center',
          }}
        />

        <Text
          style={{
            fontSize: hp(3.5),
            fontFamily: 'Lobster-Regular',
            color: '#6C3082',
            alignSelf: 'center',
            marginTop: hp(2.5),
            textAlign: 'center',
            // letterSpacing: hp(0.2),
          }}>
          Empowerment Through Technology
        </Text>
        <Image
          source={Design}
          resizeMode="contain"
          style={{
            marginTop: hp(1),
            height: hp(1.95),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />

        <Text
          style={{
            color: '#706F6F',
            fontSize: hp(1.8),
            letterSpacing: 1,
            marginTop: hp(1.5),
            fontWeight: '300',
            textAlign: 'left',
            fontFamily: 'Poppins-Light',
          }}>
          WE UNITE is thrilled to introduce our new app, designed to bring
          empowerment into the digital era. This innovative platform will
          feature a comprehensive directory of women-run businesses, showcasing
          our network's incredible diversity and talent. Additionally, it will
          serve as a hub for past and upcoming events, including networking
          opportunities, workshops, and training programs. By embracing
          technology, we enhance our ability to connect, support, and inspire
          women globally. This digital evolution ensures that our members can
          access resources, connect, and continue their empowerment journeys
          anytime, anywhere. Join us as we step into the future, leveraging
          technology to amplify our impact and support women in achieving their
          personal and professional goals. With WE UNITE, empowerment is just a
          click away.
        </Text>
        <Image
          source={Design}
          resizeMode="contain"
          style={{
            // marginTop: hp(2),
            height: hp(3.2),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
            marginBottom: hp(3),
          }}
        />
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
});

//make this component available to the app
export default Privacy;

///////////////////////////////////////////////////////////////
