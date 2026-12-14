import { activites } from '@/data/activites';
import { router, useLocalSearchParams } from 'expo-router';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const activite = activites.find(
    (item) => item.id === id
  );
  const handleRetour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/activites');
    }
  };
  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>
          Activité introuvable
        </Text>
        <Pressable style={styles.button} onPress={handleRetour}>
          <Text style={styles.buttonText}>Retour</Text>
        </Pressable>
      </View>
    );
  }
  const estComplete = activite.placesRestantes === 0;
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Catégorie</Text>
        <Text style={styles.value}>{activite.categorie}</Text>
        <Text style={styles.label}>Lieu</Text>
        <Text style={styles.value}>{activite.lieu}</Text>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{activite.description}</Text>
        <Text style={styles.label}>Capacité</Text>
        <Text style={styles.value}>{activite.capacite}</Text>
        <Text style={styles.label}>Inscrits</Text>
        <Text style={styles.value}>{activite.inscrits}</Text>
        <Text style={styles.label}>Places restantes</Text>
        <Text style={styles.value}>
          {activite.placesRestantes}
        </Text>
        <View style={[
          styles.status,
          estComplete ? styles.statusComplete : styles.statusDisponible
        ]}>
          <Text style={styles.statusText}>
            {estComplete ? 'Complet' : 'Disponible'}
          </Text>
        </View>
      </View>
      <Pressable style={styles.button} onPress={handleRetour}>
        <Text style={styles.buttonText}>Retour</Text>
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
    fontSize: 27,
    fontWeight: 'bold',
    color: '#123568',
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 15,
  },
  value: {
    fontSize: 17,
    color: '#123568',
    fontWeight: '600',
    marginTop: 5,
  },
  status: {
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  statusComplete: {
    backgroundColor: '#FCE4E4',
  },
  statusDisponible: {
    backgroundColor: '#E0F2E9',
  },
  statusText: {
    fontWeight: 'bold',
    color: '#123568',
  },
  button: {
    backgroundColor: '#123568',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  error: {
    fontSize: 22,
    color: '#C62828',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 100,
  },
});
