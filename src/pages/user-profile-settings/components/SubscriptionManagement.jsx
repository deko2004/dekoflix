import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionManagement = ({ subscription, onSubscriptionUpdate }) => {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$8.99',
      features: ['720p HD quality', '1 screen at a time', 'Unlimited movies & TV shows'],
      color: 'text-text-secondary'
    },
    {
      id: 'standard',
      name: 'Standard',
      price: '$13.99',
      features: ['1080p HD quality', '2 screens at a time', 'Unlimited movies & TV shows', 'Download on 2 devices'],
      color: 'text-primary'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$17.99',
      features: ['4K Ultra HD quality', '4 screens at a time', 'Unlimited movies & TV shows', 'Download on 4 devices', 'Netflix spatial audio'],
      color: 'text-accent'
    }
  ];

  const handlePlanChange = (planId) => {
    const newPlan = plans.find(p => p.id === planId);
    onSubscriptionUpdate({
      ...subscription,
      plan: planId,
      planName: newPlan.name,
      price: newPlan.price
    });
  };

  const handleCancelSubscription = () => {
    onSubscriptionUpdate({
      ...subscription,
      status: 'cancelled',
      cancelDate: new Date().toLocaleDateString()
    });
    setShowCancelConfirm(false);
  };

  return (
    <div className="space-y-6">
      {/* Current Subscription */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="CreditCard" size={20} className="mr-2" />
          Current Subscription
        </h3>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xl font-bold text-text-primary">{subscription.planName}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                subscription.status === 'active' ?'bg-accent/20 text-accent' :'bg-warning/20 text-warning'
              }`}>
                {subscription.status}
              </span>
            </div>
            <p className="text-text-secondary">
              {subscription.price}/month • Next billing: {subscription.nextBilling}
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" iconName="Receipt">
              View Billing History
            </Button>
            <Button variant="outline" iconName="Download">
              Download Invoice
            </Button>
          </div>
        </div>
      </div>

      {/* Plan Selection */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Package" size={20} className="mr-2" />
          Change Plan
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-6 rounded-lg border transition-all cursor-pointer ${
                subscription.plan === plan.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-border-hover'
              }`}
              onClick={() => handlePlanChange(plan.id)}
            >
              {subscription.plan === plan.id && (
                <div className="absolute top-4 right-4">
                  <Icon name="Check" size={20} className="text-primary" />
                </div>
              )}
              <div className="mb-4">
                <h4 className={`text-lg font-semibold ${plan.color}`}>{plan.name}</h4>
                <p className="text-2xl font-bold text-text-primary">{plan.price}</p>
                <p className="text-sm text-text-secondary">per month</p>
              </div>
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start text-sm text-text-secondary">
                    <Icon name="Check" size={16} className="mr-2 mt-0.5 text-accent flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary flex items-center">
            <Icon name="CreditCard" size={20} className="mr-2" />
            Payment Method
          </h3>
          <Button variant="outline" size="sm" iconName="Edit2">
            Update
          </Button>
        </div>
        <div className="flex items-center space-x-4">
          <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
            <Icon name="CreditCard" size={16} color="white" />
          </div>
          <div>
            <p className="font-medium text-text-primary">•••• •••• •••• {subscription.paymentMethod.last4}</p>
            <p className="text-sm text-text-secondary">Expires {subscription.paymentMethod.expiry}</p>
          </div>
        </div>
      </div>

      {/* Subscription Actions */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Settings" size={20} className="mr-2" />
          Subscription Actions
        </h3>
        <div className="space-y-3">
          <Button variant="outline" fullWidth className="justify-start" iconName="Pause">
            Pause Subscription
          </Button>
          <Button variant="outline" fullWidth className="justify-start" iconName="Gift">
            Gift Subscription
          </Button>
          {!showCancelConfirm ? (
            <Button 
              variant="danger" 
              fullWidth 
              className="justify-start" 
              iconName="X"
              onClick={() => setShowCancelConfirm(true)}
            >
              Cancel Subscription
            </Button>
          ) : (
            <div className="bg-error/10 border border-error/20 rounded-lg p-4">
              <p className="text-text-primary mb-3">
                Are you sure you want to cancel your subscription? You'll lose access to all content at the end of your billing period.
              </p>
              <div className="flex space-x-2">
                <Button variant="danger" onClick={handleCancelSubscription}>
                  Yes, Cancel
                </Button>
                <Button variant="ghost" onClick={() => setShowCancelConfirm(false)}>
                  Keep Subscription
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionManagement;