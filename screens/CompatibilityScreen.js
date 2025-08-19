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

const zodiacSigns = [
  { name: 'Aries', symbol: '♈', element: 'Fire' },
  { name: 'Taurus', symbol: '♉', element: 'Earth' },
  { name: 'Gemini', symbol: '♊', element: 'Air' },
  { name: 'Cancer', symbol: '♋', element: 'Water' },
  { name: 'Leo', symbol: '♌', element: 'Fire' },
  { name: 'Virgo', symbol: '♍', element: 'Earth' },
  { name: 'Libra', symbol: '♎', element: 'Air' },
  { name: 'Scorpio', symbol: '♏', element: 'Water' },
  { name: 'Sagittarius', symbol: '♐', element: 'Fire' },
  { name: 'Capricorn', symbol: '♑', element: 'Earth' },
  { name: 'Aquarius', symbol: '♒', element: 'Air' },
  { name: 'Pisces', symbol: '♓', element: 'Water' },
];

const compatibilityData = {
  'Aries-Aries': {
    score: 85,
    title: 'Dynamic Duo',
    description: 'Two Aries together create an explosive combination of energy and passion. You both share the same drive and ambition, making this a powerful partnership.',
    pros: ['High energy', 'Shared ambitions', 'Passionate connection', 'Mutual understanding'],
    cons: ['Power struggles', 'Impatience', 'Competitiveness', 'Lack of compromise'],
    advice: 'Learn to take turns leading and practice patience with each other.'
  },
  'Aries-Taurus': {
    score: 60,
    title: 'Fire Meets Earth',
    description: 'Aries brings excitement to Taurus\'s stable world, while Taurus provides grounding for Aries\' impulsive nature.',
    pros: ['Complementary strengths', 'Stability meets adventure', 'Growth potential', 'Balance'],
    cons: ['Different paces', 'Stubbornness', 'Communication gaps', 'Lifestyle differences'],
    advice: 'Aries should slow down sometimes, while Taurus should be more open to spontaneity.'
  },
  'Aries-Gemini': {
    score: 90,
    title: 'Adventure Partners',
    description: 'This combination brings together Aries\' action-oriented nature with Gemini\'s intellectual curiosity, creating an exciting and dynamic relationship.',
    pros: ['Mental stimulation', 'Shared adventures', 'Great communication', 'Mutual respect'],
    cons: ['Inconsistency', 'Lack of depth', 'Restlessness', 'Commitment issues'],
    advice: 'Focus on building deeper emotional connections alongside your mental bond.'
  },
  'Aries-Cancer': {
    score: 45,
    title: 'Opposites Attract',
    description: 'Aries\' directness can clash with Cancer\'s sensitivity, but when balanced, this pairing can offer both excitement and emotional depth.',
    pros: ['Emotional growth', 'Protective instincts', 'Learning opportunities', 'Passion'],
    cons: ['Emotional misunderstandings', 'Different needs', 'Sensitivity clashes', 'Mood conflicts'],
    advice: 'Aries needs to be more gentle, while Cancer should communicate needs more directly.'
  },
  'Aries-Leo': {
    score: 95,
    title: 'Fire Power',
    description: 'Two fire signs create an incredibly passionate and dynamic relationship. You both understand each other\'s need for excitement and recognition.',
    pros: ['Passionate love', 'Mutual admiration', 'Shared energy', 'Great chemistry'],
    cons: ['Ego battles', 'Drama', 'Competitiveness', 'Attention seeking'],
    advice: 'Take turns being in the spotlight and celebrate each other\'s successes.'
  },
  'Aries-Virgo': {
    score: 55,
    title: 'Learning Curve',
    description: 'Aries\' spontaneity meets Virgo\'s planning. This relationship requires work but can lead to significant personal growth for both.',
    pros: ['Personal growth', 'Complementary skills', 'Balance', 'Mutual learning'],
    cons: ['Different approaches', 'Criticism vs sensitivity', 'Pace differences', 'Perfectionism clashes'],
    advice: 'Appreciate each other\'s different approaches and find middle ground in decision-making.'
  },
  'Aries-Libra': {
    score: 75,
    title: 'Opposite Attraction',
    description: 'As opposite signs, Aries and Libra can create a balanced and harmonious relationship when they learn to appreciate their differences.',
    pros: ['Balance', 'Growth', 'Attraction', 'Complementary traits'],
    cons: ['Decision-making conflicts', 'Different social needs', 'Impatience vs indecision', 'Lifestyle differences'],
    advice: 'Aries should practice patience while Libra should be more decisive.'
  },
  'Aries-Scorpio': {
    score: 70,
    title: 'Intense Connection',
    description: 'Both signs are ruled by Mars, creating an intense and passionate relationship with deep emotional and physical connection.',
    pros: ['Intense passion', 'Loyalty', 'Deep connection', 'Mutual respect'],
    cons: ['Power struggles', 'Jealousy', 'Stubbornness', 'Emotional intensity'],
    advice: 'Channel your intensity positively and work on trust and communication.'
  },
  'Aries-Sagittarius': {
    score: 92,
    title: 'Adventure Seekers',
    description: 'Two fire signs who love adventure and freedom. This relationship is filled with excitement, travel, and shared philosophical discussions.',
    pros: ['Shared adventures', 'Freedom', 'Optimism', 'Great friendship'],
    cons: ['Lack of stability', 'Commitment issues', 'Restlessness', 'Impulsiveness'],
    advice: 'Build some stability into your relationship while maintaining your sense of adventure.'
  },
  'Aries-Capricorn': {
    score: 50,
    title: 'Challenge Accepted',
    description: 'Aries\' impulsiveness meets Capricorn\'s careful planning. This relationship requires patience but can be very rewarding.',
    pros: ['Goal achievement', 'Stability', 'Growth', 'Complementary strengths'],
    cons: ['Different paces', 'Lifestyle conflicts', 'Communication gaps', 'Priority differences'],
    advice: 'Find common goals and respect each other\'s different approaches to achieving them.'
  },
  'Aries-Aquarius': {
    score: 85,
    title: 'Innovation Station',
    description: 'Aries\' leadership combines beautifully with Aquarius\' innovation. You both value independence and can inspire each other.',
    pros: ['Independence', 'Innovation', 'Intellectual connection', 'Mutual respect'],
    cons: ['Emotional distance', 'Unpredictability', 'Stubbornness', 'Different priorities'],
    advice: 'Work on emotional intimacy while respecting each other\'s need for independence.'
  },
  'Aries-Pisces': {
    score: 65,
    title: 'Fire and Water',
    description: 'Aries can inspire Pisces to be more confident, while Pisces can teach Aries about empathy and emotional depth.',
    pros: ['Emotional growth', 'Inspiration', 'Creativity', 'Compassion'],
    cons: ['Sensitivity clashes', 'Different energy levels', 'Communication gaps', 'Emotional misunderstandings'],
    advice: 'Aries should be more gentle, while Pisces should communicate needs more clearly.'
  }
};

