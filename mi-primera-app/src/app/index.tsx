import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BienvenidaScreen from '@/components/BienvenidaScreen';
import FormularioRegistro from '@/components/FormularioRegistro';

interface DatosEstudiante {
  nombre: string;
  correo: string;
}

interface DatosRegistro extends DatosEstudiante {
  password: string;
}

export default function IndexScreen() {
  const [mostrarBienvenida, setMostrarBienvenida] = useState(false);
  const [datosEstudiante, setDatosEstudiante] = useState<DatosEstudiante>({
    nombre: '',
    correo: '',
  });

  const manejarRegistro = ({ nombre, correo }: DatosRegistro) => {
    setDatosEstudiante({ nombre, correo });
    setMostrarBienvenida(true);
  };

  const manejarVolver = () => {
    setMostrarBienvenida(false);
    setDatosEstudiante({ nombre: '', correo: '' });
  };

  return (
    <SafeAreaView style={styles.container}>
      {mostrarBienvenida ? (
        <BienvenidaScreen
          nombre={datosEstudiante.nombre}
          correo={datosEstudiante.correo}
          onVolver={manejarVolver}
        />
      ) : (
        <FormularioRegistro onRegistrar={manejarRegistro} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FC',
  },
});
