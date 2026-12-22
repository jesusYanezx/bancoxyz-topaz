import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from './styles';

export default function TransferHistoryScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Historial de transferencias
        </Text>
        <Text style={styles.text}>Consulta y filtra tus transferencias</Text>
      </View>
    </SafeAreaView>
  );
}
