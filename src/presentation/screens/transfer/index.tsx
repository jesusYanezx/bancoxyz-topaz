import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from './styles';

export default function TransferScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Nueva transferencia
        </Text>
        <Text style={styles.text}>Registra y programa tus transferencias</Text>
      </View>
    </SafeAreaView>
  );
}
