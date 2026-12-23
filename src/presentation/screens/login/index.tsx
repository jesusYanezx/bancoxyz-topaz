import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  type TextInputInstance,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/core/constants/theme';
import {
  type CredentialsErrors,
  hasCredentialsErrors,
  validateCredentials,
  validateEmail,
} from '@/domain/validators/credentialsValidator';
import { Banner } from '@/presentation/components/ui/Banner';
import { Button } from '@/presentation/components/ui/Button';
import { Input } from '@/presentation/components/ui/Input';
import { Logo } from '@/presentation/components/ui/Logo';
import { useLogin } from '@/presentation/hooks/useLogin';
import { useAuthStore } from '@/presentation/store/auth-store';

import { getLoginFeedback } from './feedback';
import { styles } from './styles';
import { t } from '@/core/i18n';
import { getCredentialsErrorMessage } from '@/presentation/formatters/validation';

export default function LoginScreen() {
  const sessionExpired = useAuthStore((state) => state.sessionExpired);
  const { login, isPending, error, reset } = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<CredentialsErrors>({});
  const passwordRef = useRef<TextInputInstance>(null);

  const feedback = getLoginFeedback(error, sessionExpired);
  const invalidCredentials = error?.code === 'INVALID_CREDENTIALS';

  const clearFeedback = () => {
    if (error) reset();
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setErrors((current) => ({ ...current, email: undefined }));
    clearFeedback();
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setErrors((current) => ({ ...current, password: undefined }));
    clearFeedback();
  };

  const handleEmailBlur = () => {
    if (email.length > 0) {
      setErrors((current) => ({ ...current, email: validateEmail(email) }));
    }
  };

  const handleSubmit = () => {
    const credentials = { email, password };
    const nextErrors = validateCredentials(credentials);
    setErrors(nextErrors);
    if (hasCredentialsErrors(nextErrors) || isPending) return;
    Keyboard.dismiss();
    login(credentials);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <Logo />

          <View style={styles.intro}>
            <Text accessibilityRole="header" style={styles.title}>
              {t('login.title')}
            </Text>
            <Text style={styles.subtitle}>{t('login.subtitle')}</Text>
          </View>

          {feedback ? (
            <View style={styles.banner}>
              <Banner {...feedback} />
            </View>
          ) : null}

          <View style={styles.form}>
            <Input
              label={t('login.emailLabel')}
              placeholder={t('login.emailPlaceholder')}
              value={email}
              onChangeText={handleEmailChange}
              onBlur={handleEmailBlur}
              error={getCredentialsErrorMessage(errors.email)}
              invalid={invalidCredentials}
              editable={!isPending}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="username"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <Input
              ref={passwordRef}
              label={t('login.passwordLabel')}
              placeholder={t('login.passwordPlaceholder')}
              value={password}
              onChangeText={handlePasswordChange}
              error={getCredentialsErrorMessage(errors.password)}
              invalid={invalidCredentials}
              editable={!isPending}
              secureToggle
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={handleSubmit}
            />
          </View>

          <View style={styles.spacer} />

          <View style={styles.footer}>
            <Button
              title={t(isPending ? 'login.submitting' : 'login.submit')}
              loading={isPending}
              onPress={handleSubmit}
            />
            <View style={styles.security}>
              <Ionicons name="shield-checkmark-outline" size={14} color={colors.textSecondary} />
              <Text style={styles.securityText}>{t('login.security')}</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
