npx expo start -c
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    // View ocupa toda la pantalla y centra los elementos.
    <View style={styles.container}>

      {/* Título principal */}
      <Text style={styles.title}>
        ¡Hola, Mundo Móvil!
      </Text>

      {/* Descripción de la aplicación */}
      <Text style={styles.description}>
        Mi primera aplicación construida con React Native y Tailwind CSS.
      </Text>

      {/* Botón interactivo */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert('¡Éxito!', 'Tu app móvil está funcionando.')
        }
      >
        <Text style={styles.buttonText}>
          Comenzar
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    color: '#94a3b8',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 999,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 18,
  },
});
