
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
import Loading from '../components/loading';
import theme from '../utils/theme';
import { useResponsive } from '../utils/responsive';
import { registerUser } from '../utils/api';
import { validateEmail, validatePassword } from '../utils/validation';

export default function SignupScreen({ navigation }: any) {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ firstname?: string; lastname?: string; email?: string; password?: string }>({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async () => {
    setApiError('');
    setSuccess('');
    setErrors({});

    // Validate fields
    let err: typeof errors = {};
    if (!firstname.trim()) err.firstname = 'First name is required.';
    if (!lastname.trim()) err.lastname = 'Last name is required.';
    const errEmail = validateEmail(email);
    if (errEmail) err.email = errEmail;
    const errPassword = validatePassword(password);
    if (errPassword) err.password = errPassword;
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    setLoading(true);
    try {
      const data = await registerUser(firstname, lastname, email, password);
      setSuccess(data.message || 'Registration successful!');
      setFirstname('');
      setLastname('');
      setEmail('');
      setPassword('');
    } catch (error: any) {
      console.log(error);
      
      setApiError(error.message || 'Registration failed.');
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
            <Text style={styles.title}>Register</Text>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>First Name</Text>
              <View style={styles.inputContainer}>
                <Image source={require('../assets/Profile.png')} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, !!errors.firstname && styles.inputError]}
                  placeholder="Enter your first name"
                  placeholderTextColor="#999"
                  value={firstname}
                  autoCapitalize="words"
                  autoCorrect={false}
                  onChangeText={setFirstname}
                />
              </View>
              {!!errors.firstname && <Text style={styles.errorText}>{errors.firstname}</Text>}
            </View>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>Last Name</Text>
              <View style={styles.inputContainer}>
                <Image source={require('../assets/Profile.png')} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, !!errors.lastname && styles.inputError]}
                  placeholder="Enter your last name"
                  placeholderTextColor="#999"
                  value={lastname}
                  autoCapitalize="words"
                  autoCorrect={false}
                  onChangeText={setLastname}
                />
              </View>
              {!!errors.lastname && <Text style={styles.errorText}>{errors.lastname}</Text>}
            </View>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={styles.inputContainer}>
                <Image source={require('../assets/sms.png')} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, !!errors.email && styles.inputError]}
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
                <Image source={require('../assets/Password.png')} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, !!errors.password && styles.inputError]}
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
            {success ? (
              <Text style={styles.successText}>{success}</Text>
            ) : null}

            <TouchableOpacity
              style={[styles.registerBtn, loading && styles.registerBtnDisabled]}
              onPress={handleRegister}
              disabled={loading}
            >
              <Text style={styles.registerText}>Register</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLink}>
              <Text style={styles.loginTextLink}>Already have an account?{' '}
                <Text style={{ color: theme.colors.primary }}>Login</Text>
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
  successText: {
    color: theme.colors.primary,
    fontSize: useResponsive.fontSize(theme.fontSizes.medium),
    textAlign: 'center',
    marginBottom: useResponsive.height(theme.spacing.medium),
    paddingHorizontal: useResponsive.width(20),
  },
  registerBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: useResponsive.borderRadius(24),
    paddingVertical: useResponsive.height(13),
    marginTop: useResponsive.height(theme.spacing.medium),
  },
  registerBtnDisabled: {
    opacity: 0.7,
  },
  registerText: {
    color: '#fff',
    fontSize: useResponsive.fontSize(theme.fontSizes.large),
    textAlign: 'center',
    fontWeight: 'bold',
  },
  loginLink: { marginTop: useResponsive.height(theme.spacing.large) },
  loginTextLink: {
    color: theme.colors.textPrimary,
    fontSize: useResponsive.fontSize(theme.fontSizes.medium),
    textAlign: 'center',
  },
});
