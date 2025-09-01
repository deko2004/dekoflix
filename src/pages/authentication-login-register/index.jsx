import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthToggle from './components/AuthToggle';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialAuth from './components/SocialAuth';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import Icon from '../../components/AppIcon';

const AuthenticationPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  
  const navigate = useNavigate();

  const handleToggleAuth = (loginMode) => {
    setIsLogin(loginMode);
  };

  const handleForgotPassword = () => {
    setIsForgotPasswordOpen(true);
  };

  const handleBackToHome = () => {
    navigate('/home-dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-background via-surface to-background opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599735734-79b4212bdd73?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 sm:p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={handleBackToHome}
            className="flex items-center space-x-2 group transition-transform duration-200 hover:scale-105"
          >
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg lg:text-xl">N</span>
            </div>
            <span className="hidden sm:block text-primary font-bold text-xl lg:text-2xl tracking-tight">
              NETFLIX
            </span>
          </button>

          <button
            onClick={handleBackToHome}
            className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <Icon name="ArrowLeft" size={20} />
            <span className="hidden sm:inline">Back to Home</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md">
          {/* Welcome Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-2">
              {isLogin ? 'Welcome Back' : 'Join Netflix'}
            </h1>
            <p className="text-text-secondary">
              {isLogin 
                ? 'Sign in to continue watching your favorite shows' :'Create an account to start your streaming journey'
              }
            </p>
          </div>

          {/* Auth Container */}
          <div className="bg-surface/80 backdrop-blur-md border border-border rounded-2xl shadow-elevation-xl p-6 sm:p-8">
            {/* Auth Toggle */}
            <AuthToggle isLogin={isLogin} onToggle={handleToggleAuth} />

            {/* Auth Forms */}
            <div className="mb-6">
              {isLogin ? (
                <LoginForm onForgotPassword={handleForgotPassword} />
              ) : (
                <RegisterForm />
              )}
            </div>

            {/* Social Authentication */}
            <SocialAuth isLogin={isLogin} />

            {/* Additional Links */}
            <div className="mt-6 text-center">
              <p className="text-sm text-text-secondary">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-primary hover:text-primary/80 font-medium transition-colors"
                >
                  {isLogin ? 'Sign up now' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-6 text-center">
            <div className="flex items-center justify-center space-x-2 text-text-secondary text-sm">
              <Icon name="Shield" size={16} />
              <span>Your information is protected with industry-standard encryption</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-4 sm:p-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex flex-wrap justify-center items-center space-x-6 text-sm text-text-secondary mb-4">
            <button className="hover:text-text-primary transition-colors">
              Privacy Policy
            </button>
            <button className="hover:text-text-primary transition-colors">
              Terms of Service
            </button>
            <button className="hover:text-text-primary transition-colors">
              Help Center
            </button>
            <button className="hover:text-text-primary transition-colors">
              Contact Us
            </button>
          </div>
          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} Netflix Clone. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
      />
    </div>
  );
};

export default AuthenticationPage;