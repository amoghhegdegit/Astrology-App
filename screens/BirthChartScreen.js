import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const planets = {
  Sun: { symbol: '☉', color: '#FFD700' },
  Moon: { symbol: '☽', color: '#C0C0C0' },
  Mercury: { symbol: '☿', color: '#FFA500' },
  Venus: { symbol: '♀', color: '#FF69B4' },
  Mars: { symbol: '♂', color: '#FF4500' },
  Jupiter: { symbol: '♃', color: '#4169E1' },
  Saturn: { symbol: '♄', color: '#8B4513' },
  Uranus: { symbol: '♅', color: '#00CED1' },
  Neptune: { symbol: '♆', color: '#4B0082' },
  Pluto: { symbol: '♇', color: '#800080' }
};

const houses = [
  { number: 1, name: 'Self & Identity', description: 'Your personality, appearance, and first impressions' },
  { number: 2, name: 'Money & Values', description: 'Your possessions, values, and earning ability' },
  { number: 3, name: 'Communication', description: 'Your communication style, siblings, and short trips' },
  { number: 4, name: 'Home & Family', description: 'Your home, family, roots, and emotional foundation' },
  { number: 5, name: 'Creativity & Romance', description: 'Your creativity, children, romance, and self-expression' },
  { number: 6, name: 'Health & Work', description: 'Your daily routine, health, work, and service to others' },
  { number: 7, name: 'Partnerships', description: 'Your relationships, marriage, and business partnerships' },
  { number: 8, name: 'Transformation', description: 'Your shared resources, transformation, and rebirth' },
  { number: 9, name: 'Philosophy & Travel', description: 'Your beliefs, higher education, and long-distance travel' },
  { number: 10, name: 'Career & Reputation', description: 'Your career, reputation, and public image' },
  { number: 11, name: 'Friends & Dreams', description: 'Your friendships, groups, hopes, and wishes' },
  { number: 12, name: 'Spirituality & Subconscious', description: 'Your spirituality, subconscious, and hidden enemies' }
];

// Simplified birth chart calculation (for demo purposes)
function calculateBirthChart(birthDate, birthTime, birthPlace) {
  // This is a simplified calculation for demonstration
  // In a real app, you would use a proper astronomical library
  const date = new Date(birthDate + 'T' + birthTime);
  const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  
  // Calculate sun sign based on date
  const sunSign = getSunSign(date.getMonth() + 1, date.getDate());
  
  // Generate mock planetary positions
  const planetaryPositions = {};
  Object.keys(planets).forEach((planet, index) => {
    const basePosition = (dayOfYear * (index + 1) * 7) % 360;
    const sign = getZodiacSign(basePosition);
    const house = ((basePosition / 30) % 12) + 1;
    
    planetaryPositions[planet] = {
      sign: sign,
      degree: Math.floor(basePosition % 30),
      house: Math.floor(house)
    };
  });
  
  return {
    sunSign,
    planetaryPositions,
    ascendant: getZodiacSign((dayOfYear * 13) % 360),
    midheaven: getZodiacSign((dayOfYear * 17) % 360)
  };
}

function getSunSign(month, day) {
  const dates = [
    { sign: 'Capricorn', start: [12, 22], end: [1, 19] },
    { sign: 'Aquarius', start: [1, 20], end: [2, 18] },
    { sign: 'Pisces', start: [2, 19], end: [3, 20] },
    { sign: 'Aries', start: [3, 21], end: [4, 19] },
    { sign: 'Taurus', start: [4, 20], end: [5, 20] },
    { sign: 'Gemini', start: [5, 21], end: [6, 20] },
    { sign: 'Cancer', start: [6, 21], end: [7, 22] },
    { sign: 'Leo', start: [7, 23], end: [8, 22] },
    { sign: 'Virgo', start: [8, 23], end: [9, 22] },
    { sign: 'Libra', start: [9, 23], end: [10, 22] },
    { sign: 'Scorpio', start: [10, 23], end: [11, 21] },
    { sign: 'Sagittarius', start: [11, 22], end: [12, 21] }
  ];
  
  for (let dateRange of dates) {
    const [startMonth, startDay] = dateRange.start;
    const [endMonth, endDay] = dateRange.end;
    
    if ((month === startMonth && day >= startDay) || 
        (month === endMonth && day <= endDay)) {
      return dateRange.sign;
    }
  }
  return 'Capricorn';
}

function getZodiacSign(degree) {
  const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
                'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  return signs[Math.floor(degree / 30)];
}

const zodiacSymbols = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};

