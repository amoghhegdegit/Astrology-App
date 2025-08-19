import React, { useState } from 'react';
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

const zodiacData = {
  Aries: {
    symbol: '♈',
    dates: 'March 21 - April 19',
    element: 'Fire',
    quality: 'Cardinal',
    ruler: 'Mars',
    traits: ['Energetic', 'Confident', 'Pioneering', 'Impulsive'],
    description: 'Aries are natural born leaders with a pioneering spirit. They are energetic, confident, and always ready to take on new challenges. Their enthusiasm is contagious, though they can sometimes be impulsive.',
    strengths: ['Leadership', 'Courage', 'Determination', 'Honesty'],
    weaknesses: ['Impatience', 'Aggression', 'Selfishness', 'Impulsiveness'],
    compatibility: ['Leo', 'Sagittarius', 'Gemini', 'Aquarius'],
    color: '#FF6B6B'
  },
  Taurus: {
    symbol: '♉',
    dates: 'April 20 - May 20',
    element: 'Earth',
    quality: 'Fixed',
    ruler: 'Venus',
    traits: ['Reliable', 'Patient', 'Practical', 'Stubborn'],
    description: 'Taurus individuals are known for their reliability and practical nature. They appreciate beauty, comfort, and stability in all aspects of life. Once they set their mind on something, they pursue it with unwavering determination.',
    strengths: ['Reliability', 'Patience', 'Practicality', 'Devotion'],
    weaknesses: ['Stubbornness', 'Possessiveness', 'Materialism', 'Laziness'],
    compatibility: ['Virgo', 'Capricorn', 'Cancer', 'Pisces'],
    color: '#4ECDC4'
  },
  Gemini: {
    symbol: '♊',
    dates: 'May 21 - June 20',
    element: 'Air',
    quality: 'Mutable',
    ruler: 'Mercury',
    traits: ['Adaptable', 'Curious', 'Communicative', 'Inconsistent'],
    description: 'Geminis are the communicators of the zodiac. They are curious, adaptable, and love to learn new things. Their quick wit and charm make them excellent conversationalists, though they can sometimes seem inconsistent.',
    strengths: ['Adaptability', 'Intelligence', 'Communication', 'Wit'],
    weaknesses: ['Inconsistency', 'Superficiality', 'Indecision', 'Anxiety'],
    compatibility: ['Libra', 'Aquarius', 'Aries', 'Leo'],
    color: '#FFE66D'
  },
  Cancer: {
    symbol: '♋',
    dates: 'June 21 - July 22',
    element: 'Water',
    quality: 'Cardinal',
    ruler: 'Moon',
    traits: ['Emotional', 'Nurturing', 'Intuitive', 'Moody'],
    description: 'Cancers are deeply emotional and intuitive individuals. They are natural nurturers who care deeply about family and home. Their strong intuition helps them understand others, though they can be quite moody.',
    strengths: ['Empathy', 'Intuition', 'Loyalty', 'Nurturing'],
    weaknesses: ['Moodiness', 'Oversensitivity', 'Pessimism', 'Manipulation'],
    compatibility: ['Scorpio', 'Pisces', 'Taurus', 'Virgo'],
    color: '#A8E6CF'
  },
  Leo: {
    symbol: '♌',
    dates: 'July 23 - August 22',
    element: 'Fire',
    quality: 'Fixed',
    ruler: 'Sun',
    traits: ['Confident', 'Generous', 'Creative', 'Dramatic'],
    description: 'Leos are natural performers who love to be in the spotlight. They are confident, generous, and creative individuals who inspire others with their enthusiasm and warmth. They have a flair for the dramatic.',
    strengths: ['Confidence', 'Generosity', 'Leadership', 'Creativity'],
    weaknesses: ['Arrogance', 'Stubbornness', 'Self-centeredness', 'Laziness'],
    compatibility: ['Aries', 'Sagittarius', 'Gemini', 'Libra'],
    color: '#FFB74D'
  },
  Virgo: {
    symbol: '♍',
    dates: 'August 23 - September 22',
    element: 'Earth',
    quality: 'Mutable',
    ruler: 'Mercury',
    traits: ['Analytical', 'Practical', 'Perfectionist', 'Critical'],
    description: 'Virgos are detail-oriented perfectionists who strive for excellence in everything they do. They are practical, analytical, and helpful, always looking for ways to improve and serve others.',
    strengths: ['Analytical', 'Practical', 'Helpful', 'Reliable'],
    weaknesses: ['Overcritical', 'Perfectionism', 'Worry', 'Shyness'],
    compatibility: ['Taurus', 'Capricorn', 'Cancer', 'Scorpio'],
    color: '#81C784'
  },
  Libra: {
    symbol: '♎',
    dates: 'September 23 - October 22',
    element: 'Air',
    quality: 'Cardinal',
    ruler: 'Venus',
    traits: ['Diplomatic', 'Charming', 'Balanced', 'Indecisive'],
    description: 'Libras are the diplomats of the zodiac, always seeking balance and harmony. They are charming, fair-minded, and have a natural appreciation for beauty and aesthetics.',
    strengths: ['Diplomacy', 'Fairness', 'Cooperation', 'Social skills'],
    weaknesses: ['Indecisiveness', 'Avoidance', 'Self-pity', 'Superficiality'],
    compatibility: ['Gemini', 'Aquarius', 'Leo', 'Sagittarius'],
    color: '#F8BBD9'
  },
  Scorpio: {
    symbol: '♏',
    dates: 'October 23 - November 21',
    element: 'Water',
    quality: 'Fixed',
    ruler: 'Pluto',
    traits: ['Intense', 'Passionate', 'Mysterious', 'Jealous'],
    description: 'Scorpios are intense and passionate individuals with a mysterious aura. They are deeply emotional and have strong intuitive abilities. Their determination and focus are unmatched.',
    strengths: ['Passion', 'Determination', 'Intuition', 'Loyalty'],
    weaknesses: ['Jealousy', 'Secretiveness', 'Resentment', 'Manipulation'],
    compatibility: ['Cancer', 'Pisces', 'Virgo', 'Capricorn'],
    color: '#E57373'
  },
  Sagittarius: {
    symbol: '♐',
    dates: 'November 22 - December 21',
    element: 'Fire',
    quality: 'Mutable',
    ruler: 'Jupiter',
    traits: ['Adventurous', 'Optimistic', 'Philosophical', 'Restless'],
    description: 'Sagittarians are adventurous souls who love to explore and learn. They are optimistic, philosophical, and always seeking new experiences and knowledge. Freedom is essential to them.',
    strengths: ['Optimism', 'Adventure', 'Honesty', 'Philosophy'],
    weaknesses: ['Restlessness', 'Tactlessness', 'Impatience', 'Overconfidence'],
    compatibility: ['Aries', 'Leo', 'Libra', 'Aquarius'],
    color: '#9575CD'
  },
  Capricorn: {
    symbol: '♑',
    dates: 'December 22 - January 19',
    element: 'Earth',
    quality: 'Cardinal',
    ruler: 'Saturn',
    traits: ['Ambitious', 'Disciplined', 'Practical', 'Pessimistic'],
    description: 'Capricorns are ambitious and disciplined individuals who work hard to achieve their goals. They are practical, responsible, and have a strong sense of duty and tradition.',
    strengths: ['Ambition', 'Discipline', 'Responsibility', 'Patience'],
    weaknesses: ['Pessimism', 'Stubbornness', 'Materialism', 'Coldness'],
    compatibility: ['Taurus', 'Virgo', 'Scorpio', 'Pisces'],
    color: '#64B5F6'
  },
  Aquarius: {
    symbol: '♒',
    dates: 'January 20 - February 18',
    element: 'Air',
    quality: 'Fixed',
    ruler: 'Uranus',
    traits: ['Independent', 'Innovative', 'Humanitarian', 'Detached'],
    description: 'Aquarians are independent and innovative thinkers who march to the beat of their own drum. They are humanitarian, progressive, and always looking toward the future.',
    strengths: ['Independence', 'Innovation', 'Humanitarianism', 'Originality'],
    weaknesses: ['Detachment', 'Stubbornness', 'Unpredictability', 'Aloofness'],
    compatibility: ['Gemini', 'Libra', 'Aries', 'Sagittarius'],
    color: '#4DB6AC'
  },
  Pisces: {
    symbol: '♓',
    dates: 'February 19 - March 20',
    element: 'Water',
    quality: 'Mutable',
    ruler: 'Neptune',
    traits: ['Compassionate', 'Intuitive', 'Artistic', 'Escapist'],
    description: 'Pisceans are compassionate and intuitive individuals with a rich inner world. They are artistic, empathetic, and deeply spiritual, often serving as healers and dreamers.',
    strengths: ['Compassion', 'Intuition', 'Creativity', 'Wisdom'],
    weaknesses: ['Escapism', 'Oversensitivity', 'Indecision', 'Victimization'],
    compatibility: ['Cancer', 'Scorpio', 'Taurus', 'Capricorn'],
    color: '#AED581'
  }
};

