import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const HinduCalendarScreen = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [panchang, setPanchang] = useState(null);

  // Hindu months
  const hinduMonths = [
    'Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha',
    'Shravana', 'Bhadrapada', 'Ashwin', 'Kartik',
    'Margashirsha', 'Pausha', 'Magha', 'Phalguna'
  ];

  // Nakshatras (27 lunar mansions)
  const nakshatras = [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira',
    'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha',
    'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati',
    'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
    'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
    'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
  ];

  // Tithis (lunar days)
  const tithis = [
    'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
    'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
    'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima/Amavasya'
  ];

  // Yoga (27 combinations)
  const yogas = [
    'Vishkumbha', 'Preeti', 'Ayushman', 'Saubhagya', 'Shobhana',
    'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda',
    'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
    'Siddhi', 'Vyatipata', 'Variyana', 'Parigha', 'Shiva',
    'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma',
    'Indra', 'Vaidhriti'
  ];

  // Karanas (11 types)
  const karanas = [
    'Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara',
    'Vanija', 'Vishti', 'Shakuni', 'Chatushpada', 'Naga', 'Kimstughna'
  ];

  // Hindu festivals
  const festivals = {
    1: ['Makar Sankranti', 'Vasant Panchami'],
    2: ['Maha Shivratri', 'Holi'],
    3: ['Ram Navami', 'Hanuman Jayanti'],
    4: ['Akshaya Tritiya', 'Buddha Purnima'],
    5: ['Ganga Dussehra', 'Rath Yatra'],
    6: ['Guru Purnima', 'Nag Panchami'],
    7: ['Raksha Bandhan', 'Krishna Janmashtami'],
    8: ['Ganesh Chaturthi', 'Pitru Paksha'],
    9: ['Navratri', 'Dussehra'],
    10: ['Karva Chauth', 'Diwali'],
    11: ['Bhai Dooj', 'Guru Nanak Jayanti'],
    12: ['Vivah Panchami', 'Gita Jayanti']
  };

  useEffect(() => {
    generatePanchang();
  }, [currentDate]);

  const generatePanchang = () => {
    const dayOfYear = Math.floor((currentDate - new Date(currentDate.getFullYear(), 0, 0)) / 86400000);
    
    // Calculate Hindu calendar elements (simplified calculations)
    const tithi = tithis[dayOfYear % 15];
    const nakshatra = nakshatras[dayOfYear % 27];
    const yoga = yogas[dayOfYear % 27];
    const karana = karanas[dayOfYear % 11];
    const hinduMonth = hinduMonths[currentDate.getMonth()];
    const monthFestivals = festivals[currentDate.getMonth() + 1] || [];
    
    // Calculate sunrise and sunset (approximate)
    const sunrise = new Date(currentDate);
    sunrise.setHours(6, 30, 0, 0);
    const sunset = new Date(currentDate);
    sunset.setHours(18, 30, 0, 0);

    setPanchang({
      tithi,
      nakshatra,
      yoga,
      karana,
      hinduMonth,
      sunrise: sunrise.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      sunset: sunset.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      festivals: monthFestivals,
      moonPhase: getMoonPhase(dayOfYear)
    });
  };

  const getMoonPhase = (dayOfYear) => {
    const phases = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 
                   'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
    return phases[dayOfYear % 8];
  };

  const changeDate = (days) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate);
  };

  const showNakshatraInfo = (nakshatra) => {
    const nakshatraInfo = {
      'Ashwini': 'Ruled by Ketu. Good for healing, travel, and new beginnings.',
      'Bharani': 'Ruled by Venus. Favorable for creativity and artistic pursuits.',
      'Krittika': 'Ruled by Sun. Good for purification and spiritual practices.',
      'Rohini': 'Ruled by Moon. Excellent for agriculture and material growth.',
      'Mrigashira': 'Ruled by Mars. Good for research and seeking knowledge.'
    };
    
    const info = nakshatraInfo[nakshatra] || 'A powerful nakshatra with unique spiritual significance.';
    Alert.alert(`${nakshatra} Nakshatra`, info);
  };

  if (!panchang) {
    return (
      <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
        <Text style={styles.loadingText}>Loading Panchang...</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Date Navigation */}
        <View style={styles.dateNavigation}>
          <TouchableOpacity onPress={() => changeDate(-1)} style={styles.navButton}>
            <Text style={styles.navButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.currentDate}>
            {currentDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
          <TouchableOpacity onPress={() => changeDate(1)} style={styles.navButton}>
            <Text style={styles.navButtonText}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Hindu Month */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🕉️ Hindu Month</Text>
          <Text style={styles.hinduMonth}>{panchang.hinduMonth}</Text>
        </View>

        {/* Panchang Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📅 Panchang</Text>
          
          <View style={styles.panchangItem}>
            <Text style={styles.panchangLabel}>Tithi:</Text>
            <Text style={styles.panchangValue}>{panchang.tithi}</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.panchangItem}
            onPress={() => showNakshatraInfo(panchang.nakshatra)}
          >
            <Text style={styles.panchangLabel}>Nakshatra:</Text>
            <Text style={[styles.panchangValue, styles.clickable]}>{panchang.nakshatra} ℹ️</Text>
          </TouchableOpacity>
          
          <View style={styles.panchangItem}>
            <Text style={styles.panchangLabel}>Yoga:</Text>
            <Text style={styles.panchangValue}>{panchang.yoga}</Text>
          </View>
          
          <View style={styles.panchangItem}>
            <Text style={styles.panchangLabel}>Karana:</Text>
            <Text style={styles.panchangValue}>{panchang.karana}</Text>
          </View>
        </View>

        {/* Sun & Moon */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>☀️ Sun & Moon</Text>
          
          <View style={styles.panchangItem}>
            <Text style={styles.panchangLabel}>Sunrise:</Text>
            <Text style={styles.panchangValue}>{panchang.sunrise}</Text>
          </View>
          
          <View style={styles.panchangItem}>
            <Text style={styles.panchangLabel}>Sunset:</Text>
            <Text style={styles.panchangValue}>{panchang.sunset}</Text>
          </View>
          
          <View style={styles.panchangItem}>
            <Text style={styles.panchangLabel}>Moon Phase:</Text>
            <Text style={styles.panchangValue}>{panchang.moonPhase}</Text>
          </View>
        </View>

        {/* Festivals */}
        {panchang.festivals.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🎉 Festivals This Month</Text>
            {panchang.festivals.map((festival, index) => (
              <Text key={index} style={styles.festival}>
                • {festival}
              </Text>
            ))}
          </View>
        )}

        {/* Spiritual Guidance */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🙏 Today's Spiritual Guidance</Text>
          <Text style={styles.guidance}>
            On this auspicious day of {panchang.tithi} in {panchang.hinduMonth}, 
            under the {panchang.nakshatra} nakshatra, it's favorable for meditation, 
            prayers, and spiritual practices. The {panchang.yoga} yoga brings 
            positive energy for personal growth.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
  dateNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
  },
  navButton: {
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
    borderRadius: 25,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonText: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
  },
  currentDate: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  cardTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  hinduMonth: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  panchangItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 5,
  },
  panchangLabel: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: '600',
  },
  panchangValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  clickable: {
    textDecorationLine: 'underline',
  },
  festival: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
    paddingLeft: 10,
  },
  guidance: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'justify',
  },
});

export default HinduCalendarScreen;