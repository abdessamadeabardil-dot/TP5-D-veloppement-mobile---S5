import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { services } from '../../data/services';
export default function DetailService() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const service = services.find((item) => item.id === id);
  const revenir = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/services');
    }
  };
  if (!service) {
    return (
      <View style={styles.container}>
        <Text style={styles.titre}>Service introuvable</Text>
        <Text>Identifiant non reconnu.</Text>

        <Pressable style={styles.bouton} onPress={revenir}>
          <Text style={styles.texteBouton}>Retour aux services</Text>
        </Pressable>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{service.nom}</Text>
      <Text style={styles.texte}>Lieu : {service.lieu}</Text>
      <Text style={styles.texte}>Horaires : {service.horaires}</Text>
      <Text style={styles.texte}>{service.description}</Text>

      <Pressable style={styles.bouton} onPress={revenir}>
        <Text style={styles.texteBouton}>Retour</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  texte: {
    fontSize: 17,
    marginBottom: 12,
  },
  bouton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  texteBouton: {
    color: 'white',
    fontWeight: 'bold',
  },
});
