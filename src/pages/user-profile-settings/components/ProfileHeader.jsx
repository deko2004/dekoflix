import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ user, onProfileUpdate }) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(user.name);

  const handleNameSave = () => {
    onProfileUpdate({ ...user, name: editedName });
    setIsEditingName(false);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onProfileUpdate({ ...user, avatar: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6 mb-6 border border-border">
      <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
        {/* Profile Avatar */}
        <div className="relative group">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-primary">
            <Image
              src={user.avatar}
              alt={`${user.name}'s profile`}
              className="w-full h-full object-cover"
            />
          </div>
          <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
            <Icon name="Camera" size={24} color="white" />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Profile Info */}
        <div className="flex-1 text-center sm:text-left">
          <div className="mb-2">
            {isEditingName ? (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="bg-background border border-border rounded px-3 py-1 text-text-primary text-xl font-semibold"
                  autoFocus
                />
                <Button
                  variant="success"
                  size="sm"
                  onClick={handleNameSave}
                  iconName="Check"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsEditingName(false);
                    setEditedName(user.name);
                  }}
                  iconName="X"
                />
              </div>
            ) : (
              <div className="flex items-center justify-center sm:justify-start space-x-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">{user.name}</h1>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditingName(true)}
                  iconName="Edit2"
                />
              </div>
            )}
          </div>
          
          <p className="text-text-secondary mb-2">{user.email}</p>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${user.membershipStatus === 'Premium' ? 'bg-accent' : 'bg-warning'}`}></div>
              <span className="text-sm font-medium text-text-primary">{user.membershipStatus} Member</span>
            </div>
            <div className="text-sm text-text-secondary">
              Member since {user.memberSince}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;