import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
export default function Accueil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Bienvenue à CampusServices</Text>

      <Text style={styles.description}>
        Découvrez les services disponibles à la FSA.
      </Text>

      <Link href="/services" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.texteBouton}>Voir les services</Text>
        </Pressable>
      </Link>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titre: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
  },
  bouton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
  },
  texteBouton: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
