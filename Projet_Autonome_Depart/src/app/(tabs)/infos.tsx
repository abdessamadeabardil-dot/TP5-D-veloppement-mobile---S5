import { StyleSheet, Text, View } from 'react-native';
export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Informations</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Établissement</Text>
        <Text style={styles.value}>
          Faculté des Sciences Appliquées
        </Text>
        <Text style={styles.label}>Module</Text>
        <Text style={styles.value}>IAIL S5</Text>
        <Text style={styles.label}>Application</Text>
        <Text style={styles.value}>CampusActivités</Text>
        <Text style={styles.label}>Stockage des données</Text>
        <Text style={styles.value}>Données locales uniquement</Text>
      </View>
      <Text style={styles.footer}>
        FSA Ouarzazate - Année universitaire 2026-2027
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FC',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#123568',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 14,
    elevation: 3,
  },
  label: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 15,
  },
  value: {
    color: '#123568',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5,
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
    fontSize: 12,
  },
});