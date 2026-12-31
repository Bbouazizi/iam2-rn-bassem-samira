import { Redirect } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '@/features/auth/useAuth';

export default function LoginScreen() {
  const { user, error, signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isNew, setIsNew] = useState(false);
  const [busy, setBusy] = useState(false);
  const canSubmit = email.trim().length > 0 && password.length > 0 && !busy;

  async function onSubmit() {
    setBusy(true);
    await (isNew ? signUp : signIn)(email.trim(), password);
    setBusy(false);
  }

  if (user) return <Redirect href="/groups" />;

  return (
    <View style={styles.container}>
      <Text>Un compte est nécessaire pour créer ou rejoindre un groupe de révision.</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#666"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        placeholderTextColor="#666"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <Button title={isNew ? 'Créer le compte' : 'Se connecter'} onPress={onSubmit} disabled={!canSubmit} />
      <Button
        title={isNew ? "J'ai déjà un compte" : 'Créer un compte'}
        color="#6b7280"
        onPress={() => setIsNew(!isNew)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  error: { color: '#b42318' },
});