// Generate compatibility data for all combinations
function getCompatibilityKey(sign1, sign2) {
  const key1 = `${sign1}-${sign2}`;
  const key2 = `${sign2}-${sign1}`;
  
  if (compatibilityData[key1]) return key1;
  if (compatibilityData[key2]) return key2;
  
  // Generate basic compatibility based on elements
  return generateBasicCompatibility(sign1, sign2);
}

function generateBasicCompatibility(sign1, sign2) {
  const element1 = zodiacSigns.find(s => s.name === sign1)?.element;
  const element2 = zodiacSigns.find(s => s.name === sign2)?.element;
  
  let score = 50;
  let title = 'Unique Connection';
  let description = `${sign1} and ${sign2} create an interesting dynamic with their unique combination of traits.`;
  
  // Element compatibility
  if (element1 === element2) {
    score += 20;
    title = 'Same Element Harmony';
  } else if (
    (element1 === 'Fire' && element2 === 'Air') ||
    (element1 === 'Air' && element2 === 'Fire') ||
    (element1 === 'Earth' && element2 === 'Water') ||
    (element1 === 'Water' && element2 === 'Earth')
  ) {
    score += 15;
    title = 'Complementary Elements';
  }
  
  return {
    score,
    title,
    description,
    pros: ['Unique perspectives', 'Growth opportunities', 'Learning experiences', 'Interesting dynamics'],
    cons: ['Different approaches', 'Communication challenges', 'Adjustment needed', 'Patience required'],
    advice: 'Focus on understanding and appreciating each other\'s unique qualities.'
  };
}