const zodiacSigns = Object.keys(zodiacData);

export default function ZodiacScreen() {
  const [selectedSign, setSelectedSign] = useState('Aries');
  const currentZodiac = zodiacData[selectedSign];

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="planet" size={30} color="#ffd700" />
          <Text style={styles.headerTitle}>Zodiac Signs</Text>
        </View>

        {/* Sign Selector */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.signSelector}
        >
          {zodiacSigns.map((sign) => (
            <TouchableOpacity
              key={sign}
              style={[
                styles.signButton,
                selectedSign === sign && styles.selectedSignButton
              ]}
              onPress={() => setSelectedSign(sign)}
            >
              <Text style={styles.signSymbol}>{zodiacData[sign].symbol}</Text>
              <Text style={[
                styles.signName,
                selectedSign === sign && styles.selectedSignName
              ]}>
                {sign}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Selected Sign Details */}
        <View style={styles.detailsContainer}>
          {/* Main Info Card */}
          <View style={[styles.mainCard, { borderLeftColor: currentZodiac.color }]}>
            <View style={styles.cardHeader}>
              <Text style={styles.selectedSymbol}>{currentZodiac.symbol}</Text>
              <View style={styles.signInfo}>
                <Text style={styles.selectedSignTitle}>{selectedSign}</Text>
                <Text style={styles.signDates}>{currentZodiac.dates}</Text>
              </View>
            </View>
            
            <Text style={styles.description}>{currentZodiac.description}</Text>
            
            <View style={styles.basicInfo}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Element:</Text>
                <Text style={styles.infoValue}>{currentZodiac.element}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Quality:</Text>
                <Text style={styles.infoValue}>{currentZodiac.quality}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Ruler:</Text>
                <Text style={styles.infoValue}>{currentZodiac.ruler}</Text>
              </View>
            </View>
          </View>

          {/* Traits */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Traits</Text>
            <View style={styles.traitsContainer}>
              {currentZodiac.traits.map((trait, index) => (
                <View key={index} style={styles.traitTag}>
                  <Text style={styles.traitText}>{trait}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Strengths & Weaknesses */}
          <View style={styles.strengthsWeaknesses}>
            <View style={styles.strengthsContainer}>
              <Text style={styles.subsectionTitle}>Strengths</Text>
              {currentZodiac.strengths.map((strength, index) => (
                <View key={index} style={styles.listItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                  <Text style={styles.listText}>{strength}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.weaknessesContainer}>
              <Text style={styles.subsectionTitle}>Challenges</Text>
              {currentZodiac.weaknesses.map((weakness, index) => (
                <View key={index} style={styles.listItem}>
                  <Ionicons name="alert-circle" size={16} color="#FF9800" />
                  <Text style={styles.listText}>{weakness}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Compatibility */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Best Compatibility</Text>
            <View style={styles.compatibilityContainer}>
              {currentZodiac.compatibility.map((compatibleSign, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.compatibilityItem}
                  onPress={() => setSelectedSign(compatibleSign)}
                >
                  <Text style={styles.compatibilitySymbol}>
                    {zodiacData[compatibleSign].symbol}
                  </Text>
                  <Text style={styles.compatibilityName}>{compatibleSign}</Text>
                </TouchableOpacity>
              ))}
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
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffd700',
    marginTop: 10,
  },
  signSelector: {
    paddingHorizontal: 10,
    marginBottom: 20,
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
  detailsContainer: {
    paddingHorizontal: 20,
  },
  mainCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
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
  description: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
    marginBottom: 15,
  },
  basicInfo: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    paddingTop: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
  },
  infoValue: {
    fontSize: 14,
    color: '#ffd700',
    fontWeight: '600',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 15,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 10,
  },
  traitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  traitTag: {
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    margin: 5,
  },
  traitText: {
    color: '#ffd700',
    fontSize: 14,
    fontWeight: '500',
  },
  strengthsWeaknesses: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  strengthsContainer: {
    flex: 1,
    marginRight: 10,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 10,
    padding: 15,
  },
  weaknessesContainer: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
    borderRadius: 10,
    padding: 15,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  listText: {
    color: '#ffffff',
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
  },
  compatibilityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  compatibilityItem: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 15,
    width: width * 0.18,
  },
  compatibilitySymbol: {
    fontSize: 24,
    color: '#ffd700',
  },
  compatibilityName: {
    fontSize: 12,
    color: '#ffffff',
    marginTop: 5,
    textAlign: 'center',
  },
});