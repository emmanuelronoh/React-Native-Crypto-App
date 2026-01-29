import React, { useState, useEffect } from 'react';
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
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Mail, CheckCircle, ArrowLeft, RefreshCw, Shield } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock service
const mockAuthService = {
  verifyEmail: async ({ email, otp_code }: { email: string; otp_code: string }) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (email && otp_code === '123456') {
          resolve({
            success: true,
            message: 'Email verified successfully',
          });
        } else {
          resolve({
            success: false,
            message: 'Invalid verification code',
          });
        }
      }, 1500);
    });
  },
  
  resendOTP: async ({ email }: { email: string }) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (email) {
          resolve({
            success: true,
            message: 'New verification code sent',
          });
        } else {
          resolve({
            success: false,
            message: 'Email is required',
          });
        }
      }, 1000);
    });
  },
};

// Mock toast function
const showToast = (title: string, description: string, type: 'success' | 'error' = 'success') => {
  Alert.alert(title, description, [{ text: 'OK' }]);
};

const VerifyEmail = () => {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    // Get email from params
    if (params.email) {
      setEmail(params.email as string);
    }
    
    // Try to get from AsyncStorage
    const getEmailFromStorage = async () => {
      const storedEmail = await AsyncStorage.getItem('autofill_email');
      if (storedEmail && !email) {
        setEmail(storedEmail);
      }
    };
    
    getEmailFromStorage();
  }, [params.email]);

  const handleVerifyEmail = async () => {
    if (!email || !otpCode) {
      showToast(
        'Missing Information',
        'Please enter both email and verification code',
        'error'
      );
      return;
    }

    setIsLoading(true);

    try {
      const result: any = await mockAuthService.verifyEmail({
        email: email,
        otp_code: otpCode,
      });

      if (result.success) {
        showToast(
          'Email Verified Successfully!',
          'Your account has been verified. You can now log in.'
        );
        
        // Store email for auto-fill in login
        await AsyncStorage.setItem('autofill_email', email);
        
        // Set verified state to show success screen
        setIsVerified(true);
      } else {
        showToast(
          'Verification Failed',
          result.message || 'Invalid verification code',
          'error'
        );
      }
    } catch (error: any) {
      console.error('Email verification error:', error);
      showToast(
        'Verification Failed',
        error.message || 'An unexpected error occurred',
        'error'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!email) {
      showToast(
        'Email Required',
        'Please enter your email address first',
        'error'
      );
      return;
    }

    setIsResending(true);

    try {
      const result: any = await mockAuthService.resendOTP({ email });

      if (result.success) {
        showToast(
          'Verification Code Sent',
          'A new verification code has been sent to your email'
        );
      } else {
        showToast(
          'Failed to Resend Code',
          result.message || 'Please try again later',
          'error'
        );
      }
    } catch (error: any) {
      console.error('Resend OTP error:', error);
      showToast(
        'Failed to Resend Code',
        error.message || 'An unexpected error occurred',
        'error'
      );
    } finally {
      setIsResending(false);
    }
  };

  // Success Screen
  if (isVerified) {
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
            <View style={styles.successHeader}>
              <CheckCircle size={64} color="#10B981" />
              <Text style={styles.successTitle}>Email Verified!</Text>
              <Text style={styles.successDescription}>
                Your account has been verified. You can now log in.
              </Text>
            </View>

            <View style={styles.successContent}>
              <Text style={styles.successMessage}>
                🎉 Your CheetahX account is now active. Start trading securely with our P2P marketplace.
              </Text>

              <TouchableOpacity
                style={styles.loginButton}
                onPress={() => router.replace('/(auth)/login')}
              >
                <Text style={styles.loginButtonText}>Go to Login</Text>
              </TouchableOpacity>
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
  }

  // Verification Form Screen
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
            <Shield size={48} color="#3B82F6" />
            <Text style={styles.cardTitle}>Verify Your Email</Text>
            <Text style={styles.cardDescription}>
              Enter the verification code sent to your email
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
          
          {/* OTP Code Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputLabelRow}>
              <CheckCircle size={16} color="#666" />
              <Text style={styles.inputLabel}>Verification Code</Text>
            </View>
            <TextInput
              style={styles.codeInput}
              placeholder="Enter 6-digit code"
              value={otpCode}
              onChangeText={setOtpCode}
              keyboardType="number-pad"
              maxLength={6}
              editable={!isLoading}
            />
          </View>

          {/* Verification Info Box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>📧 Check Your Email</Text>
            <View style={styles.infoList}>
              <Text style={styles.infoItem}>• Check your inbox for the verification code</Text>
              <Text style={styles.infoItem}>• The code is valid for 10 minutes</Text>
              <Text style={styles.infoItem}>• Don't forget to check your spam folder</Text>
            </View>
          </View>

          {/* Verify Button */}
          <TouchableOpacity
            style={[styles.verifyButton, isLoading && styles.verifyButtonDisabled]}
            onPress={handleVerifyEmail}
            disabled={isLoading}
          >
            <Text style={styles.verifyButtonText}>
              {isLoading ? 'Verifying...' : 'Verify Email'}
            </Text>
          </TouchableOpacity>
          
          {/* Resend Code Section */}
          <View style={styles.resendSection}>
            <Text style={styles.resendPrompt}>
              Didn't receive the code?
            </Text>
            <TouchableOpacity
              style={[styles.resendButton, (!email || isResending) && styles.resendButtonDisabled]}
              onPress={handleResendOTP}
              disabled={!email || isResending}
            >
              {isResending ? (
                <Text style={styles.resendButtonText}>Sending...</Text>
              ) : (
                <>
                  <RefreshCw size={16} color="#3B82F6" />
                  <Text style={styles.resendButtonText}>Resend Verification Code</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Sign In Link */}
          <View style={styles.signinContainer}>
            <Text style={styles.signinText}>Already verified? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={styles.signinLink}>Sign in here</Text>
            </TouchableOpacity>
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
    marginTop: 12,
    marginBottom: 4,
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
  codeInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    letterSpacing: 8,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
    marginBottom: 8,
  },
  infoList: {
    marginLeft: 8,
  },
  infoItem: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 4,
  },
  verifyButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  verifyButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  verifyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  resendSection: {
    marginBottom: 24,
  },
  resendPrompt: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 12,
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#3B82F6',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  resendButtonDisabled: {
    opacity: 0.5,
  },
  resendButtonText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
    marginLeft: 8,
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
    marginLeft: 4,
  },
  successHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#10B981',
    marginTop: 12,
    marginBottom: 4,
  },
  successDescription: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  successContent: {
    alignItems: 'center',
  },
  successMessage: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  loginButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 16,
    width: '100%',
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 16,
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

export default VerifyEmail;