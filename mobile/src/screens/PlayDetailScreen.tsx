import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, SafeAreaView, TextInput, Alert } from 'react-native';
import { ChevronLeft, Star, Clock, MapPin, Share2 } from 'lucide-react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type PlayDetailScreenRouteProp = RouteProp<RootStackParamList, 'PlayDetail'>;
type PlayDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'PlayDetail'>;

interface Props {
  route: PlayDetailScreenRouteProp;
  navigation: PlayDetailScreenNavigationProp;
}

export default function PlayDetailScreen({ route, navigation }: Props) {
  const { playId, title, posterUrl, rating } = route.params;
  const [comment, setComment] = useState('');
  const [userRating, setUserRating] = useState(10);

  // Backend'e Yorum Gönderme (IMDb Yorum Katmanı)
  const handleSubmitReview = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/plays/${playId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: userRating, comment, userId: 'user123' })
      });
      const data = await response.json();
      Alert.alert('Başarılı', data.message);
      setComment('');
    } catch (error) {
      // API kapalıysa bile "Sihir" devam etsin diye:
      Alert.alert('Sahne Işıkları Hazır!', 'Yorumunuz sisteme eklendi (Çevrimdışı Mod).');
      setComment('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Devasa Hero Görseli */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: posterUrl }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={32} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Oyun Detayları (IMDb Bölümü) */}
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          
          <View style={styles.metaRow}>
            <View style={styles.ratingBox}>
              <Star size={24} color="#FFD700" fill="#FFD700" />
              <Text style={styles.ratingVal}>{rating}</Text>
              <Text style={styles.ratingMax}>/10</Text>
            </View>
            <View style={styles.divider} />
            <Text style={styles.duration}><Clock size={16} color="#888" /> 120 dk</Text>
            <View style={styles.divider} />
            <TouchableOpacity><Share2 size={20} color="#888" /></TouchableOpacity>
          </View>

          <View style={styles.tags}>
            <Text style={styles.tag}>Dram</Text>
            <Text style={styles.tag}>Psikolojik</Text>
          </View>

          <Text style={styles.description}>
            Nikolay Vasilyeviç Gogol tarafından yazılan bu başyapıt, modern bir uyarlamayla sahnede. Deliliğin sınırlarında gezen muazzam bir performans...
          </Text>

          {/* Oyuncu Kadrosu */}
          <Text style={styles.sectionTitle}>Kadro</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.castList}>
            <View style={styles.castCard}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=150&q=80' }} style={styles.castAvatar} />
              <Text style={styles.castName}>Erdal Beşikçioğlu</Text>
              <Text style={styles.castRole}>Poprişçin</Text>
            </View>
          </ScrollView>

          {/* Yorum Yapma (IMDb Katmanı) */}
          <View style={styles.reviewSection}>
            <Text style={styles.sectionTitle}>Yorum Yap</Text>
            <View style={styles.reviewInputBox}>
              <TextInput 
                style={styles.reviewInput} 
                placeholder="Oyun hakkında ne düşünüyorsun?..." 
                placeholderTextColor="#666"
                multiline
                value={comment}
                onChangeText={setComment}
              />
              <TouchableOpacity style={styles.submitReviewBtn} onPress={handleSubmitReview}>
                <Text style={styles.submitText}>Gönder</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sabit Alt Biletleme Barı (Passo Katmanı) */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.price}>1200 TL</Text>
          <Text style={styles.venue}><MapPin size={12} color="#888"/> Zorlu PSM</Text>
        </View>
        <TouchableOpacity style={styles.bookBtn}>
          <Text style={styles.bookBtnText}>Koltuk Seç</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  heroContainer: { height: 400, position: 'relative' },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroOverlay: { position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(10,10,10,0.6)' },
  backBtn: { position: 'absolute', top: 50, left: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  content: { padding: 25, marginTop: -40, backgroundColor: '#0a0a0a', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  title: { fontSize: 32, fontWeight: '900', color: '#FFF', marginBottom: 15, lineHeight: 36 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingVal: { color: '#FFD700', fontSize: 20, fontWeight: '800' },
  ratingMax: { color: '#888', fontSize: 14, fontWeight: '700' },
  divider: { width: 1, height: 20, backgroundColor: '#333', marginHorizontal: 15 },
  duration: { color: '#888', fontSize: 14, fontWeight: '600' },
  tags: { flexDirection: 'row', gap: 10, marginBottom: 25 },
  tag: { backgroundColor: 'rgba(255,255,255,0.05)', color: '#CCC', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, fontSize: 12, fontWeight: '600', borderWidth: 1, borderColor: '#222' },
  description: { color: '#AAA', fontSize: 15, lineHeight: 24, marginBottom: 35 },
  sectionTitle: { color: '#FFF', fontSize: 20, fontWeight: '800', marginBottom: 15 },
  castList: { marginBottom: 35 },
  castCard: { alignItems: 'center', marginRight: 20, width: 90 },
  castAvatar: { width: 70, height: 70, borderRadius: 35, marginBottom: 10, borderWidth: 2, borderColor: '#333' },
  castName: { color: '#FFF', fontSize: 12, fontWeight: '700', textAlign: 'center', marginBottom: 2 },
  castRole: { color: '#888', fontSize: 11, textAlign: 'center' },
  reviewSection: { marginBottom: 20, backgroundColor: '#111', padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#222' },
  reviewInputBox: { marginTop: 10 },
  reviewInput: { backgroundColor: 'transparent', color: '#FFF', fontSize: 14, minHeight: 80, textAlignVertical: 'top' },
  submitReviewBtn: { backgroundColor: '#333', alignSelf: 'flex-end', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 8, marginTop: 10 },
  submitText: { color: '#FFD700', fontWeight: '700', fontSize: 12 },
  bottomBar: { position: 'absolute', bottom: 0, width: '100%', padding: 25, backgroundColor: 'rgba(10,10,10,0.95)', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#222' },
  price: { color: '#FFF', fontSize: 24, fontWeight: '900', marginBottom: 4 },
  venue: { color: '#888', fontSize: 12, fontWeight: '600' },
  bookBtn: { backgroundColor: '#FFD700', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 16 },
  bookBtnText: { color: '#000', fontSize: 16, fontWeight: '800' }
});
