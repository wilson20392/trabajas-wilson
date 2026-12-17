import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface DatosRegistro {
  nombre: string;
  correo: string;
  password: string;
}

interface FormularioRegistroProps {
  onRegistrar: (datos: DatosRegistro) => void;
}

export default function FormularioRegistro({ onRegistrar }: FormularioRegistroProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  function handleSubmit() {
    if (!name.trim() || !email.trim() || password.length < 8) {
      setMessage('Completa todos los datos. La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (!email.includes('@')) {
      setMessage('Ingresa un correo electrónico válido.');
      return;
    }

    setMessage('');
    onRegistrar({
      nombre: name.trim(),
      correo: email.trim(),
      password,
    });
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.app}
    >
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Image
            source={require('@/assets/images/logo-cft.png')}
            style={styles.logo}
            contentFit="contain"
            accessibilityLabel="CFT Estatal Arica y Parinacota"
          />
          <TouchableOpacity style={styles.settings} accessibilityLabel="Abrir configuración">
            <Text>⚙️</Text>
          </TouchableOpacity>
        </View>
        <View>
          <Text style={styles.welcomeTitle}>¡Bienvenido! 👋</Text>
          <Text style={styles.welcomeSubtitle}>Tu nueva experiencia comienza aquí.</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Crear cuenta</Text>
        <Text style={styles.subtitle}>Completa tus datos para continuar.</Text>

        <Text style={styles.label}>Nombre completo</Text>
        <View style={styles.field}>
          <Text style={styles.fieldIcon}>👤</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Tu nombre completo"
            autoComplete="name"
          />
        </View>

        <Text style={styles.label}>Correo electrónico</Text>
        <View style={styles.field}>
          <Text style={styles.fieldIcon}>✉️</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="correo@ejemplo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
        </View>

        <Text style={styles.label}>Contraseña</Text>
        <View style={styles.field}>
          <Text style={styles.fieldIcon}>🔒</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Mínimo 8 caracteres"
            secureTextEntry={!showPassword}
            autoComplete="new-password"
          />
          <TouchableOpacity
            style={styles.toggle}
            onPress={() => setShowPassword((visible) => !visible)}
          >
            <Text>{showPassword ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submit} onPress={handleSubmit}>
          <Text style={styles.submitText}>Crear mi cuenta  →</Text>
        </TouchableOpacity>

        {message ? <Text style={styles.message}>{message}</Text> : null}
        <Text style={styles.footer}>MI APP • REGISTRO DE USUARIO</Text>
      </ScrollView>

      <View style={styles.nav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}>⌂  Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/explore')}>
          <Text style={styles.navText}>▣  Explore</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#F8F7FC' },
  header: { backgroundColor: '#ff4400', paddingHorizontal: 24, paddingTop: 50, paddingBottom: 24 },
  brandRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logo: { width: 210, height: 70 },
  settings: { padding: 8 },
  welcomeTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700', marginTop: 20 },
  welcomeSubtitle: { color: '#E8E0F5', marginTop: 4 },
  content: { padding: 24, paddingBottom: 100 },
  title: { fontSize: 28, fontWeight: '700', color: '#27232D' },
  subtitle: { color: '#77727F', marginTop: 6, marginBottom: 24 },
  label: { color: '#3F3A46', fontWeight: '600', marginTop: 12, marginBottom: 8 },
  field: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DED9E5', borderRadius: 10, minHeight: 50 },
  fieldIcon: { marginLeft: 14 },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: '#27232D',
  },
  toggle: { paddingHorizontal: 12, paddingVertical: 10 },
  submit: {
    marginTop: 24,
    minHeight: 52,
    borderRadius: 10,
    backgroundColor: '#ff4400',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  message: { color: '#B42318', textAlign: 'center', marginTop: 16 },
  footer: { color: '#9A94A3', textAlign: 'center', marginTop: 24, fontSize: 12 },
  nav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 64,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DED9E5',
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navText: { color: '#3F3A46', fontWeight: '600' },
}); 
