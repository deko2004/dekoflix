import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AccountSettings = ({ user, onUserUpdate }) => {
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [editedEmail, setEditedEmail] = useState(user.email);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleEmailSave = () => {
    onUserUpdate({ ...user, email: editedEmail });
    setIsEditingEmail(false);
  };

  const handlePasswordChange = () => {
    if (passwordData.new === passwordData.confirm && passwordData.current) {
      // Mock password change
      setIsChangingPassword(false);
      setPasswordData({ current: '', new: '', confirm: '' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Email Settings */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary flex items-center">
            <Icon name="Mail" size={20} className="mr-2" />
            Email Address
          </h3>
          {!isEditingEmail && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditingEmail(true)}
              iconName="Edit2"
            >
              Edit
            </Button>
          )}
        </div>
        
        {isEditingEmail ? (
          <div className="space-y-4">
            <Input
              type="email"
              value={editedEmail}
              onChange={(e) => setEditedEmail(e.target.value)}
              placeholder="Enter new email address"
              className="w-full"
            />
            <div className="flex space-x-2">
              <Button variant="primary" onClick={handleEmailSave}>
                Save Changes
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setIsEditingEmail(false);
                  setEditedEmail(user.email);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-text-secondary">{user.email}</p>
        )}
      </div>

      {/* Password Settings */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary flex items-center">
            <Icon name="Lock" size={20} className="mr-2" />
            Password
          </h3>
          {!isChangingPassword && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsChangingPassword(true)}
              iconName="Key"
            >
              Change Password
            </Button>
          )}
        </div>
        
        {isChangingPassword ? (
          <div className="space-y-4">
            <Input
              type="password"
              placeholder="Current password"
              value={passwordData.current}
              onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
              className="w-full"
            />
            <Input
              type="password"
              placeholder="New password"
              value={passwordData.new}
              onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
              className="w-full"
            />
            <Input
              type="password"
              placeholder="Confirm new password"
              value={passwordData.confirm}
              onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
              className="w-full"
            />
            <div className="flex space-x-2">
              <Button variant="primary" onClick={handlePasswordChange}>
                Update Password
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setIsChangingPassword(false);
                  setPasswordData({ current: '', new: '', confirm: '' });
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-text-secondary">••••••••••••</p>
        )}
      </div>

      {/* Account Actions */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Settings" size={20} className="mr-2" />
          Account Actions
        </h3>
        <div className="space-y-3">
          <Button variant="outline" fullWidth className="justify-start" iconName="Download">
            Download Your Data
          </Button>
          <Button variant="outline" fullWidth className="justify-start" iconName="UserX">
            Deactivate Account
          </Button>
          <Button variant="danger" fullWidth className="justify-start" iconName="Trash2">
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;