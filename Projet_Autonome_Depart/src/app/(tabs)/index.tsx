import { activites } from '@/data/activites';
import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
export default function Accueil() {
  const nombreActivites = activites.length;
  const nombreCompletes = activites.filter(
    (a) => a.placesRestantes === 0
  ).length;
  const nombreDisponibles = activites.filter(
    (a) => a.placesRestantes > 0
  ).length;
  const totalPlaces = activites.reduce(
    (total, a) => total + a.placesRestantes,
    0
  );
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>
      <Text style={styles.subtitle}>
        Bienvenue au programme des activités du campus
      </Text>
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{nombreActivites}</Text>
          <Text style={styles.statLabel}>Activités</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{nombreCompletes}</Text>
          <Text style={styles.statLabel}>Complètes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{nombreDisponibles}</Text>
          <Text style={styles.statLabel}>Disponibles</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalPlaces}</Text>
          <Text style={styles.statLabel}>Places restantes</Text>
        </View>
      </View>
      <Text style={styles.sectionTitle}>
        Découvrir les activités
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          router.push('/(tabs)/activites')
        }
      >
        <Text style={styles.buttonText}>
          Toutes les activités
        </Text>
      </Pressable>

      <Pressable
        style={styles.buttonSecondary}
        onPress={() =>
          router.push({
            pathname: '/(tabs)/activites',
            params: { disponibles: '1' }
          })
        }
      >
        <Text style={styles.buttonSecondaryText}>
          Activités disponibles
        </Text>
      </Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FC',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#123568',
    marginTop: 25,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 25,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 14,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#123568',
  },
  statLabel: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#123568',
    marginTop: 20,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#123568',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  buttonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#123568',
    padding: 16,
    borderRadius: 10,
    marginBottom: 25,
    alignItems: 'center',
  },
  buttonSecondaryText: {
    color: '#123568',
    fontWeight: 'bold',
    fontSize: 15,
  },
});