
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Service } from '../data/services';

type Props = {
  service: Service;
};

export default function CarteService({ service }: Props) {
  return (
    <Link
      href={{
        pathname: '/services/[id]',
        params: { id: service.id },
      }}
      asChild
    >
      <Pressable style={styles.carte}>
        <Text style={styles.nom}>{service.nom}</Text>
        <Text>{service.lieu}</Text>
        <Text style={styles.detail}>Consulter le détail →</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: 'white',
    padding: 18,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  nom: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  detail: {
    color: '#007AFF',
    marginTop: 10,
  },
});
