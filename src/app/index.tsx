import { Redirect } from 'expo-router';

import { useAuthStore } from '@/presentation/store/auth-store';

export default function Index() {
  const isAuthenticated = useAuthStore((state) => state.status === 'authenticated');
  return <Redirect href={isAuthenticated ? '/home' : '/login'} />;
}
