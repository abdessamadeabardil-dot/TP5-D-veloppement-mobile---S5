import CarteActivite from '@/components/CarteActivite';
import { activites } from '@/data/activites';
import { router, useLocalSearchParams } from 'expo-router';
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
export default function Activites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();
  const activitesFiltrees = activites.filter((activite) => {
    const correspondCategorie = categorie
      ? activite.categorie.toLowerCase() === categorie.toLowerCase()
      : true;
    const correspondDisponibilite = disponibles === '1'
      ? activite.placesRestantes > 0
      : true;
    return correspondCategorie && correspondDisponibilite;
  });
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nos activités</Text>
      <Text style={styles.subtitle}>
        {activitesFiltrees.length} activité(s) trouvée(s)
      </Text>
      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite
            activite={item}
            onPress={() => router.push(`/activites/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité trouvée.
          </Text>
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FC',
    paddingTop: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#123568',
    marginHorizontal: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 15,
  },
  list: {
    paddingBottom: 20,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#64748B',
  },
});