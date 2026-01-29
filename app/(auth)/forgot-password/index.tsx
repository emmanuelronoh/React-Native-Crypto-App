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
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react-native';

// Mock service
const mockAuthService = {
  initiatePasswordRecovery: async (email: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (email && email.includes('@')) {
          resolve({
            success: true,
            message: 'Password reset email sent successfully',
          });
        } else {
          resolve({
            success: false,
            message: 'Please enter a valid email address',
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

const ForgotPassword = () => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleForgotPassword = async () => {
    if (!email.trim() || !email.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address', 'error');
      return;
    }

    setIsLoading(true);

    try {
      const result: any = await mockAuthService.initiatePasswordRecovery(email);

      if (result.success) {
        setIsEmailSent(true);
        showToast(
          'Reset Email Sent',
          'Please check your email for password reset instructions'
        );
      } else {
        showToast(
          'Request Failed',
          result.message || 'Failed to send reset email',
          'error'
        );
      }
    } catch (error: any) {
      console.error('Forgot password error:', error);
      showToast(
        'Request Failed',
        error.message || 'An unexpected error occurred',
        'error'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Success Screen
  if (isEmailSent) {
    return (
      <KeyboardAvoidingView
        style={[styles.container, { paddingTop: insets.top }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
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

          <Text style={styles.subtitle}>Anonymous Trading, Maximum Security</Text>

          {/* Success Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <CheckCircle size={48} color="#10B981" />
              <Text style={styles.cardTitle}>Check Your Email</Text>
              <Text style={styles.cardDescription}>
                Password reset instructions have been sent
              </Text>
            </View>

            <View style={styles.successContent}>
              <View style={styles.successMessage}>
                <Text style={styles.successTitle}>📧 Email Sent Successfully</Text>
                <Text style={styles.successText}>
                  We've sent password reset instructions to{' '}
                  <Text style={styles.emailHighlight}>{email}</Text>. 
                  Please check your inbox and follow the link to reset your password.
                </Text>
              </View>

              <Text style={styles.checkSpamText}>
                Didn't receive the email? Check your spam folder or{' '}
                <Text
                  onPress={() => setIsEmailSent(false)}
                  style={styles.tryAgainLink}
                >
                  try again
                </Text>
              </Text>

              <TouchableOpacity
                style={styles.backToLoginButton}
                onPress={() => router.push('/(auth)/login')}
              >
                <Text style={styles.backToLoginButtonText}>Back to Login</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Back to Home Link */}
          <TouchableOpacity
            onPress={() => router.push('/')}
            style={styles.backToHome}
          >
            <Text style={styles.backToHomeText}>← Back to Home</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  // Forgot Password Form Screen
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

        <Text style={styles.subtitle}>Anonymous Trading, Maximum Security</Text>

        {/* Main Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Forgot Password</Text>
            <Text style={styles.cardDescription}>
              Enter your email to receive reset instructions
            </Text>
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputLabelRow}>
              <Mail size={16} color="#666" />
              <Text style={styles.inputLabel}>Email Address</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              editable={!isLoading}
            />
          </View>

          {/* Security Info Box */}
          <View style={styles.securityInfo}>
            <Text style={styles.securityTitle}>🔐 Secure Reset Process</Text>
            <View style={styles.securityList}>
              <Text style={styles.securityItem}>• We'll send a secure reset link to your email</Text>
              <Text style={styles.securityItem}>• The link will expire after 24 hours</Text>
              <Text style={styles.securityItem}>• Your account remains secure during the process</Text>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
            onPress={handleForgotPassword}
            disabled={isLoading}
          >
            <Text style={styles.submitButtonText}>
              {isLoading ? 'Sending Reset Email...' : 'Send Reset Email'}
            </Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          <View style={styles.signinContainer}>
            <Text style={styles.signinText}>Remember your password? </Text>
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
          <Text style={styles.backToHomeText}>← Back to Home</Text>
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
    marginTop: 12,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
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
  submitButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  submitButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  submitButtonText: {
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
  successContent: {
    alignItems: 'center',
  },
  successMessage: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    width: '100%',
  },
  successTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 8,
  },
  successText: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
  },
  emailHighlight: {
    fontWeight: 'bold',
    color: '#111827',
  },
  checkSpamText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 18,
  },
  tryAgainLink: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  backToLoginButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 12,
    width: '100%',
    alignItems: 'center',
  },
  backToLoginButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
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

export default ForgotPassword;