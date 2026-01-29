import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Link, router } from "expo-router";
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  Lock,
  Zap,
  Star,
  Award,
  Eye,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Bolt,
  Globe,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Mock auth service for now - replace with your actual auth
const mockAuthService = {
  getCurrentUser: async () => {
    // Return null for logged out, user object for logged in
    return null;
  },
};

const Landing = () => {
  const insets = useSafeAreaInsets();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);

  // Check authentication status on component mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const user = await mockAuthService.getCurrentUser();
        setIsLoggedIn(!!user);
      } catch (error) {
        console.log("User not authenticated");
        setIsLoggedIn(false);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuthStatus();
  }, []);

  const handleStartTradingClick = () => {
    if (isLoggedIn) {
      // Navigate to marketplace - create this screen later
      router.push("/(tabs)/browse");
    } else {
      router.push("/login");
    }
  };

  const handleViewLiveMarketClick = () => {
    if (isLoggedIn) {
      // Navigate to trading screen - create this screen later
      router.push("/(tabs)/browse");
    } else {
      router.push("/login");
    }
  };

  const handleQuickTradeClick = () => {
    if (isLoggedIn) {
      // Navigate to quick trade - create this screen later
      router.push("/(tabs)/browse");
    } else {
      router.push("/login");
    }
  };

  const features = [
    {
      icon: Lock,
      title: "Verified Trading",
      description: "All traders are verified with multi-factor authentication",
    },
    {
      icon: Shield,
      title: "Non-Custodial Protection",
      description: "You control your funds at all times",
    },
    {
      icon: Zap,
      title: "Instant Settlement",
      description: "Transactions settle in seconds, not days",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Trade with users from 15+ countries worldwide",
    },
  ];

  const liveOffers = [
    {
      id: 1,
      price: "1.02 USD",
      amount: "100 USDT",
      method: "Cash",
      trend: "+0.2%",
    },
    {
      id: 2,
      price: "1.01 USD",
      amount: "500 USDT",
      method: "Hawala",
      trend: "-0.1%",
    },
    {
      id: 3,
      price: "1.03 USD",
      amount: "250 USDT",
      method: "Bank Transfer",
      trend: "+0.5%",
    },
    {
      id: 4,
      price: "1.02 USD",
      amount: "750 USDT",
      method: "Delivery",
      trend: "+0.3%",
    },
  ];

  const stats = [
    { label: "Total Volume", value: "$127M+", icon: TrendingUp },
    { label: "Active Traders", value: "25,000+", icon: Users },
    { label: "Countries", value: "15+", icon: Globe },
    { label: "Success Rate", value: "99.8%", icon: Shield },
  ];

  const testimonials = [
    {
      name: "Alex M.",
      role: "Day Trader",
      rating: 5,
      comment: "Fastest settlements I've experienced. Highly recommended!",
      avatar: "👨‍💼",
    },
    {
      name: "Sarah K.",
      role: "Business Owner",
      rating: 5,
      comment: "The escrow system gives me peace of mind for large trades.",
      avatar: "👩‍💼",
    },
    {
      name: "Mike R.",
      role: "Developer",
      rating: 5,
      comment: "Clean interface and excellent customer support.",
      avatar: "🧑‍💻",
    },
    {
      name: "Emma L.",
      role: "Student",
      rating: 5,
      comment: "Perfect for small trades. Very user-friendly!",
      avatar: "👩‍🎓",
    },
  ];

  const securityFeatures = [
    {
      icon: Shield,
      title: "Multi-Layer Security",
      description: "Military-grade encryption and 2FA protection",
    },
    {
      icon: Eye,
      title: "Zero Data Collection",
      description: "We never store your personal transaction data",
    },
    {
      icon: Lock,
      title: "Secure Escrow",
      description: "Funds held securely until both parties confirm",
    },
    {
      icon: AlertTriangle,
      title: "Fraud Prevention",
      description: "AI-powered detection for suspicious activities",
    },
  ];

  const paymentMethods = [
    { name: "Cash Delivery", icon: "💵", description: "In-person cash exchange" },
    { name: "Bank Transfer", icon: "🏦", description: "Direct bank transfers" },
    { name: "Hawala Network", icon: "🤝", description: "Traditional trust network" },
    { name: "Digital Wallets", icon: "📱", description: "Mobile money & e-wallets" },
    { name: "Gift Cards", icon: "🎁", description: "Retail gift card exchange" },
    { name: "Crypto Exchange", icon: "₿", description: "Cryptocurrency trading" },
  ];

  const faqs = [
    {
      question: "How does the escrow system work?",
      answer: "Funds are held securely until both parties confirm the transaction is complete.",
    },
    {
      question: "What are the trading fees?",
      answer: "We charge 0.5% per successful transaction. No hidden fees.",
    },
    {
      question: "How long do transactions take?",
      answer: "Most transactions are completed within 5-30 minutes.",
    },
    {
      question: "Is my personal information safe?",
      answer: "We use end-to-end encryption and never share your data.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Badge Component
  const Badge = ({ children, style, variant = "primary" }: { 
    children: React.ReactNode; 
    style?: any;
    variant?: "primary" | "accent" | "secondary";
  }) => {
    const variantStyles = {
      primary: {
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgba(59, 130, 246, 0.2)',
        color: '#3B82F6',
      },
      accent: {
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderColor: 'rgba(34, 197, 94, 0.2)',
        color: '#22C55E',
      },
      secondary: {
        backgroundColor: 'rgba(107, 114, 128, 0.1)',
        borderColor: 'rgba(107, 114, 128, 0.2)',
        color: '#6B7280',
      },
    };

    return (
      <View style={[styles.badge, variantStyles[variant], style]}>
        <Text style={[styles.badgeText, { color: variantStyles[variant].color }]}>
          {children}
        </Text>
      </View>
    );
  };

  // Card Component
  const Card = ({ children, style }: { children: React.ReactNode; style?: any }) => (
    <View style={[styles.card, style]}>{children}</View>
  );

  return (
    <ScrollView 
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <LinearGradient
          colors={['rgba(59, 130, 246, 0.05)', 'transparent', 'rgba(34, 197, 94, 0.05)']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        
        <View style={styles.contentWide}>
          {/* Floating Badge */}
          <Badge style={styles.floatingBadge}>
            Now Supporting 15+ Payment Methods
          </Badge>

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              Trade Digital Assets{"\n"}
              <Text style={styles.heroTitleHighlight}>Directly & Securely</Text>
              {"\n"}
              <Text style={styles.heroSubtitle}>
                Peer-to-Peer Marketplace for Modern Traders
              </Text>
            </Text>

            <Text style={styles.heroDescription}>
              Buy and sell USDT, gift cards, and digital assets directly with trusted users. 
              No intermediaries, lower fees, instant settlements.
            </Text>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleStartTradingClick}
                disabled={isCheckingAuth}
              >
                <Text style={styles.primaryButtonText}>
                  {isLoggedIn ? "Go to Marketplace" : "Start Trading Now"}
                </Text>
                <ArrowRight size={20} color="white" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleViewLiveMarketClick}
                disabled={isCheckingAuth}
              >
                <Text style={styles.secondaryButtonText}>View Live Market</Text>
              </TouchableOpacity>
            </View>

            {/* Quick Trade Button */}
            <TouchableOpacity
              style={styles.quickTradeButton}
              onPress={handleQuickTradeClick}
              disabled={isCheckingAuth}
            >
              <Bolt size={20} color="#F59E0B" />
              <Text style={styles.quickTradeButtonText}>P2P Express - Quick Trade</Text>
              <Zap size={16} color="#F59E0B" />
            </TouchableOpacity>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              {stats.map((stat, index) => (
                <View key={index} style={styles.statItem}>
                  <stat.icon size={24} color="#3B82F6" />
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* Live Market Ticker */}
      <View style={styles.tickerSection}>
        <View style={styles.tickerHeader}>
          <TrendingUp size={20} color="#3B82F6" />
          <Text style={styles.tickerTitle}>Live Market Data</Text>
          <Badge variant="secondary" style={styles.realTimeBadge}>Real-Time</Badge>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[...liveOffers, ...liveOffers].map((offer, index) => (
            <Card key={index} style={styles.offerCard}>
              <View style={styles.offerContent}>
                <View>
                  <Text style={styles.offerPrice}>{offer.price}</Text>
                  <Text style={styles.offerAmount}>{offer.amount}</Text>
                </View>
                <View style={styles.offerRight}>
                  <View style={styles.methodBadge}>
                    <Text style={styles.methodText}>{offer.method}</Text>
                  </View>
                  <Text style={[
                    styles.trendText,
                    offer.trend.startsWith("+") ? styles.trendPositive : styles.trendNeutral
                  ]}>
                    {offer.trend}
                  </Text>
                </View>
              </View>
            </Card>
          ))}
        </ScrollView>
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Badge>Why Choose Our Platform</Badge>
          <Text style={styles.sectionTitle}>Built for the Modern Trader</Text>
          <Text style={styles.sectionDescription}>
            The perfect blend of traditional trust networks and modern technology
          </Text>
        </View>

        <View style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <Card key={index} style={styles.featureCard}>
              <View style={styles.featureIconContainer}>
                <feature.icon size={32} color="#3B82F6" />
              </View>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* Security Features */}
      <View style={[styles.section, styles.securitySection]}>
        <View style={styles.sectionHeader}>
          <Badge>Bank-Level Security</Badge>
          <Text style={styles.sectionTitle}>Your Security is Our Priority</Text>
          <Text style={styles.sectionDescription}>
            Advanced protection mechanisms for worry-free trading
          </Text>
        </View>

        <View style={styles.securityGrid}>
          {securityFeatures.map((feature, index) => (
            <Card key={index} style={styles.securityCard}>
              <View style={styles.securityIconContainer}>
                <feature.icon size={24} color="#3B82F6" />
              </View>
              <Text style={styles.securityTitle}>{feature.title}</Text>
              <Text style={styles.securityDescription}>{feature.description}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* Payment Methods */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Badge>Payment Flexibility</Badge>
          <Text style={styles.sectionTitle}>Multiple Payment Options</Text>
          <Text style={styles.sectionDescription}>
            Choose from a variety of payment methods that suit your needs
          </Text>
        </View>

        <View style={styles.paymentGrid}>
          {paymentMethods.map((method, index) => (
            <Card key={index} style={styles.paymentCard}>
              <Text style={styles.paymentIcon}>{method.icon}</Text>
              <Text style={styles.paymentName}>{method.name}</Text>
              <Text style={styles.paymentDesc}>{method.description}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* How It Works */}
      <View style={[styles.section, styles.howItWorksSection]}>
        <View style={styles.sectionHeader}>
          <Badge>Simple Process</Badge>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <Text style={styles.sectionDescription}>
            Start trading in four simple steps
          </Text>
        </View>

        <View style={styles.stepsGrid}>
          {[
            { step: "01", title: "Sign Up & Verify", desc: "Create your account and complete verification" },
            { step: "02", title: "Browse Listings", desc: "Find offers that match your trading preferences" },
            { step: "03", title: "Initiate Trade", desc: "Start a trade and funds are held in escrow" },
            { step: "04", title: "Complete Trade", desc: "Confirm receipt and release funds" },
          ].map((item, index) => (
            <View key={index} style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{item.step}</Text>
              </View>
              <Text style={styles.stepTitle}>{item.title}</Text>
              <Text style={styles.stepDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Testimonials */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Badge variant="accent">Customer Reviews</Badge>
          <Text style={styles.sectionTitle}>What Our Traders Say</Text>
          <Text style={styles.sectionDescription}>
            Real feedback from our trading community
          </Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {testimonials.map((testimonial, index) => (
            <Card key={index} style={styles.testimonialCard}>
              <View style={styles.testimonialHeader}>
                <Text style={styles.testimonialAvatar}>{testimonial.avatar}</Text>
                <View>
                  <Text style={styles.testimonialName}>{testimonial.name}</Text>
                  <Text style={styles.testimonialRole}>{testimonial.role}</Text>
                </View>
              </View>
              <View style={styles.ratingContainer}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} color="#F59E0B" fill="#F59E0B" />
                ))}
              </View>
              <Text style={styles.testimonialComment}>"{testimonial.comment}"</Text>
            </Card>
          ))}
        </ScrollView>
      </View>

      {/* FAQ Section */}
      <View style={[styles.section, styles.faqSection]}>
        <View style={styles.sectionHeader}>
          <Badge>Got Questions?</Badge>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <Text style={styles.sectionDescription}>
            Everything you need to know about P2P trading
          </Text>
        </View>

        <View style={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <Card key={index} style={styles.faqCard}>
              <TouchableOpacity
                style={styles.faqQuestion}
                onPress={() => toggleFaq(index)}
              >
                <Text style={styles.faqQuestionText}>{faq.question}</Text>
                {openFaq === index ? (
                  <ChevronUp size={20} color="#6B7280" />
                ) : (
                  <ChevronDown size={20} color="#6B7280" />
                )}
              </TouchableOpacity>
              {openFaq === index && (
                <View style={styles.faqAnswer}>
                  <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                </View>
              )}
            </Card>
          ))}
        </View>
      </View>

      {/* CTA Section */}
      <LinearGradient
        colors={['rgba(59, 130, 246, 0.1)', 'rgba(34, 197, 94, 0.1)']}
        style={styles.ctaSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.ctaTitle}>Ready to Trade?</Text>
        <Text style={styles.ctaDescription}>
          Join thousands who value privacy, speed, and fair trading
        </Text>
        <View style={styles.ctaButtons}>
          <TouchableOpacity
            style={styles.ctaPrimaryButton}
            onPress={handleStartTradingClick}
            disabled={isCheckingAuth}
          >
            <Text style={styles.ctaPrimaryButtonText}>
              {isLoggedIn ? "Go to Marketplace" : "Get Started Now"}
            </Text>
            <ArrowRight size={20} color="white" />
          </TouchableOpacity>
          <Link href="/login" asChild>
            <TouchableOpacity style={styles.ctaSecondaryButton}>
              <Text style={styles.ctaSecondaryButtonText}>Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </LinearGradient>
    </ScrollView>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  heroSection: {
    minHeight: 900,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 60,
  },
  contentWide: {
    flex: 1,
  },
  floatingBadge: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  heroContent: {
    flex: 1,
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 20,
    color: '#111827',
  },
  heroTitleHighlight: {
    color: '#3B82F6',
  },
  heroSubtitle: {
    fontSize: 20,
    fontWeight: 'normal',
    color: '#6B7280',
    lineHeight: 28,
  },
  heroDescription: {
    fontSize: 18,
    textAlign: 'center',
    color: '#6B7280',
    lineHeight: 28,
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 200,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: 'white',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 200,
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  quickTradeButton: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignSelf: 'center',
    marginBottom: 40,
  },
  quickTradeButtonText: {
    color: '#F59E0B',
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
    width: (width - 100) / 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  badge: {
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 16,
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  // Ticker Section
  tickerSection: {
    backgroundColor: 'rgba(243, 244, 246, 0.3)',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  tickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  tickerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
    marginRight: 'auto',
  },
  realTimeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  offerCard: {
    minWidth: 280,
    marginRight: 12,
  },
  offerContent: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offerPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3B82F6',
  },
  offerAmount: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  offerRight: {
    alignItems: 'flex-end',
  },
  methodBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 4,
  },
  methodText: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '500',
  },
  trendText: {
    fontSize: 12,
    fontWeight: '500',
  },
  trendPositive: {
    color: '#10B981',
  },
  trendNeutral: {
    color: '#6B7280',
  },
  // Common Section Styles
  section: {
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionDescription: {
    fontSize: 18,
    color: '#6B7280',
    textAlign: 'center',
    maxWidth: 600,
    lineHeight: 28,
  },
  securitySection: {
    backgroundColor: 'rgba(243, 244, 246, 0.3)',
  },
  howItWorksSection: {
    backgroundColor: 'rgba(243, 244, 246, 0.3)',
  },
  faqSection: {
    backgroundColor: 'rgba(243, 244, 246, 0.3)',
  },
  // Features Grid
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  featureCard: {
    width: (width - 72) / 2,
    padding: 24,
    alignItems: 'center',
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Security Grid
  securityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  securityCard: {
    width: (width - 72) / 2,
    padding: 20,
    alignItems: 'center',
  },
  securityIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  securityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  securityDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  // Payment Grid
  paymentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  paymentCard: {
    width: (width - 64) / 3,
    padding: 16,
    alignItems: 'center',
  },
  paymentIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  paymentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  paymentDesc: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  // Steps Grid
  stepsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 24,
  },
  stepItem: {
    width: (width - 96) / 2,
    alignItems: 'center',
  },
  stepNumber: {
    width: 64,
    height: 64,
    backgroundColor: '#3B82F6',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepNumberText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  stepDesc: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  // Testimonials
  testimonialCard: {
    width: 280,
    marginRight: 16,
    padding: 20,
  },
  testimonialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  testimonialAvatar: {
    fontSize: 32,
    marginRight: 12,
  },
  testimonialName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  testimonialRole: {
    fontSize: 12,
    color: '#6B7280',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  testimonialComment: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  // FAQ
  faqContainer: {
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  faqCard: {
    marginBottom: 12,
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  faqQuestionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    marginRight: 16,
  },
  faqAnswer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  faqAnswerText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 24,
  },
  // CTA Section
  ctaSection: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
  },
  ctaDescription: {
    fontSize: 18,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 600,
  },
  ctaButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  ctaPrimaryButton: {
    backgroundColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 200,
  },
  ctaPrimaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  ctaSecondaryButton: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: 'white',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 200,
  },
  ctaSecondaryButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Landing;