import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const items = [
  ['خودشناسی و ارزیابی', 'شناخت الگوها، نیازها و شیوه‌های مواجهه با دشواری‌ها'],
  ['تمرین و رشد فردی', 'تمرین‌های هدفمند و پیگیری مسیر تغییر'],
  ['ارتباط با متخصص', 'ارتباط آگاهانه میان مراجع و درمانگر'],
  ['یادگیری و آگاهی', 'محتوای آموزشی و برنامه‌های رشد روان‌شناختی'],
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>روانلاین</Text>
        <Text style={styles.eyebrow}>زیست‌بوم دیجیتال سلامت روان و رشد انسان</Text>
        <Text style={styles.title}>شناخت عمیق‌تر خود، انتخاب آگاهانه‌تر زندگی</Text>
        <Text style={styles.intro}>فضایی یکپارچه برای خودشناسی، یادگیری، تمرین و دسترسی به خدمات تخصصی روان‌شناسی.</Text>
        <View style={styles.list}>
          {items.map(([title, description], index) => (
            <View style={styles.card} key={title}>
              <Text style={styles.number}>۰{index + 1}</Text>
              <Text style={styles.cardTitle}>{title}</Text>
              <Text style={styles.description}>{description}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.footer}>روانلاین · نسخه در حال توسعه</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f7f8f5' },
  container: { padding: 24, paddingTop: 44 },
  brand: { color: '#1d6b55', fontSize: 30, fontWeight: '800', textAlign: 'right' },
  eyebrow: { color: '#1d6b55', marginTop: 52, textAlign: 'right', fontSize: 13 },
  title: { color: '#17231f', fontSize: 34, lineHeight: 52, fontWeight: '700', textAlign: 'right', marginTop: 16 },
  intro: { color: '#64736c', fontSize: 15, lineHeight: 29, textAlign: 'right', marginTop: 12 },
  list: { marginTop: 38, gap: 12 },
  card: { backgroundColor: '#fff', borderColor: '#e2e8e2', borderWidth: 1, borderRadius: 12, padding: 20 },
  number: { color: '#1d6b55', textAlign: 'right', fontSize: 12 },
  cardTitle: { color: '#17231f', fontSize: 18, fontWeight: '700', textAlign: 'right', marginTop: 12 },
  description: { color: '#64736c', fontSize: 13, lineHeight: 25, textAlign: 'right', marginTop: 6 },
  footer: { color: '#64736c', textAlign: 'center', marginTop: 36, marginBottom: 24, fontSize: 12 },
});
