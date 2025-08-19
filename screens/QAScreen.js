import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const QAScreen = () => {
  const [question, setQuestion] = useState('');
  const [selectedZodiac, setSelectedZodiac] = useState('');
  const [questionType, setQuestionType] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];

  const questionTypes = [
    { id: 'love', label: 'Love & Relationships', icon: 'heart' },
    { id: 'career', label: 'Career & Money', icon: 'briefcase' },
    { id: 'health', label: 'Health & Wellness', icon: 'fitness' },
    { id: 'general', label: 'General Life', icon: 'star' },
    { id: 'spiritual', label: 'Spiritual Growth', icon: 'leaf' },
  ];

  const generateAnswer = () => {
    if (!question.trim() || !selectedZodiac || !questionType) {
      Alert.alert('Missing Information', 'Please fill in all fields before asking your question.');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const answers = {
        love: {
          Aries: "Your fiery nature attracts passionate connections. This week, be open to new romantic opportunities and trust your instincts in matters of the heart.",
          Taurus: "Stability and loyalty are your strengths in love. Focus on building deeper emotional connections and don't rush important relationship decisions.",
          Gemini: "Communication is key for you in relationships. Express your feelings clearly and listen actively to your partner's needs.",
          Cancer: "Your nurturing nature makes you a wonderful partner. Trust your intuition about people and don't be afraid to show vulnerability.",
          Leo: "Your charismatic personality draws others to you. Balance your need for attention with giving your partner the spotlight they deserve.",
          Virgo: "Your practical approach to love serves you well. Focus on the small gestures that show you care and don't overthink every interaction.",
          Libra: "Harmony in relationships is essential for you. Seek balance between giving and receiving, and don't avoid necessary conversations.",
          Scorpio: "Your intense emotions create deep connections. Trust is crucial for you - be patient as it develops naturally over time.",
          Sagittarius: "Your adventurous spirit needs freedom in love. Find someone who shares your zest for life and new experiences.",
          Capricorn: "You approach love with dedication and commitment. Don't let work overshadow your personal relationships - make time for romance.",
          Aquarius: "Your unique perspective on love sets you apart. Embrace your individuality while staying open to emotional intimacy.",
          Pisces: "Your compassionate heart feels deeply. Set healthy boundaries while maintaining your natural empathy and intuition."
        },
        career: {
          Aries: "Your leadership qualities shine in professional settings. Take initiative on new projects and don't be afraid to take calculated risks.",
          Taurus: "Your persistence and reliability make you valuable to any team. Focus on long-term goals and steady progress toward success.",
          Gemini: "Your adaptability and communication skills open many doors. Consider careers that involve networking, writing, or teaching.",
          Cancer: "Your intuitive nature helps you understand workplace dynamics. Trust your gut feelings about business decisions and team relationships.",
          Leo: "Your natural charisma makes you a born leader. Seek roles where you can inspire others and showcase your creative talents.",
          Virgo: "Your attention to detail and analytical skills are highly valued. Focus on roles that require precision and problem-solving abilities.",
          Libra: "Your diplomatic nature makes you excellent at mediation and teamwork. Consider careers in law, counseling, or human resources.",
          Scorpio: "Your determination and research skills lead to career success. You excel in roles requiring investigation, psychology, or transformation.",
          Sagittarius: "Your love of learning and adventure suits careers in education, travel, or international business. Stay curious and keep growing.",
          Capricorn: "Your ambition and discipline drive career advancement. Set clear goals and work steadily toward positions of authority and respect.",
          Aquarius: "Your innovative thinking brings fresh perspectives to any workplace. Consider careers in technology, humanitarian work, or research.",
          Pisces: "Your creativity and empathy suit careers in arts, healing, or service. Trust your intuition when making professional decisions."
        },
        health: {
          Aries: "Your high energy needs regular physical outlet. Engage in competitive sports or intense workouts, but remember to rest and recover.",
          Taurus: "Your steady nature benefits from consistent, gentle exercise routines. Focus on building sustainable healthy habits over time.",
          Gemini: "Your active mind needs variety in fitness routines. Try different activities to keep yourself engaged and motivated.",
          Cancer: "Your emotional well-being directly affects your physical health. Practice stress management and nurture yourself with self-care.",
          Leo: "Your vitality shines when you enjoy your fitness routine. Choose activities that make you feel confident and energized.",
          Virgo: "Your methodical approach to health serves you well. Create detailed wellness plans and track your progress systematically.",
          Libra: "Balance is key to your health and wellness. Seek harmony between work, rest, exercise, and social activities.",
          Scorpio: "Your intense nature benefits from transformative health practices. Consider yoga, meditation, or other mind-body connections.",
          Sagittarius: "Your adventurous spirit enjoys outdoor activities and sports. Explore hiking, cycling, or other activities that connect you with nature.",
          Capricorn: "Your disciplined approach helps you maintain long-term health goals. Set realistic targets and celebrate your achievements.",
          Aquarius: "Your unique perspective on wellness leads you to innovative health practices. Stay open to alternative healing methods.",
          Pisces: "Your sensitive nature requires gentle, nurturing health practices. Focus on activities that soothe both body and soul."
        },
        general: {
          Aries: "Your pioneering spirit leads you toward new adventures. Trust your instincts and don't be afraid to be the first to try something new.",
          Taurus: "Your grounded nature provides stability in uncertain times. Focus on building security while remaining open to positive changes.",
          Gemini: "Your curiosity opens doors to new knowledge and connections. Embrace learning opportunities and share your insights with others.",
          Cancer: "Your intuitive wisdom guides you through life's challenges. Trust your feelings and create a supportive environment for growth.",
          Leo: "Your generous heart and creative spirit inspire others. Share your talents and don't be afraid to take center stage when appropriate.",
          Virgo: "Your practical wisdom helps you navigate complex situations. Focus on solutions and use your analytical skills to help others.",
          Libra: "Your desire for harmony creates peaceful environments. Seek balance in all areas of life and mediate conflicts with grace.",
          Scorpio: "Your transformative power helps you overcome any obstacle. Embrace change as an opportunity for growth and renewal.",
          Sagittarius: "Your optimistic outlook attracts positive experiences. Stay open to new philosophies and expand your worldview through travel or study.",
          Capricorn: "Your determination and patience lead to lasting success. Set ambitious goals and work steadily toward achieving your dreams.",
          Aquarius: "Your humanitarian spirit drives you to make a difference. Use your unique perspective to contribute to positive social change.",
          Pisces: "Your compassionate nature brings healing to others. Trust your intuition and use your empathy to create meaningful connections."
        },
        spiritual: {
          Aries: "Your spiritual journey involves learning patience and channeling your energy toward higher purposes. Practice meditation to calm your fiery nature.",
          Taurus: "Your spiritual path focuses on connecting with nature and finding divine beauty in the physical world. Ground yourself through earth-based practices.",
          Gemini: "Your spiritual growth comes through learning and sharing wisdom. Explore different philosophies and find truth through intellectual understanding.",
          Cancer: "Your spiritual journey is deeply emotional and intuitive. Trust your psychic abilities and nurture your connection to the divine feminine.",
          Leo: "Your spiritual path involves expressing your divine creativity and inspiring others. Share your light and help others find their own inner radiance.",
          Virgo: "Your spiritual growth comes through service to others and attention to sacred details. Find the divine in daily routines and acts of kindness.",
          Libra: "Your spiritual journey seeks balance and harmony in all things. Practice forgiveness and work toward creating peace in your relationships.",
          Scorpio: "Your spiritual path involves deep transformation and rebirth. Embrace shadow work and use your intensity for spiritual healing.",
          Sagittarius: "Your spiritual journey is expansive and philosophical. Seek truth through higher learning, travel, and connection with different cultures.",
          Capricorn: "Your spiritual growth comes through discipline and commitment to higher principles. Build your spiritual practice with the same dedication you bring to worldly goals.",
          Aquarius: "Your spiritual path involves serving humanity and bringing innovative healing to the world. Connect with like-minded souls working for positive change.",
          Pisces: "Your spiritual journey is mystical and transcendent. Trust your psychic abilities and use your compassion to heal others and yourself."
        }
      };

      const personalizedAnswer = answers[questionType][selectedZodiac] || "The stars suggest focusing on your inner wisdom and trusting your intuition for guidance.";
      
      setAnswer(`🌟 **Cosmic Guidance for ${selectedZodiac}** 🌟\n\n${personalizedAnswer}\n\n✨ Remember, the stars guide but you create your own destiny. Use this insight as inspiration for your journey ahead.`);
      setIsLoading(false);
    }, 2000);
  };

  const clearForm = () => {
    setQuestion('');
    setSelectedZodiac('');
    setQuestionType('');
    setAnswer('');
  };

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Ionicons name="help-circle" size={40} color="#ffd700" />
            <Text style={styles.title}>Ask the Stars</Text>
            <Text style={styles.subtitle}>Get personalized cosmic guidance</Text>
          </View>

          <View style={styles.formContainer}>
            {/* Zodiac Sign Selection */}
            <Text style={styles.sectionTitle}>Your Zodiac Sign</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.zodiacContainer}>
              {zodiacSigns.map((sign) => (
                <TouchableOpacity
                  key={sign}
                  style={[
                    styles.zodiacButton,
                    selectedZodiac === sign && styles.selectedZodiac
                  ]}
                  onPress={() => setSelectedZodiac(sign)}
                >
                  <Text style={[
                    styles.zodiacText,
                    selectedZodiac === sign && styles.selectedZodiacText
                  ]}>
                    {sign}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Question Type Selection */}
            <Text style={styles.sectionTitle}>Question Category</Text>
            <View style={styles.categoryContainer}>
              {questionTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.categoryButton,
                    questionType === type.id && styles.selectedCategory
                  ]}
                  onPress={() => setQuestionType(type.id)}
                >
                  <Ionicons 
                    name={type.icon} 
                    size={20} 
                    color={questionType === type.id ? '#1a1a2e' : '#ffd700'} 
                  />
                  <Text style={[
                    styles.categoryText,
                    questionType === type.id && styles.selectedCategoryText
                  ]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Question Input */}
            <Text style={styles.sectionTitle}>Your Question</Text>
            <TextInput
              style={styles.questionInput}
              placeholder="Ask your question to the cosmos..."
              placeholderTextColor="#888"
              value={question}
              onChangeText={setQuestion}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearForm}
              >
                <Ionicons name="refresh" size={20} color="#ff6b6b" />
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.askButton,
                  (!question.trim() || !selectedZodiac || !questionType) && styles.disabledButton
                ]}
                onPress={generateAnswer}
                disabled={!question.trim() || !selectedZodiac || !questionType || isLoading}
              >
                {isLoading ? (
                  <Text style={styles.askButtonText}>Consulting Stars...</Text>
                ) : (
                  <>
                    <Ionicons name="sparkles" size={20} color="#1a1a2e" />
                    <Text style={styles.askButtonText}>Ask the Stars</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            {/* Answer Display */}
            {answer ? (
              <View style={styles.answerContainer}>
                <Text style={styles.answerTitle}>Cosmic Guidance</Text>
                <Text style={styles.answerText}>{answer}</Text>
              </View>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffd700',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#b8b8d1',
    marginTop: 5,
  },
  formContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffd700',
    marginBottom: 15,
    marginTop: 20,
  },
  zodiacContainer: {
    marginBottom: 10,
  },
  zodiacButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  selectedZodiac: {
    backgroundColor: '#ffd700',
  },
  zodiacText: {
    color: '#ffd700',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedZodiacText: {
    color: '#1a1a2e',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  selectedCategory: {
    backgroundColor: '#ffd700',
  },
  categoryText: {
    color: '#ffd700',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 5,
  },
  selectedCategoryText: {
    color: '#1a1a2e',
  },
  questionInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
    color: '#fff',
    fontSize: 16,
    minHeight: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  clearButton: {
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ff6b6b',
  },
  clearButtonText: {
    color: '#ff6b6b',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  },
  askButton: {
    backgroundColor: '#ffd700',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
  },
  askButtonText: {
    color: '#1a1a2e',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  answerContainer: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginTop: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  answerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 10,
    textAlign: 'center',
  },
  answerText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});

export default QAScreen;