export default function CompatibilityScreen() {
  const [yourSign, setYourSign] = useState('');
  const [partnerSign, setPartnerSign] = useState('');
  const [compatibility, setCompatibility] = useState(null);

  const checkCompatibility = () => {
    if (!yourSign || !partnerSign) return;
    
    const key = getCompatibilityKey(yourSign, partnerSign);
    let result;
    
    if (typeof key === 'string' && compatibilityData[key]) {
      result = compatibilityData[key];
    } else {
      result = generateBasicCompatibility(yourSign, partnerSign);
    }
    
    setCompatibility({
      ...result,
      yourSign,
      partnerSign
    });
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#FF9800';
    return '#F44336';
  };

  const getScoreText = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Challenging';
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="heart" size={30} color="#ffd700" />
          <Text style={styles.headerTitle}>Compatibility</Text>
          <Text style={styles.subtitle}>Discover your cosmic connection</Text>
        </View>

        {/* Sign Selection */}
        <View style={styles.selectionContainer}>
          <Text style={styles.selectionTitle}>Select Signs to Compare</Text>
          
          {/* Your Sign */}
          <View style={styles.signSection}>
            <Text style={styles.signSectionTitle}>Your Sign</Text>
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
                    yourSign === sign.name && styles.selectedSignButton
                  ]}
                  onPress={() => setYourSign(sign.name)}
                >
                  <Text style={styles.signSymbol}>{sign.symbol}</Text>
                  <Text style={[
                    styles.signName,
                    yourSign === sign.name && styles.selectedSignName
                  ]}>
                    {sign.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Partner Sign */}
          <View style={styles.signSection}>
            <Text style={styles.signSectionTitle}>Partner's Sign</Text>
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
                    partnerSign === sign.name && styles.selectedSignButton
                  ]}
                  onPress={() => setPartnerSign(sign.name)}
                >
                  <Text style={styles.signSymbol}>{sign.symbol}</Text>
                  <Text style={[
                    styles.signName,
                    partnerSign === sign.name && styles.selectedSignName
                  ]}>
                    {sign.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Check Button */}
          <TouchableOpacity 
            style={[
              styles.checkButton,
              (!yourSign || !partnerSign) && styles.disabledButton
            ]}
            onPress={checkCompatibility}
            disabled={!yourSign || !partnerSign}
          >
            <Ionicons name="heart" size={20} color={(!yourSign || !partnerSign) ? '#888' : '#1a1a2e'} />
            <Text style={[
              styles.checkButtonText,
              (!yourSign || !partnerSign) && styles.disabledButtonText
            ]}>
              Check Compatibility
            </Text>
          </TouchableOpacity>
        </View>

        {/* Compatibility Results */}
        {compatibility && (
          <View style={styles.resultsContainer}>
            {/* Score Card */}
            <View style={styles.scoreCard}>
              <View style={styles.signPair}>
                <View style={styles.signDisplay}>
                  <Text style={styles.displaySymbol}>
                    {zodiacSigns.find(s => s.name === compatibility.yourSign)?.symbol}
                  </Text>
                  <Text style={styles.displayName}>{compatibility.yourSign}</Text>
                </View>
                <Ionicons name="heart" size={30} color="#ffd700" style={styles.heartIcon} />
                <View style={styles.signDisplay}>
                  <Text style={styles.displaySymbol}>
                    {zodiacSigns.find(s => s.name === compatibility.partnerSign)?.symbol}
                  </Text>
                  <Text style={styles.displayName}>{compatibility.partnerSign}</Text>
                </View>
              </View>
              
              <View style={styles.scoreSection}>
                <Text style={[styles.scoreNumber, { color: getScoreColor(compatibility.score) }]}>
                  {compatibility.score}%
                </Text>
                <Text style={styles.scoreLabel}>{getScoreText(compatibility.score)} Match</Text>
                <Text style={styles.compatibilityTitle}>{compatibility.title}</Text>
              </View>
            </View>

            {/* Description */}
            <View style={styles.descriptionCard}>
              <Text style={styles.descriptionText}>{compatibility.description}</Text>
            </View>

            {/* Pros and Cons */}
            <View style={styles.prosConsContainer}>
              <View style={styles.prosContainer}>
                <Text style={styles.prosConsTitle}>Strengths</Text>
                {compatibility.pros.map((pro, index) => (
                  <View key={index} style={styles.listItem}>
                    <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                    <Text style={styles.listText}>{pro}</Text>
                  </View>
                ))}
              </View>
              
              <View style={styles.consContainer}>
                <Text style={styles.prosConsTitle}>Challenges</Text>
                {compatibility.cons.map((con, index) => (
                  <View key={index} style={styles.listItem}>
                    <Ionicons name="alert-circle" size={16} color="#FF9800" />
                    <Text style={styles.listText}>{con}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Advice */}
            <View style={styles.adviceCard}>
              <View style={styles.adviceHeader}>
                <Ionicons name="bulb" size={24} color="#ffd700" />
                <Text style={styles.adviceTitle}>Relationship Advice</Text>
              </View>
              <Text style={styles.adviceText}>{compatibility.advice}</Text>
            </View>
          </View>
        )}

        {/* Info Card */}
        {!compatibility && (
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={24} color="#ffd700" />
            <Text style={styles.infoText}>
              Select both zodiac signs to discover your compatibility score and get insights 
              about your relationship dynamics, strengths, and areas for growth.
            </Text>
          </View>
        )}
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
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 5,
  },
  selectionContainer: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  selectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 20,
    textAlign: 'center',
  },
  signSection: {
    marginBottom: 20,
  },
  signSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 10,
  },
  signSelector: {
    paddingHorizontal: 5,
  },
  signButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 70,
    marginHorizontal: 3,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  selectedSignButton: {
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderColor: '#ffd700',
  },
  signSymbol: {
    fontSize: 20,
    color: '#ffffff',
  },
  signName: {
    fontSize: 10,
    color: '#ffffff',
    marginTop: 3,
    textAlign: 'center',
  },
  selectedSignName: {
    color: '#ffd700',
    fontWeight: 'bold',
  },
  checkButton: {
    backgroundColor: '#ffd700',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  checkButtonText: {
    color: '#1a1a2e',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  disabledButtonText: {
    color: '#888',
  },
  resultsContainer: {
    marginHorizontal: 20,
  },
  scoreCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
  },
  signPair: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  signDisplay: {
    alignItems: 'center',
  },
  displaySymbol: {
    fontSize: 40,
    color: '#ffd700',
  },
  displayName: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
    marginTop: 5,
  },
  heartIcon: {
    marginHorizontal: 20,
  },
  scoreSection: {
    alignItems: 'center',
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
  },
  compatibilityTitle: {
    fontSize: 18,
    color: '#ffd700',
    fontWeight: 'bold',
    marginTop: 5,
  },
  descriptionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  descriptionText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
    textAlign: 'center',
  },
  prosConsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  prosContainer: {
    flex: 1,
    marginRight: 10,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 10,
    padding: 15,
  },
  consContainer: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
    borderRadius: 10,
    padding: 15,
  },
  prosConsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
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
  adviceCard: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  adviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  adviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffd700',
    marginLeft: 10,
  },
  adviceText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
  },
  infoCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
    marginLeft: 15,
    flex: 1,
  },
});