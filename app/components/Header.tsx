import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Link, router, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { 
  Menu, 
  X, 
  MessageCircle, 
  Bell, 
  Search,
  ChevronDown,
  User,
  LogOut,
  Wallet,
  TrendingUp,
  Home,
  ShoppingBag,
  CreditCard,
  HelpCircle
} from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Header = () => {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Get screen width for responsive design
  const screenWidth = Dimensions.get('window').width;
  const isLargeScreen = screenWidth >= 1024; // lg breakpoint
  const isMediumScreen = screenWidth >= 768; // md breakpoint

  // Check if user is logged in
  React.useEffect(() => {
    const checkAuth = async () => {
      try {
        const userJson = await AsyncStorage.getItem('user');
        if (userJson) {
          setUser(JSON.parse(userJson));
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      }
    };
    
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove(['auth_token', 'user', 'refresh_token']);
      setUser(null);
      setShowUserMenu(false);
      router.replace('/(auth)/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Only use routes that actually exist in your app
  const navItems = [
    { 
      label: 'Marketplace', 
      href: '/(tabs)/browse', 
      badge: 'Live',
      icon: ShoppingBag
    },
    { 
      label: 'Home', 
      href: '/(tabs)', 
      icon: Home
    },
    { 
      label: 'Profile', 
      href: '/(tabs)/profile', 
      icon: User
    },
    { 
      label: 'Chat', 
      href: '/(tabs)/chat', 
      icon: MessageCircle
    },
    { 
      label: 'Wallet', 
      href: '/wallet', 
      icon: Wallet
    },
    { 
      label: 'Orders', 
      href: '/orders', 
      icon: TrendingUp
    },
    { 
      label: 'Help', 
      href: '/help', 
      icon: HelpCircle
    },
  ];

  // Function to handle navigation to dynamic routes
  const handleDynamicNavigation = (route: string) => {
    // For routes that don't exist yet, we can either:
    // 1. Create a placeholder screen
    // 2. Navigate to a similar existing screen
    // 3. Show a "coming soon" message
    
    const routeMap: Record<string, string> = {
      '/swap': '/(tabs)/browse',
      '/bridge': '/(tabs)/browse',
      '/offers/mine': '/(tabs)/browse',
      '/my-orders': '/(tabs)/browse',
      '/trading': '/(tabs)/browse',
      '/disputes': '/(tabs)/browse',
      '/wallet': '/(tabs)/profile',
      '/help': '/(tabs)/profile',
    };

    const targetRoute = routeMap[route] || '/(tabs)/browse';
    router.push(targetRoute as any);
  };

  // Don't show header on auth pages
  if (pathname.startsWith('/(auth)')) {
    return null;
  }

  // Calculate header height based on platform
  const headerHeight = 60 + (Platform.OS === 'android' ? 24 : 0);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={[styles.container, { paddingTop: insets.top, height: headerHeight }]}>
        {/* Left Side - Logo and Navigation */}
        <View style={styles.leftSection}>
          {/* Logo */}
          <TouchableOpacity
            onPress={() => router.push('/(tabs)')}
            style={styles.logoContainer}
          >
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>CX</Text>
            </View>
            <Text style={styles.logoTitle}>CheetahX</Text>
          </TouchableOpacity>

          {/* Desktop Navigation - Show on large screens */}
          {isLargeScreen && (
            <View style={styles.desktopNav}>
              {navItems.slice(0, 4).map((item) => (
                <Link href={item.href as any} key={item.label} asChild>
                  <TouchableOpacity style={styles.navItem}>
                    <item.icon size={16} color={pathname === item.href ? '#3B82F6' : '#6B7280'} />
                    <Text style={[
                      styles.navText,
                      pathname === item.href && styles.activeNavText
                    ]}>
                      {item.label}
                    </Text>
                    {item.badge && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.badge}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </Link>
              ))}
            </View>
          )}
        </View>

        {/* Right Side - User Controls */}
        <View style={styles.rightSection}>
          {/* Search Button - Show on medium+ screens */}
          {isMediumScreen && (
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => router.push('/(tabs)/browse')}
            >
              <Search size={20} color="#374151" />
            </TouchableOpacity>
          )}

          {/* Messages Button */}
          <Link href="/(tabs)/chat" asChild>
            <TouchableOpacity style={styles.iconButton}>
              <MessageCircle size={20} color="#374151" />
            </TouchableOpacity>
          </Link>

          {/* Notifications */}
          <TouchableOpacity style={[styles.iconButton, styles.notificationButton]}>
            <Bell size={20} color="#374151" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </TouchableOpacity>

          {/* User Menu */}
          {user ? (
            <View style={styles.userMenuContainer}>
              <TouchableOpacity
                style={styles.userButton}
                onPress={() => setShowUserMenu(!showUserMenu)}
              >
                <View style={styles.userAvatar}>
                  <Text style={styles.userAvatarText}>
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </Text>
                </View>
                {isMediumScreen && (
                  <View style={styles.userInfo}>
                    <Text style={styles.userName}>
                      {user?.username || 'User'}
                    </Text>
                    {user?.exchange_code && (
                      <Text style={styles.userCode}>
                        #{user.exchange_code}
                      </Text>
                    )}
                  </View>
                )}
                <ChevronDown size={16} color="#6B7280" />
              </TouchableOpacity>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <View style={styles.dropdownMenu}>
                  <View style={styles.dropdownHeader}>
                    <Text style={styles.dropdownUserName}>
                      {user?.username || 'User'}
                    </Text>
                    {user?.exchange_code && (
                      <Text style={styles.dropdownUserCode}>
                        Exchange: #{user.exchange_code}
                      </Text>
                    )}
                    {user?.balance && (
                      <Text style={styles.dropdownBalance}>
                        Balance: ${user.balance.toLocaleString()}
                      </Text>
                    )}
                  </View>

                  <TouchableOpacity 
                    style={styles.dropdownItem}
                    onPress={() => {
                      setShowUserMenu(false);
                      router.push('/(tabs)/profile');
                    }}
                  >
                    <User size={16} color="#374151" />
                    <Text style={styles.dropdownItemText}>Profile Settings</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.dropdownItem}
                    onPress={() => {
                      setShowUserMenu(false);
                      handleDynamicNavigation('/my-orders');
                    }}
                  >
                    <TrendingUp size={16} color="#374151" />
                    <Text style={styles.dropdownItemText}>My Orders</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.dropdownItem}
                    onPress={() => {
                      setShowUserMenu(false);
                      handleDynamicNavigation('/offers/mine');
                    }}
                  >
                    <Wallet size={16} color="#374151" />
                    <Text style={styles.dropdownItemText}>My Offers</Text>
                  </TouchableOpacity>

                  <View style={styles.dropdownDivider} />

                  <TouchableOpacity 
                    style={[styles.dropdownItem, styles.logoutItem]}
                    onPress={handleLogout}
                  >
                    <LogOut size={16} color="#EF4444" />
                    <Text style={styles.logoutText}>Sign Out</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ) : (
            <View style={styles.authButtons}>
              {isMediumScreen && (
                <>
                  <Link href="/(auth)/login" asChild>
                    <TouchableOpacity style={styles.signInButton}>
                      <Text style={styles.signInText}>Sign In</Text>
                    </TouchableOpacity>
                  </Link>
                  <Link href="/(auth)/register" asChild>
                    <TouchableOpacity style={styles.getStartedButton}>
                      <Text style={styles.getStartedText}>Get Started</Text>
                    </TouchableOpacity>
                  </Link>
                </>
              )}
            </View>
          )}

          {/* Mobile Menu Button - Show on small screens */}
          {!isLargeScreen && (
            <TouchableOpacity
              style={styles.mobileMenuButton}
              onPress={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} color="#374151" />
            </TouchableOpacity>
          )}
        </View>

        {/* Mobile Menu Modal */}
        {isMobileMenuOpen && (
          <View style={styles.mobileMenuOverlay}>
            <TouchableOpacity 
              style={styles.mobileMenuBackdrop}
              onPress={() => setIsMobileMenuOpen(false)}
              activeOpacity={1}
            />
            <View style={styles.mobileMenu}>
              <View style={styles.mobileMenuHeader}>
                <Text style={styles.mobileMenuTitle}>Menu</Text>
                <TouchableOpacity
                  onPress={() => setIsMobileMenuOpen(false)}
                  style={styles.closeButton}
                >
                  <X size={24} color="#374151" />
                </TouchableOpacity>
              </View>

              <View style={styles.mobileMenuContent}>
                {user ? (
                  <View style={styles.mobileUserInfo}>
                    <View style={styles.mobileUserAvatar}>
                      <Text style={styles.mobileUserAvatarText}>
                        {user?.username?.charAt(0).toUpperCase() || 'U'}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.mobileUserName}>
                        {user?.username || 'User'}
                      </Text>
                      {user?.exchange_code && (
                        <Text style={styles.mobileUserCode}>
                          #{user.exchange_code}
                        </Text>
                      )}
                    </View>
                  </View>
                ) : (
                  <View style={styles.mobileAuthButtons}>
                    <Link href="/(auth)/login" asChild>
                      <TouchableOpacity 
                        style={styles.mobileSignInButton}
                        onPress={() => setIsMobileMenuOpen(false)}
                      >
                        <Text style={styles.mobileSignInText}>Sign In</Text>
                      </TouchableOpacity>
                    </Link>
                    <Link href="/(auth)/register" asChild>
                      <TouchableOpacity 
                        style={styles.mobileGetStartedButton}
                        onPress={() => setIsMobileMenuOpen(false)}
                      >
                        <Text style={styles.mobileGetStartedText}>Get Started</Text>
                      </TouchableOpacity>
                    </Link>
                  </View>
                )}

                <View style={styles.mobileNavSection}>
                  <Text style={styles.mobileNavTitle}>Navigation</Text>
                  {navItems.map((item) => (
                    <Link href={item.href as any} key={item.label} asChild>
                      <TouchableOpacity 
                        style={styles.mobileNavItem}
                        onPress={() => setIsMobileMenuOpen(false)}
                      >
                        <item.icon size={20} color="#374151" />
                        <Text style={styles.mobileNavText}>{item.label}</Text>
                        {item.badge && (
                          <View style={styles.mobileBadge}>
                            <Text style={styles.mobileBadgeText}>{item.badge}</Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    </Link>
                  ))}
                </View>

                {user && (
                  <>
                    <View style={styles.mobileNavSection}>
                      <Text style={styles.mobileNavTitle}>Account</Text>
                      <TouchableOpacity 
                        style={styles.mobileNavItem}
                        onPress={() => {
                          setIsMobileMenuOpen(false);
                          router.push('/(tabs)/profile');
                        }}
                      >
                        <User size={20} color="#374151" />
                        <Text style={styles.mobileNavText}>Profile</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.mobileNavItem}
                        onPress={() => {
                          setIsMobileMenuOpen(false);
                          handleDynamicNavigation('/wallet');
                        }}
                      >
                        <Wallet size={20} color="#374151" />
                        <Text style={styles.mobileNavText}>Wallet</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.mobileNavItem}
                        onPress={() => {
                          setIsMobileMenuOpen(false);
                          handleDynamicNavigation('/my-orders');
                        }}
                      >
                        <TrendingUp size={20} color="#374151" />
                        <Text style={styles.mobileNavText}>Orders</Text>
                      </TouchableOpacity>
                    </View>

                    <TouchableOpacity 
                      style={styles.mobileLogoutButton}
                      onPress={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <LogOut size={20} color="#EF4444" />
                      <Text style={styles.mobileLogoutText}>Sign Out</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          </View>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    position: 'relative',
    zIndex: 100,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  logoPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  logoText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  desktopNav: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  navText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
  },
  activeNavText: {
    color: '#3B82F6',
    fontWeight: '500',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  badge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    marginLeft: 4,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#EF4444',
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  userMenuContainer: {
    position: 'relative',
    marginLeft: 8,
  },
  userButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    minWidth: 48,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  userAvatarText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  userInfo: {
    marginRight: 8,
  },
  userName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  userCode: {
    fontSize: 11,
    color: '#6B7280',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 52,
    right: 0,
    width: 240,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    zIndex: 1000,
  },
  dropdownHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  dropdownUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  dropdownUserCode: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  dropdownBalance: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 12,
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  logoutText: {
    fontSize: 14,
    color: '#EF4444',
    marginLeft: 12,
  },
  authButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signInButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 8,
  },
  signInText: {
    fontSize: 14,
    color: '#374151',
  },
  getStartedButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  getStartedText: {
    fontSize: 14,
    color: 'white',
    fontWeight: '500',
  },
  mobileMenuButton: {
    padding: 8,
    marginLeft: 8,
  },
  mobileMenuOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  mobileMenuBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  mobileMenu: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '80%',
    maxWidth: 320,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  mobileMenuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  mobileMenuTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  closeButton: {
    padding: 4,
  },
  mobileMenuContent: {
    flex: 1,
    padding: 20,
  },
  mobileUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  mobileUserAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mobileUserAvatarText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  mobileUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  mobileUserCode: {
    fontSize: 12,
    color: '#6B7280',
  },
  mobileAuthButtons: {
    marginBottom: 24,
  },
  mobileSignInButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 8,
  },
  mobileSignInText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
  },
  mobileGetStartedButton: {
    backgroundColor: '#3B82F6',
    padding: 12,
    borderRadius: 8,
  },
  mobileGetStartedText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
    textAlign: 'center',
  },
  mobileNavSection: {
    marginBottom: 24,
  },
  mobileNavTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 12,
  },
  mobileNavItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  mobileNavText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
    marginLeft: 12,
  },
  mobileBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  mobileBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  mobileLogoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    marginTop: 'auto',
  },
  mobileLogoutText: {
    fontSize: 16,
    color: '#EF4444',
    marginLeft: 12,
    fontWeight: '500',
  },
});

export default Header;