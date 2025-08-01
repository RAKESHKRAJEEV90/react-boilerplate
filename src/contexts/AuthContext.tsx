import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { config } from '@/config/config';
import { toast } from 'sonner';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: SignupData) => Promise<void>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (token: string, newPassword: string) => Promise<void>;
  updateProfile: (userData: Partial<User>) => Promise<void>;
}

interface SignupData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  username: string;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if auth is enabled in config
  const authEnabled = config.enableLogin;

  useEffect(() => {
    const initAuth = async () => {
      if (!authEnabled) {
        // If auth is disabled, set a mock user
        setUser({
          id: '1',
          email: 'user@example.com',
          firstName: 'Demo',
          lastName: 'User',
          username: 'demouser',
          role: 'user',
        });
        setIsLoading(false);
        return;
      }

      try {
        // Check for stored session
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Failed to restore authentication state:', error);
        localStorage.removeItem('user');
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, [authEnabled]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Mock successful authentication
      const mockUser = {
        id: '1',
        email,
        firstName: 'John',
        lastName: 'Doe',
        username: email.split('@')[0],
        role: email.includes('admin') ? 'admin' as const : 'user' as const,
      };
      
      // Store user in localStorage
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);
      
      // Get return URL from location state or default to dashboard
      const origin = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard';
      navigate(origin);
      
      toast.success('Logged in successfully');
    } catch (error) {
      toast.error('Failed to login. Please check your credentials.');
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: SignupData) => {
    setIsLoading(true);
    try {
      // Mock successful registration
      const mockUser = {
        id: '1',
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        username: userData.username,
        role: 'user' as const,
      };
      
      // Store user in localStorage
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);
      
      navigate('/dashboard');
      toast.success('Account created successfully');
    } catch (error) {
      toast.error('Failed to create account.');
      console.error('Signup error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/signin');
    toast.success('Logged out successfully');
  };

  const forgotPassword = async (email: string) => {
    try {
      // Mock API call
      // In a real application, this would call your backend API
      toast.success(`Password reset link sent to ${email}`);
    } catch (error) {
      toast.error('Failed to send password reset email.');
      console.error('Forgot password error:', error);
      throw error;
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    try {
      // Mock API call
      // In a real application, this would call your backend API
      toast.success('Password reset successfully');
      navigate('/signin');
    } catch (error) {
      toast.error('Failed to reset password.');
      console.error('Reset password error:', error);
      throw error;
    }
  };

  const updateProfile = async (userData: Partial<User>) => {
    try {
      // Get current user data
      const currentUser = user;
      if (!currentUser) {
        throw new Error('No user logged in');
      }

      // Update user data
      const updatedUser = { ...currentUser, ...userData };
      
      // Store updated user in localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile.');
      console.error('Update profile error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        forgotPassword,
        resetPassword,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}