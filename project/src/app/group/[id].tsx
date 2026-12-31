import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { GroupDetail } from '@/components/GroupDetail';
import { useAuth } from '@/features/auth/useAuth';

export default function GroupScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user, loading } = useAuth();

  if (loading) return <ActivityIndicator />;
  if (!user) return <Redirect href="/login" />;
  return <GroupDetail uid={user.uid} groupId={id} onQuit={() => router.dismissTo('/groups')} />;
}