export default function BirthChartScreen() {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [chartData, setChartData] = useState(null);
  const [activeTab, setActiveTab] = useState('planets');

  const generateChart = () => {
    if (!birthDate || !birthTime || !birthPlace) {
      Alert.alert('Missing Information', 'Please fill in all fields to generate your birth chart.');
      return;
    }
    
    const chart = calculateBirthChart(birthDate, birthTime, birthPlace);
    setChartData(chart);
  };

  const clearChart = () => {
    setChartData(null);
    setBirthDate('');
    setBirthTime('');
    setBirthPlace('');
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="pie-chart" size={30} color="#ffd700" />
          <Text style={styles.headerTitle}>Birth Chart</Text>
          <Text style={styles.subtitle}>Discover your cosmic blueprint</Text>
        </View>

        {/* Input Form */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Birth Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Birth Date</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#888"
              value={birthDate}
              onChangeText={setBirthDate}
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Birth Time</Text>
            <TextInput
              style={styles.input}
              placeholder="HH:MM (24-hour format)"
              placeholderTextColor="#888"
              value={birthTime}
              onChangeText={setBirthTime}
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Birth Place</Text>
            <TextInput
              style={styles.input}
              placeholder="City, Country"
              placeholderTextColor="#888"
              value={birthPlace}
              onChangeText={setBirthPlace}
            />
          </View>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.generateButton} onPress={generateChart}>
              <Ionicons name="star" size={20} color="#1a1a2e" />
              <Text style={styles.generateButtonText}>Generate Chart</Text>
            </TouchableOpacity>
            
            {chartData && (
              <TouchableOpacity style={styles.clearButton} onPress={clearChart}>
                <Ionicons name="refresh" size={20} color="#ffd700" />
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Chart Results */}
        {chartData && (
          <View style={styles.chartContainer}>
            {/* Chart Overview */}
            <View style={styles.overviewCard}>
              <Text style={styles.overviewTitle}>Your Chart Overview</Text>
              <View style={styles.overviewGrid}>
                <View style={styles.overviewItem}>
                  <Text style={styles.overviewLabel}>Sun Sign</Text>
                  <Text style={styles.overviewValue}>
                    {zodiacSymbols[chartData.sunSign]} {chartData.sunSign}
                  </Text>
                </View>
                <View style={styles.overviewItem}>
                  <Text style={styles.overviewLabel}>Ascendant</Text>
                  <Text style={styles.overviewValue}>
                    {zodiacSymbols[chartData.ascendant]} {chartData.ascendant}
                  </Text>
                </View>
                <View style={styles.overviewItem}>
                  <Text style={styles.overviewLabel}>Midheaven</Text>
                  <Text style={styles.overviewValue}>
                    {zodiacSymbols[chartData.midheaven]} {chartData.midheaven}
                  </Text>
                </View>
              </View>
            </View>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
              <TouchableOpacity 
                style={[styles.tab, activeTab === 'planets' && styles.activeTab]}
                onPress={() => setActiveTab('planets')}
              >
                <Text style={[styles.tabText, activeTab === 'planets' && styles.activeTabText]}>
                  Planets
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.tab, activeTab === 'houses' && styles.activeTab]}
                onPress={() => setActiveTab('houses')}
              >
                <Text style={[styles.tabText, activeTab === 'houses' && styles.activeTabText]}>
                  Houses
                </Text>
              </TouchableOpacity>
            </View>

            {/* Planetary Positions */}
            {activeTab === 'planets' && (
              <View style={styles.planetsContainer}>
                <Text style={styles.sectionTitle}>Planetary Positions</Text>
                {Object.entries(chartData.planetaryPositions).map(([planet, position]) => (
                  <View key={planet} style={styles.planetItem}>
                    <View style={styles.planetHeader}>
                      <Text style={[styles.planetSymbol, { color: planets[planet].color }]}>
                        {planets[planet].symbol}
                      </Text>
                      <Text style={styles.planetName}>{planet}</Text>
                    </View>
                    <View style={styles.planetPosition}>
                      <Text style={styles.positionText}>
                        {zodiacSymbols[position.sign]} {position.sign} {position.degree}°
                      </Text>
                      <Text style={styles.houseText}>House {position.house}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Houses Information */}
            {activeTab === 'houses' && (
              <View style={styles.housesContainer}>
                <Text style={styles.sectionTitle}>Houses & Their Meanings</Text>
                {houses.map((house) => (
                  <View key={house.number} style={styles.houseItem}>
                    <View style={styles.houseHeader}>
                      <View style={styles.houseNumber}>
                        <Text style={styles.houseNumberText}>{house.number}</Text>
                      </View>
                      <Text style={styles.houseName}>{house.name}</Text>
                    </View>
                    <Text style={styles.houseDescription}>{house.description}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Info Card */}
        {!chartData && (
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={24} color="#ffd700" />
            <Text style={styles.infoText}>
              Enter your birth information to generate a personalized birth chart. 
              This will show you the positions of planets and their meanings in your life.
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
  formContainer: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 15,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  generateButton: {
    backgroundColor: '#ffd700',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginRight: 10,
  },
  generateButtonText: {
    color: '#1a1a2e',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  clearButton: {
    backgroundColor: 'transparent',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ffd700',
  },
  clearButtonText: {
    color: '#ffd700',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  chartContainer: {
    marginHorizontal: 20,
  },
  overviewCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  overviewTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 15,
    textAlign: 'center',
  },
  overviewGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  overviewItem: {
    alignItems: 'center',
  },
  overviewLabel: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 5,
  },
  overviewValue: {
    fontSize: 16,
    color: '#ffd700',
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: '#ffd700',
  },
  tabText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#1a1a2e',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 15,
  },
  planetsContainer: {
    marginBottom: 20,
  },
  planetItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planetSymbol: {
    fontSize: 24,
    marginRight: 10,
  },
  planetName: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },
  planetPosition: {
    alignItems: 'flex-end',
  },
  positionText: {
    fontSize: 14,
    color: '#ffd700',
    fontWeight: '500',
  },
  houseText: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 2,
  },
  housesContainer: {
    marginBottom: 20,
  },
  houseItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  houseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  houseNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ffd700',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  houseNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  houseName: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
  houseDescription: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    lineHeight: 20,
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