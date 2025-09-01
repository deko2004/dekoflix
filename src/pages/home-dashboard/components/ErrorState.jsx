import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ErrorState = ({ onRetry }) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Error Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 mx-auto bg-error/20 rounded-full flex items-center justify-center">
            <Icon name="AlertTriangle" size={40} className="text-error" />
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-4">
          Something went wrong
        </h1>
        <p className="text-text-secondary mb-8 leading-relaxed">
          We're having trouble loading your content right now. Please check your internet connection and try again.
        </p>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            iconName="RefreshCw"
            iconPosition="left"
            onClick={onRetry}
            className="w-full"
          >
            Try Again
          </Button>
          <Button
            variant="ghost"
            size="md"
            iconName="Home"
            iconPosition="left"
            onClick={() => window.location.reload()}
            className="w-full text-text-secondary hover:text-white"
          >
            Reload Page
          </Button>
        </div>

        {/* Help Text */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-sm text-text-secondary">
            Still having issues? Check our{' '}
            <button className="text-primary hover:underline">
              help center
            </button>{' '}
            or{' '}
            <button className="text-primary hover:underline">
              contact support
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ErrorState;