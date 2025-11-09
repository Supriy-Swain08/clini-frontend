import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useResponsive } from '../utils/responsive';
import theme from '../utils/theme';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;

const onboardings = [
  {
    img: require('../assets/onboarding_img1.png'),
    title: 'Expert Consultation',
    text: 'Connect with trusted doctors who prioritize your health and well-being',
  },
  {
    img: require('../assets/onboarding_img2.png'),
    title: 'Specialist Care',
    text: 'Access a wide range of medical specialists all in one convenient place',
  },
  {
    img: require('../assets/onboarding_img3.png'),
    title: 'Virtual Care',
    text: 'Get professional medical advice through seamless online consultations',
  },
];

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewRef = useRef(({ viewableItems }: { viewableItems: any[] }) => {
    if (viewableItems.length > 0 && typeof viewableItems[0].index === 'number')
      setCurrentIndex(viewableItems[0].index);
  });

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 70 });

  function goToNext() {
    if (currentIndex < onboardings.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('Login');
    }
  }

  function skip() {
    navigation.navigate('Login');
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <TouchableOpacity style={styles.skipButton} onPress={skip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatListRef}
        data={onboardings}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        decelerationRate="fast"
        snapToAlignment="center"
        snapToInterval={SCREEN_WIDTH}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        renderItem={({ item }) => (
          <View style={styles.page}>
            <Image source={item.img} style={styles.image} resizeMode="contain" />
            <View style={styles.textBox}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.text}>{item.text}</Text>
            </View>
          </View>
        )}
      />

      <View style={styles.indicators}>
        {onboardings.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: i === currentIndex ? theme.colors.primary : '#CCC' },
            ]}
          />
        ))}
      </View>

      <TouchableOpacity 
        style={[
          styles.nextButton,
          currentIndex === onboardings.length - 1 && styles.getStartedButton
        ]} 
        onPress={goToNext}
      >
        <Text style={[
          styles.nextText,
          currentIndex === onboardings.length - 1 && styles.getStartedText
        ]}>
          {currentIndex === onboardings.length - 1 ? 'Get Started' : '→'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: useResponsive.width(18),
  },
  skipButton: {
    position: 'absolute',
    top: useResponsive.height(36) + (StatusBar.currentHeight ?? 0),
    right: useResponsive.width(20),
    zIndex: 10,
    padding: useResponsive.padding(8),
  },
  skipText: {
    color: theme.colors.primary,
    fontSize: useResponsive.fontSize(12),
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  page: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 0, // Remove horizontal padding to prevent image distortion
  },
  image: {
    width: SCREEN_WIDTH * 0.8, // Use screen width ratio for better scaling
    height: SCREEN_HEIGHT * 0.4, // Use screen height ratio for better scaling
    marginBottom: useResponsive.height(32),
    alignSelf: 'center',
  },
  textBox: {
    maxWidth: '90%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: useResponsive.padding(4),
  },
  title: {
    color: theme.colors.primary,
    fontWeight: 'bold',
    fontSize: useResponsive.fontSize(24),
    textAlign: 'center',
    marginBottom: useResponsive.margin(8),
  },
  text: {
    color: theme.colors.textPrimary,
    fontSize: useResponsive.fontSize(16),
    textAlign: 'center',
    lineHeight: useResponsive.fontSize(24),
    opacity: 0.8,
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: useResponsive.margin(18),
    width: '100%',
  },
  dot: {
    width: useResponsive.iconSize(11),
    height: useResponsive.iconSize(11),
    borderRadius: useResponsive.iconSize(6),
    marginHorizontal: useResponsive.gap(5),
  },
  nextButton: {
    width: useResponsive.iconSize(52),
    height: useResponsive.iconSize(52),
    borderRadius: useResponsive.iconSize(26),
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: useResponsive.margin(28),
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  nextText: {
    color: '#fff',
    fontSize: useResponsive.fontSize(28),
    fontWeight: '600',
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
    lineHeight: useResponsive.iconSize(52), // Match with button height
  },
  getStartedButton: {
    width: 'auto',
    paddingHorizontal: useResponsive.padding(24),
    borderRadius: useResponsive.iconSize(26),
  },
  getStartedText: {
    fontSize: useResponsive.fontSize(18),
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
