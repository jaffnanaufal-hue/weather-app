import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { fetchWeatherByCity, WeatherData } from './services/weatherApi';

// Kode cuaca WMO ke ikon dan deskripsi
const getWeatherInfo = (code: number) => {
  if (code === 0) return { label: 'Cerah', icon: 'sunny' as const };
  if (code <= 3) return { label: 'Berawan', icon: 'partly-sunny' as const };
  if (code <= 48) return { label: 'Berkabut', icon: 'cloudy' as const };
  if (code <= 67) return { label: 'Hujan', icon: 'rainy' as const };
  if (code <= 77) return { label: 'Salju', icon: 'snow' as const };
  if (code <= 82) return { label: 'Hujan Deras', icon: 'rainy' as const };
  if (code <= 86) return { label: 'Salju', icon: 'snow' as const };
  return { label: 'Badai Petir', icon: 'thunderstorm' as const };
};

function WeatherScreen() {
  const [city, setCity] = useState('Bandung');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!city.trim() || loading) return;
    Keyboard.dismiss();
    setLoading(true);
    setError(null);
    try {
      setWeather(await fetchWeatherByCity(city));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data cuaca.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch(); // tampilkan Bandung saat aplikasi dibuka
  }, []);

  const info = weather ? getWeatherInfo(weather.weathercode) : null;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Cek Cuaca</Text>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama kota..."
          placeholderTextColor="#94a3b8"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch} disabled={loading}>
          <Ionicons name="search" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#38bdf8" style={styles.loading} />}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {!loading && weather && info && (
        <View style={styles.card}>
          <Text style={styles.cityText}>
            {weather.city}, {weather.country}
          </Text>
          <Ionicons name={info.icon} size={84} color="#facc15" style={styles.icon} />
          <Text style={styles.tempText}>{Math.round(weather.temperature)}°C</Text>
          <Text style={styles.descText}>{info.label}</Text>
          <View style={styles.detailRow}>
            <Ionicons name="speedometer-outline" size={20} color="#cbd5e1" />
            <Text style={styles.detailText}>Angin: {weather.windspeed} km/j</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <WeatherScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', paddingHorizontal: 20, paddingTop: 20 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#f8fafc', marginBottom: 20, textAlign: 'center' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  input: { flex: 1, color: '#f8fafc', paddingVertical: 12, fontSize: 16 },
  searchButton: { backgroundColor: '#0284c7', padding: 10, borderRadius: 8 },
  loading: { marginTop: 40 },
  errorText: { color: '#f87171', textAlign: 'center', fontSize: 16, marginTop: 20 },
  card: { backgroundColor: '#1e293b', borderRadius: 20, padding: 28, alignItems: 'center', elevation: 5 },
  cityText: { fontSize: 22, fontWeight: '600', color: '#e2e8f0', textAlign: 'center' },
  icon: { marginVertical: 16 },
  tempText: { fontSize: 56, fontWeight: 'bold', color: '#fff' },
  descText: { fontSize: 18, color: '#94a3b8', marginTop: 4, marginBottom: 20 },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#334155',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  detailText: { color: '#e2e8f0', fontSize: 14 },
});
