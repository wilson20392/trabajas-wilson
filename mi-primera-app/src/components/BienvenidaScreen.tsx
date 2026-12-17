import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface BienvenidaScreenProps {
  nombre: string;
  correo: string;
  onVolver: () => void;
}

export default function BienvenidaScreen({
  nombre,
  correo,
  onVolver,
}: BienvenidaScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>¡Bienvenido/a, {nombre}!</Text>
        <Text style={styles.subtitle}>Datos recibidos correctamente.</Text>

        <Text style={styles.label}>Correo electrónico</Text>
        <Text style={styles.value}>{correo}</Text>

        <TouchableOpacity style={styles.button} onPress={onVolver}>
          <Text style={styles.buttonText}>Volver al formulario</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F8F7FC',
  },
  card: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  title: {
    color: '#27232D',
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 8,
    color: '#77727F',
  },
  label: {
    marginTop: 24,
    color: '#3F3A46',
    fontWeight: '600',
  },
  value: {
    marginTop: 6,
    color: '#27232D',
  },
  button: {
    marginTop: 28,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#ff4400',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
