import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.profile-menu-container')) {
        setIsProfileMenuOpen(false);
      }
      if (!event.target.closest('.search-container') && !event.target.closest('.search-trigger')) {
        setIsSearchExpanded(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleLogoClick = () => {
    navigate('/home-dashboard');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search-results?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchExpanded(false);
      setSearchQuery('');
    }
  };

  const handleSearchToggle = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (!isSearchExpanded) {
      setTimeout(() => {
        document.querySelector('.search-input')?.focus();
      }, 100);
    }
  };

  const handleProfileMenuToggle = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-300 ease-netflix ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-elevation' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={handleLogoClick}
              className="flex items-center space-x-2 group transition-transform duration-200 hover:scale-105"
              aria-label="Netflix Home"
            >
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg lg:text-xl">N</span>
              </div>
              <span className="hidden sm:block text-primary font-bold text-xl lg:text-2xl tracking-tight">
                NETFLIX
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <nav className="flex items-center space-x-6">
              <button
                onClick={() => handleNavigation('/home-dashboard')}
                className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
                  isActivePath('/home-dashboard') ? 'text-primary' : 'text-text-primary'
                }`}
              >
                Home
              </button>
            </nav>

            {/* Search */}
            <div className="relative search-container">
              {isSearchExpanded ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <div className="relative">
                    <Input
                      type="search"
                      placeholder="Search movies, shows..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="search-input w-64 bg-surface border-border text-text-primary placeholder-text-secondary pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setIsSearchExpanded(false)}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <Icon name="X" size={16} />
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={handleSearchToggle}
                  className="search-trigger p-2 text-text-primary hover:text-primary transition-colors duration-200"
                  aria-label="Search"
                >
                  <Icon name="Search" size={20} />
                </button>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative profile-menu-container">
              <button
                onClick={handleProfileMenuToggle}
                className="flex items-center space-x-2 p-1 rounded-md hover:bg-surface/50 transition-colors duration-200"
                aria-label="Profile menu"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <Icon 
                  name="ChevronDown" 
                  size={16} 
                  className={`text-text-secondary transition-transform duration-200 ${
                    isProfileMenuOpen ? 'rotate-180' : ''
                  }`} 
                />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-lg shadow-elevation-lg animate-slide-up">
                  <div className="py-2">
                    <button
                      onClick={() => handleNavigation('/user-profile-settings')}
                      className="flex items-center w-full px-4 py-2 text-sm text-text-primary hover:bg-background/50 transition-colors"
                    >
                      <Icon name="Settings" size={16} className="mr-3" />
                      Profile Settings
                    </button>
                    <hr className="my-1 border-border" />
                    <button
                      onClick={() => handleNavigation('/authentication-login-register')}
                      className="flex items-center w-full px-4 py-2 text-sm text-text-primary hover:bg-background/50 transition-colors"
                    >
                      <Icon name="LogOut" size={16} className="mr-3" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            {/* Mobile Search */}
            <button
              onClick={handleSearchToggle}
              className="search-trigger p-2 text-text-primary hover:text-primary transition-colors duration-200"
              aria-label="Search"
            >
              <Icon name="Search" size={20} />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={handleMobileMenuToggle}
              className="p-2 text-text-primary hover:text-primary transition-colors duration-200"
              aria-label="Menu"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Search Overlay */}
        {isSearchExpanded && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border p-4 search-container">
            <form onSubmit={handleSearchSubmit}>
              <Input
                type="search"
                placeholder="Search movies, shows..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input w-full bg-surface border-border text-text-primary placeholder-text-secondary"
                autoFocus
              />
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border shadow-elevation-lg">
            <div className="px-4 py-6 space-y-4">
              <button
                onClick={() => handleNavigation('/home-dashboard')}
                className={`flex items-center w-full px-2 py-3 text-base font-medium transition-colors duration-200 ${
                  isActivePath('/home-dashboard') 
                    ? 'text-primary bg-primary/10 rounded-md' :'text-text-primary hover:text-primary hover:bg-surface/50 rounded-md'
                }`}
              >
                <Icon name="Home" size={20} className="mr-3" />
                Home
              </button>

              <hr className="border-border" />

              <button
                onClick={() => handleNavigation('/user-profile-settings')}
                className={`flex items-center w-full px-2 py-3 text-base font-medium transition-colors duration-200 ${
                  isActivePath('/user-profile-settings') 
                    ? 'text-primary bg-primary/10 rounded-md' :'text-text-primary hover:text-primary hover:bg-surface/50 rounded-md'
                }`}
              >
                <Icon name="Settings" size={20} className="mr-3" />
                Profile Settings
              </button>

              <button
                onClick={() => handleNavigation('/authentication-login-register')}
                className="flex items-center w-full px-2 py-3 text-base font-medium text-text-primary hover:text-primary hover:bg-surface/50 rounded-md transition-colors duration-200"
              >
                <Icon name="LogOut" size={20} className="mr-3" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;