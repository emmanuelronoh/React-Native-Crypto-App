import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { router, Link } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { User, Mail, Phone, Lock, ArrowLeft, CheckCircle } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock service
const mockAuthService = {
  register: async (userData: any) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (userData.email && userData.password) {
          resolve({
            success: true,
            data: {
              user: {
                email: userData.email,
                firstName: userData.first_name,
                lastName: userData.last_name,
                username: userData.username,
              },
            },
          });
        } else {
          resolve({
            success: false,
            message: 'Registration failed',
          });
        }
      }, 1500);
    });
  },
};

// Mock toast function
const showToast = (title: string, description: string, type: 'success' | 'error' = 'success') => {
  Alert.alert(title, description, [{ text: 'OK' }]);
};

const Register = () => {
  const insets = useSafeAreaInsets();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!username.trim()) newErrors.username = 'Username is required';
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    
    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      console.log('Signup: Attempting registration for email:', email);
      const result: any = await mockAuthService.register({ 
        first_name: firstName,
        last_name: lastName,
        username, 
        email,
        phone_number: phoneNumber,
        password,
        confirm_password: confirmPassword,
      });

      if (result.success && result.data) {
        showToast(
          'Account Created',
          'Please check your email for verification'
        );
        
        // Store credentials for auto-fill in login
        await AsyncStorage.setItem('autofill_email', email);
        await AsyncStorage.setItem('autofill_password', password);
        
        // Navigate to email verification
        router.push('/(auth)/verify-email');
      } else {
        showToast(
          'Registration Failed',
          result.message || 'Please try again',
          'error'
        );
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      showToast(
        'Registration Failed',
        error.message || 'An unexpected error occurred',
        'error'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ArrowLeft size={24} color="#3B82F6" />
          </TouchableOpacity>
          <Text style={styles.appName}>CheetahX</Text>
          <View style={styles.backButtonPlaceholder} />
        </View>

        <Text style={styles.subtitle}>Peer-to-Peer Marketplace for Modern Traders</Text>

        {/* Main Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Create Account</Text>
            <Text style={styles.cardDescription}>
              Join our secure trading community
            </Text>
          </View>

          {/* Registration Form */}
          <View style={styles.form}>
            {/* Name Row */}
            <View style={styles.row}>
              <View style={styles.column}>
                <View style={styles.inputContainer}>
                  <View style={styles.inputLabelRow}>
                    <User size={16} color="#666" />
                    <Text style={styles.inputLabel}>First Name</Text>
                  </View>
                  <TextInput
                    style={[
                      styles.input,
                      errors.firstName && styles.inputError,
                    ]}
                    placeholder="Enter first name"
                    value={firstName}
                    onChangeText={setFirstName}
                    editable={!isLoading}
                  />
                  {errors.firstName && (
                    <Text style={styles.errorText}>{errors.firstName}</Text>
                  )}
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.inputContainer}>
                  <View style={styles.inputLabelRow}>
                    <User size={16} color="#666" />
                    <Text style={styles.inputLabel}>Last Name</Text>
                  </View>
                  <TextInput
                    style={[
                      styles.input,
                      errors.lastName && styles.inputError,
                    ]}
                    placeholder="Enter last name"
                    value={lastName}
                    onChangeText={setLastName}
                    editable={!isLoading}
                  />
                  {errors.lastName && (
                    <Text style={styles.errorText}>{errors.lastName}</Text>
                  )}
                </View>
              </View>
            </View>

            {/* Username */}
            <View style={styles.inputContainer}>
              <View style={styles.inputLabelRow}>
                <User size={16} color="#666" />
                <Text style={styles.inputLabel}>Username</Text>
              </View>
              <TextInput
                style={[
                  styles.input,
                  errors.username && styles.inputError,
                ]}
                placeholder="Choose a username"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                editable={!isLoading}
              />
              {errors.username && (
                <Text style={styles.errorText}>{errors.username}</Text>
              )}
            </View>

            {/* Email */}
            <View style={styles.inputContainer}>
              <View style={styles.inputLabelRow}>
                <Mail size={16} color="#666" />
                <Text style={styles.inputLabel}>Email Address</Text>
              </View>
              <TextInput
                style={[
                  styles.input,
                  errors.email && styles.inputError,
                ]}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                editable={!isLoading}
              />
              {errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            {/* Phone Number */}
            <View style={styles.inputContainer}>
              <View style={styles.inputLabelRow}>
                <Phone size={16} color="#666" />
                <Text style={styles.inputLabel}>Phone Number</Text>
              </View>
              <TextInput
                style={[
                  styles.input,
                  errors.phoneNumber && styles.inputError,
                ]}
                placeholder="Enter phone number"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                editable={!isLoading}
              />
              {errors.phoneNumber && (
                <Text style={styles.errorText}>{errors.phoneNumber}</Text>
              )}
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <View style={styles.inputLabelRow}>
                <Lock size={16} color="#666" />
                <Text style={styles.inputLabel}>Password</Text>
              </View>
              <TextInput
                style={[
                  styles.input,
                  errors.password && styles.inputError,
                ]}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!isLoading}
              />
              {errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
            </View>

            {/* Confirm Password */}
            <View style={styles.inputContainer}>
              <View style={styles.inputLabelRow}>
                <Lock size={16} color="#666" />
                <Text style={styles.inputLabel}>Confirm Password</Text>
              </View>
              <TextInput
                style={[
                  styles.input,
                  errors.confirmPassword && styles.inputError,
                ]}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                editable={!isLoading}
              />
              {errors.confirmPassword && (
                <Text style={styles.errorText}>{errors.confirmPassword}</Text>
              )}
            </View>

            {/* Security Info Box */}
            <View style={styles.securityInfo}>
              <Text style={styles.securityTitle}>🔒 Secure Registration</Text>
              <View style={styles.securityList}>
                <Text style={styles.securityItem}>• Email verification required</Text>
                <Text style={styles.securityItem}>• Your data is end-to-end encrypted</Text>
                <Text style={styles.securityItem}>• Receive unique anonymous account ID</Text>
                <Text style={styles.securityItem}>• All trades are escrow-protected</Text>
              </View>
            </View>

            {/* Create Account Button */}
            <TouchableOpacity
              style={[styles.createButton, isLoading && styles.createButtonDisabled]}
              onPress={handleSignup}
              disabled={isLoading}
            >
              <Text style={styles.createButtonText}>
                {isLoading ? 'Creating Account...' : 'Create Anonymous Account'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Link */}
          <View style={styles.signinContainer}>
            <Text style={styles.signinText}>Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text style={styles.signinLink}>Sign in here</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* Back to Home Link */}
        <TouchableOpacity
          onPress={() => router.push('/')}
          style={styles.backToHome}
        >
          <Text style={styles.backToHomeText}>← Back to home</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonPlaceholder: {
    width: 40,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  form: {
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  column: {
    flex: 1,
    marginRight: 8,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 8,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 4,
  },
  securityInfo: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  securityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
    marginBottom: 8,
  },
  securityList: {
    marginLeft: 8,
  },
  securityItem: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 4,
  },
  createButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  signinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signinText: {
    fontSize: 14,
    color: '#6B7280',
  },
  signinLink: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },
  backToHome: {
    marginTop: 32,
    alignItems: 'center',
  },
  backToHomeText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
});

export default Register;