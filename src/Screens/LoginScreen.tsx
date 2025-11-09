import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback
} from 'react-native';
import { useDispatch } from 'react-redux';
import Loading from '../components/loading';
import { validateEmail, validatePassword } from '../utils/validation';
import theme from '../utils/theme';
import { useResponsive } from '../utils/responsive';
import { login } from '../store/userSlice';
import { API_URL, checkServerConnection, loginUser } from '../utils/api';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const dispatch = useDispatch();

  const [apiError, setApiError] = useState('');

const handleLogin = async () => {
  try {
    // Clear previous error state
    setApiError('');
    setErrors({});

    // Validate local fields
    const errEmail = validateEmail(email);
    const errPassword = validatePassword(password);
    setErrors({ email: errEmail || '', password: errPassword || '' });
    if (errEmail || errPassword) return;

    setLoading(true);

    // Check if backend is reachable
    const reachable = await checkServerConnection();
    if (!reachable) {
      throw new Error(
        'Cannot reach the server. Please check your backend connection.'
      );
    }

    // Call login API
    const data = await loginUser(email, password);

    // Dispatch login with token and user data
    dispatch(login({
      token: data.token,
      userData: data.userData,
    }));

    // Optional: navigate after successful login
    // navigation.replace('Home');

  } catch (error: any) {
    console.log(error);
    
    setApiError(error.message || 'Login failed due to unknown error.');
    setErrors({});
  } finally {
    setLoading(false);
  }
};

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.innerContainer}>
            <Loading visible={loading} />
            <Text style={styles.title}>Login</Text>
            
            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={styles.inputContainer}>
                <Image
                  source={require('../assets/sms.png')}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    !!errors.email && styles.inputError,
                  ]}
                  placeholder="Enter your email"
                  placeholderTextColor="#999"
                  value={email}
                  autoCapitalize="none"
                  autoCorrect={false}
                  onChangeText={setEmail}
                />
              </View>
              {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.inputContainer}>
                <Image
                  source={require('../assets/Password.png')}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    !!errors.password && styles.inputError,
                  ]}
                  placeholder="Enter your password"
                  placeholderTextColor="#999"
                  value={password}
                  secureTextEntry
                  onChangeText={setPassword}
                />
              </View>
              {!!errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            </View>

            {apiError ? (
              <Text style={styles.apiErrorText}>{apiError}</Text>
            ) : null}

            <TouchableOpacity 
              style={[styles.loginBtn, loading && styles.loginBtnDisabled]} 
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={styles.signupLink}>
              <Text style={styles.signupText}>Don't have an account?{' '}
                <Text style={{ color: theme.colors.primary }}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  innerContainer: {
    flex: 1,
    padding: useResponsive.width(28),
    justifyContent: 'center',
  },
  title: {
    fontSize: useResponsive.fontSize(theme.fontSizes.title),
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: useResponsive.height(theme.spacing.large),
  },
  inputBox: { 
    marginBottom: useResponsive.height(theme.spacing.medium) 
  },
  inputLabel: {
    fontSize: useResponsive.fontSize(14),
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: useResponsive.height(8),
    marginLeft: useResponsive.width(4),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.secondary,
    borderRadius: useResponsive.borderRadius(18),
    paddingHorizontal: useResponsive.width(16),
    height: useResponsive.height(56),
  },
  inputIcon: {
    width: useResponsive.width(20),
    height: useResponsive.width(20),
    marginRight: useResponsive.width(12),
    tintColor: theme.colors.primary,
  },
  input: {
    flex: 1,
    fontSize: useResponsive.fontSize(14),
    color: theme.colors.textPrimary,
    paddingVertical: useResponsive.height(8),
  },
  inputError: { borderColor: '#d32f2f' },
  errorText: {
    color: '#d32f2f',
    fontSize: useResponsive.fontSize(theme.fontSizes.small),
    marginTop: useResponsive.height(theme.spacing.tiny),
  },
  apiErrorText: {
    color: '#d32f2f',
    fontSize: useResponsive.fontSize(theme.fontSizes.medium),
    textAlign: 'center',
    marginBottom: useResponsive.height(theme.spacing.medium),
    paddingHorizontal: useResponsive.width(20),
  },
  loginBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: useResponsive.borderRadius(24),
    paddingVertical: useResponsive.height(13),
    marginTop: useResponsive.height(theme.spacing.medium),
  },
  loginBtnDisabled: {
    opacity: 0.7,
  },
  loginText: {
    color: '#fff',
    fontSize: useResponsive.fontSize(theme.fontSizes.large),
    textAlign: 'center',
    fontWeight: 'bold',
  },
  signupLink: { marginTop: useResponsive.height(theme.spacing.large) },
  signupText: {
    color: theme.colors.textPrimary,
    fontSize: useResponsive.fontSize(theme.fontSizes.medium),
    textAlign: 'center',
  },
});