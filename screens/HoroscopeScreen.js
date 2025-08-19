import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const zodiacSigns = [
  { name: 'Aries', symbol: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire' },
  { name: 'Taurus', symbol: '♉', dates: 'Apr 20 - May 20', element: 'Earth' },
  { name: 'Gemini', symbol: '♊', dates: 'May 21 - Jun 20', element: 'Air' },
  { name: 'Cancer', symbol: '♋', dates: 'Jun 21 - Jul 22', element: 'Water' },
  { name: 'Leo', symbol: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire' },
  { name: 'Virgo', symbol: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth' },
  { name: 'Libra', symbol: '♎', dates: 'Sep 23 - Oct 22', element: 'Air' },
  { name: 'Scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21', element: 'Water' },
  { name: 'Sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire' },
  { name: 'Capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth' },
  { name: 'Aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18', element: 'Air' },
  { name: 'Pisces', symbol: '♓', dates: 'Feb 19 - Mar 20', element: 'Water' },
];

const horoscopes = {
  Aries: "Today brings exciting opportunities for new beginnings. Your natural leadership will shine through in professional settings. Trust your instincts when making important decisions.",
  Taurus: "Focus on stability and practical matters today. Your patience will be rewarded with tangible results. A financial opportunity may present itself.",
  Gemini: "Communication is key today. Your wit and charm will open doors. Consider learning something new or connecting with old friends.",
  Cancer: "Your intuition is particularly strong today. Trust your emotional intelligence in relationships. Home and family matters take priority.",
  Leo: "Your creativity and confidence are at their peak. This is an excellent time for self-expression and pursuing artistic endeavors.",
  Virgo: "Attention to detail will serve you well today. Organization and planning will lead to success. Health matters deserve your attention.",
  Libra: "Balance and harmony are your themes today. Relationships benefit from your diplomatic approach. Beauty and aesthetics inspire you.",
  Scorpio: "Deep transformation is possible today. Your intensity and passion will help you overcome obstacles. Trust your inner wisdom.",
  Sagittarius: "Adventure calls to you today. Expand your horizons through travel, learning, or philosophical discussions. Optimism is your strength.",
  Capricorn: "Your ambition and discipline will pay off today. Focus on long-term goals and career advancement. Authority figures may offer support.",
  Aquarius: "Innovation and originality set you apart today. Your unique perspective will be valued. Technology and social causes interest you.",
  Pisces: "Your compassion and creativity flow freely today. Artistic pursuits and spiritual practices bring fulfillment. Trust your dreams and intuition."
};

export default function HoroscopeScreen() {
  const [selectedSign, setSelectedSign] = useState('Aries');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const today = new Date();
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    setCurrentDate(today.toLocaleDateString('en-US', options));
  }, []);

  const selectedZodiac = zodiacSigns.find(sign => sign.name === selectedSign);

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="star" size={30} color="#ffd700" />
          <Text style={styles.headerTitle}>Daily Horoscope</Text>
          <Text style={styles.dateText}>{currentDate}</Text>
        </View>

        {/* Zodiac Sign Selector */}
        <View style={styles.selectorContainer}>
          <Text style={styles.selectorTitle}>Select Your Sign</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.signSelector}
          >
            {zodiacSigns.map((sign) => (
              <TouchableOpacity
                key={sign.name}
                style={[
                  styles.signButton,
                  selectedSign === sign.name && styles.selectedSignButton
                ]}
                onPress={() => setSelectedSign(sign.name)}
              >
                <Text style={styles.signSymbol}>{sign.symbol}</Text>
                <Text style={[
                  styles.signName,
                  selectedSign === sign.name && styles.selectedSignName
                ]}>
                  {sign.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Selected Sign Details */}
        <View style={styles.signDetails}>
          <View style={styles.signHeader}>
            <Text style={styles.selectedSymbol}>{selectedZodiac.symbol}</Text>
            <View style={styles.signInfo}>
              <Text style={styles.selectedSignTitle}>{selectedSign}</Text>
              <Text style={styles.signDates}>{selectedZodiac.dates}</Text>
              <Text style={styles.signElement}>Element: {selectedZodiac.element}</Text>
            </View>
          </View>
        </View>

        {/* Horoscope Content */}
        <View style={styles.horoscopeContainer}>
          <Text style={styles.horoscopeTitle}>Today's Reading</Text>
          <View style={styles.horoscopeCard}>
            <Text style={styles.horoscopeText}>{horoscopes[selectedSign]}</Text>
          </View>
        </View>

        {/* Lucky Elements */}
        <View style={styles.luckyContainer}>
          <Text style={styles.luckyTitle}>Today's Lucky Elements</Text>
          <View style={styles.luckyGrid}>
            <View style={styles.luckyItem}>
              <Ionicons name="color-palette" size={20} color="#ffd700" />
              <Text style={styles.luckyLabel}>Color</Text>
              <Text style={styles.luckyValue}>Gold</Text>
            </View>
            <View style={styles.luckyItem}>
              <Ionicons name="diamond" size={20} color="#ffd700" />
              <Text style={styles.luckyLabel}>Number</Text>
              <Text style={styles.luckyValue}>{Math.floor(Math.random() * 9) + 1}</Text>
            </View>
            <View style={styles.luckyItem}>
              <Ionicons name="time" size={20} color="#ffd700" />
              <Text style={styles.luckyLabel}>Time</Text>
              <Text style={styles.luckyValue}>3-5 PM</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffd700',
    marginTop: 10,
  },
  dateText: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
    opacity: 0.8,
  },
  selectorContainer: {
    marginVertical: 20,
  },
  selectorTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
  },
  signSelector: {
    paddingHorizontal: 10,
  },
  signButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
    height: 80,
    marginHorizontal: 5,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  selectedSignButton: {
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderColor: '#ffd700',
  },
  signSymbol: {
    fontSize: 24,
    color: '#ffffff',
  },
  signName: {
    fontSize: 12,
    color: '#ffffff',
    marginTop: 5,
    textAlign: 'center',
  },
  selectedSignName: {
    color: '#ffd700',
    fontWeight: 'bold',
  },
  signDetails: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  signHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
  },
  selectedSymbol: {
    fontSize: 50,
    color: '#ffd700',
    marginRight: 20,
  },
  signInfo: {
    flex: 1,
  },
  selectedSignTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  signDates: {
    fontSize: 16,
    color: '#ffd700',
    marginTop: 5,
  },
  signElement: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 3,
  },
  horoscopeContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  horoscopeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 15,
    textAlign: 'center',
  },
  horoscopeCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  horoscopeText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
    textAlign: 'center',
  },
  luckyContainer: {
    marginHorizontal: 20,
  },
  luckyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 15,
    textAlign: 'center',
  },
  luckyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  luckyItem: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 15,
    width: width * 0.25,
  },
  luckyLabel: {
    fontSize: 12,
    color: '#ffffff',
    marginTop: 5,
    opacity: 0.8,
  },
  luckyValue: {
    fontSize: 14,
    color: '#ffd700',
    fontWeight: 'bold',
    marginTop: 3,
  },
});