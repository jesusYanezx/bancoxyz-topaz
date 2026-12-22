import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/presentation/components/ui/Button';
import { Card } from '@/presentation/components/ui/Card';
import { useLogout } from '@/presentation/hooks/useSession';

import { styles } from './styles';

export default function HomeScreen() {
  const router = useRouter();
  const logout = useLogout();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <Card>
          <Text style={styles.cardTitle}>Saldo disponible</Text>
          <Text style={styles.cardText}>Próximamente</Text>
        </Card>
        <View style={styles.actions}>
          <Button title="Nueva transferencia" onPress={() => router.push('/transfer')} />
          <Button
            title="Historial de transferencias"
            variant="secondary"
            onPress={() => router.push('/transfer-history')}
          />
          <Button title="Cerrar sesión" variant="secondary" onPress={logout} />
        </View>
      </View>
    </SafeAreaView>
  );
}
