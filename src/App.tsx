import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { AuthGuard } from '@/utils/guards';
import ErrorBoundary from '@/components/ErrorBoundary';

import DashboardLayout from './layouts/DashboardLayout';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import Index from './pages/Index';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <AuthProvider>
            <Toaster />
            <Routes>
              <Route path="/" element={<Index />} />
              
              {/* Auth Routes */}
              <Route 
                path="/signin" 
                element={
                  <AuthGuard requireAuth={false}>
                    <SignIn />
                  </AuthGuard>
                } 
              />
              <Route 
                path="/signup" 
                element={
                  <AuthGuard requireAuth={false}>
                    <SignUp />
                  </AuthGuard>
                } 
              />
              <Route 
                path="/forgot-password" 
                element={
                  <AuthGuard requireAuth={false}>
                    <ForgotPassword />
                  </AuthGuard>
                } 
              />
              <Route 
                path="/reset-password" 
                element={
                  <AuthGuard requireAuth={false}>
                    <ResetPassword />
                  </AuthGuard>
                } 
              />
              
              {/* Protected Routes */}
              <Route 
                path="/" 
                element={
                  <AuthGuard requireAuth={true}>
                    <DashboardLayout />
                  </AuthGuard>
                }
              >
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
                <Route 
                  path="admin" 
                  element={
                    <AuthGuard requireAuth={true} requireAdmin={true}>
                      <AdminDashboard />
                    </AuthGuard>
                  } 
                />
              </Route>
              
              {/* Not Found */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;