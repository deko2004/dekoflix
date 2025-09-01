import React from 'react';

const AuthToggle = ({ isLogin, onToggle }) => {
  return (
    <div className="flex bg-surface rounded-lg p-1 mb-8">
      <button
        onClick={() => onToggle(true)}
        className={`flex-1 py-3 px-6 text-sm font-medium rounded-md transition-all duration-200 ${
          isLogin
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        Sign In
      </button>
      <button
        onClick={() => onToggle(false)}
        className={`flex-1 py-3 px-6 text-sm font-medium rounded-md transition-all duration-200 ${
          !isLogin
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        Create Account
      </button>
    </div>
  );
};

export default AuthToggle;