import { StyleSheet, Text, View } from 'react-native';
export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>À propos</Text>

      <Text style={styles.texte}>CampusServices - FSA Ouarzazate</Text>
      <Text style={styles.texte}>Projet pédagogique IAIL S5</Text>
      <Text style={styles.texte}>Toutes les données sont locales.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  texte: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
});
