import { Activite } from '@/data/activites';
import { Pressable, StyleSheet, Text, View } from 'react-native';
type Props = {
  activite: Activite;
  onPress?: () => void;
};
export default function CarteActivite({
  activite,
  onPress,
}: Props) {
  const estComplete = activite.placesRestantes === 0;
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.titre}>
          {activite.titre}
        </Text>
        <Text
          style={[
            styles.statut,
            estComplete ? styles.complet : styles.disponible,
          ]}
        >
          {estComplete ? 'Complet' : 'Disponible'}
        </Text>
      </View>
      <Text style={styles.categorie}>
        {activite.categorie}
      </Text>
      <Text style={styles.places}>
        {estComplete
          ? 'Aucune place restante'
          : `${activite.placesRestantes} places restantes`}
      </Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 7,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE3ED',
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titre: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#123568',
    flex: 1,
    marginRight: 8,
  },
  statut: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },
  complet: {
    backgroundColor: '#FCE4E4',
    color: '#C62828',
  },
  disponible: {
    backgroundColor: '#E0F2E9',
    color: '#21804A',
  },
  categorie: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },
  places: {
    fontSize: 14,
    fontWeight: '600',
    color: '#123568',
    marginTop: 8,
  },
});
