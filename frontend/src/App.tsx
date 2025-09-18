import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { RecoilRoot } from 'recoil';
import { LoginPage } from '@/components/auth/LoginPage';
import { RegisterPage } from '@/components/auth/RegisterPage';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { PDFReader } from '@/components/dashboard/PDFReader';
import LandingPage from '@/components/landing/LandingPage';
import AuthWrapper from "@/helper/AuthWrapper"
import ProtectedRoute from './helper/ProtectedRoute';
import PublicRoute from './helper/PublicRoute';
import { SidebarProvider } from './components/ui/sidebar';

const App = () => {
  return (
    <RecoilRoot>
      <AuthWrapper>
        <AppContent />
      </AuthWrapper>
    </RecoilRoot>
  );
};

const AppContent = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <SidebarProvider>
                <Dashboard />
              </SidebarProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reader"
          element={
            <ProtectedRoute>
              <SidebarProvider>
                <PDFReader />
              </SidebarProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reader/:pdfId"
          element={
            <ProtectedRoute>
              <SidebarProvider>
                <PDFReader />
              </SidebarProvider>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
