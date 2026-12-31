import { router } from 'expo-router';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';
import { GroupList } from '@/components/GroupList';
import { useAuth } from '@/features/auth/useAuth';

export default function GroupsScreen() {
  const { user, loading, configured, signOut } = useAuth();

  if (!configured) return <Text style={styles.container}>Firebase n&apos;est pas configuré : remplissez le fichier .env.</Text>;
  if (loading) return <ActivityIndicator style={styles.container} />;
  if (!user) {
    return (
      <View style={styles.container}>
        <Text>Connectez-vous pour réviser avec vos camarades et partager vos dates d&apos;examen.</Text>
        <Button title="Se connecter" onPress={() => router.push('/login')} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.account}>
        <Text style={styles.email}>{user.email}</Text>
        <Button title="Déconnexion" color="#6b7280" onPress={signOut} />
      </View>
      <GroupList
        key={user.uid}
        uid={user.uid}
        onOpen={(id) => router.push({ pathname: '/group/[id]', params: { id } })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  account: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  email: { flex: 1 },
});
