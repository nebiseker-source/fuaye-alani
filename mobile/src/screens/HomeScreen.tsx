import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, SafeAreaView, StatusBar, ActivityIndicator } from 'react-native';
import { ShoppingCart, Star } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: Props) {
  const [plays, setPlays] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Backend API'sinden oyunları getir
  useEffect(() => {
    fetch('http://localhost:5000/api/plays')
      .then(res => res.json())
      .then(data => {
        setPlays(data);
        setLoading(false);
      })
      .catch(err => {
        // Hata durumunda (Örn: Cihaz localhost'a erişemezse) Mock Veri Göster
        setPlays([
          { _id: '1', title: "Bir Delinin Hatıra Defteri", rating: 9.8, posterUrl: "https://images.unsplash.com/photo-1503095396549-80705bc06ee0?auto=format&fit=crop&w=300&q=80" },
          { _id: '2', title: "Cimri: Moliere", rating: 8.5, posterUrl: "https://images.unsplash.com/photo-1514525253344-f81bad373c42?auto=format&fit=crop&w=300&q=80" }
        ]);
        setLoading(false);
      });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>FUAYE <Text style={styles.logoDot}>ALANI</Text></Text>
        <TouchableOpacity style={styles.cartBtn}>
          <ShoppingCart size={24} color="#FFF" />
          <View style={styles.badge}><Text style={styles.badgeText}>2</Text></View>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Öne Çıkanlar</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color="#FFD700" style={{ marginVertical: 40 }} />
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {plays.map((play) => (
              <TouchableOpacity 
                key={play._id} 
                style={styles.card}
                onPress={() => navigation.navigate('PlayDetail', { 
                  playId: play._id, 
                  title: play.title, 
                  posterUrl: play.posterUrl, 
                  rating: play.rating 
                })}
              >
                <Image source={{ uri: play.posterUrl }} style={styles.poster} />
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle} numberOfLines={1}>{play.title}</Text>
                  <View style={styles.metaRow}>
                    <Star size={14} color="#FFD700" fill="#FFD700" />
                    <Text style={styles.ratingText}>{play.rating}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View style={styles.bookingCard}>
          <Text style={styles.bookingTitle}>Sıradaki Etkinliğin</Text>
          <Text style={styles.bookingSub}>Zorlu PSM | Bu Akşam 20:30</Text>
          <TouchableOpacity style={styles.ticketBtn}>
            <Text style={styles.ticketBtnText}>Koltuk Seç ve Bilet Al</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logo: { fontSize: 24, fontWeight: '900', color: '#FFD700', letterSpacing: -1 },
  logoDot: { color: '#888', fontSize: 14 },
  scrollContent: { padding: 20 },
  sectionTitle: { color: '#FFF', fontSize: 22, fontWeight: '800', marginBottom: 20 },
  horizontalScroll: { marginBottom: 30 },
  card: { width: 160, marginRight: 20 },
  poster: { width: 160, height: 240, borderRadius: 16, marginBottom: 10, backgroundColor: '#333' },
  cardInfo: { paddingHorizontal: 4 },
  cardTitle: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  ratingText: { color: '#888', fontSize: 12, fontWeight: '600' },
  bookingCard: { backgroundColor: '#1a1a1a', padding: 25, borderRadius: 24, borderWidth: 1, borderColor: '#333' },
  bookingTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  bookingSub: { color: '#888', marginBottom: 20, marginTop: 5 },
  ticketBtn: { backgroundColor: '#FFD700', padding: 15, borderRadius: 12, alignItems: 'center' },
  ticketBtnText: { color: '#000', fontWeight: '700', fontSize: 16 }
});
