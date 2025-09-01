import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ViewingHistory = ({ history, onHistoryUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const filteredHistory = history.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRemoveItem = (itemId) => {
    const updatedHistory = history.filter(item => item.id !== itemId);
    onHistoryUpdate(updatedHistory);
  };

  const handleClearAll = () => {
    onHistoryUpdate([]);
    setShowClearConfirm(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  return (
    <div className="space-y-6">
      {/* Search and Actions */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h3 className="text-lg font-semibold text-text-primary flex items-center">
            <Icon name="History" size={20} className="mr-2" />
            Viewing History ({history.length} items)
          </h3>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <div className="relative">
              <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                placeholder="Search history..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none"
              />
            </div>
            {!showClearConfirm ? (
              <Button
                variant="danger"
                size="sm"
                onClick={() => setShowClearConfirm(true)}
                iconName="Trash2"
              >
                Clear All
              </Button>
            ) : (
              <div className="flex space-x-2">
                <Button variant="danger" size="sm" onClick={handleClearAll}>
                  Confirm
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowClearConfirm(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        {filteredHistory.length === 0 ? (
          <div className="p-12 text-center">
            <Icon name="History" size={48} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">
              {searchTerm ? 'No matching items found' : 'No viewing history'}
            </h3>
            <p className="text-text-secondary">
              {searchTerm ? 'Try adjusting your search terms' : 'Start watching to see your history here'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredHistory.map((item) => (
              <div key={item.id} className="p-4 hover:bg-background/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-24 sm:w-20 sm:h-28 flex-shrink-0 rounded overflow-hidden">
                    <Image
                      src={item.poster}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-text-primary truncate">{item.title}</h4>
                    <p className="text-sm text-text-secondary mb-1">{item.genre} • {item.year}</p>
                    <p className="text-sm text-text-secondary mb-2">Watched {formatDate(item.watchedAt)}</p>
                    
                    {/* Progress Bar */}
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex-1 bg-border rounded-full h-1">
                        <div
                          className="bg-primary h-1 rounded-full transition-all"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-text-secondary">{item.progress}%</span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-text-secondary">
                        {item.duration} • {item.watchTime} watched
                      </span>
                      {item.completed && (
                        <span className="flex items-center text-accent">
                          <Icon name="Check" size={14} className="mr-1" />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Play"
                      className="whitespace-nowrap"
                    >
                      Continue
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="X"
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-text-secondary hover:text-error"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* History Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface rounded-lg p-4 border border-border text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {history.reduce((total, item) => total + parseInt(item.watchTime), 0)}h
          </div>
          <div className="text-sm text-text-secondary">Total Watch Time</div>
        </div>
        <div className="bg-surface rounded-lg p-4 border border-border text-center">
          <div className="text-2xl font-bold text-accent mb-1">
            {history.filter(item => item.completed).length}
          </div>
          <div className="text-sm text-text-secondary">Completed</div>
        </div>
        <div className="bg-surface rounded-lg p-4 border border-border text-center">
          <div className="text-2xl font-bold text-warning mb-1">
            {history.filter(item => !item.completed).length}
          </div>
          <div className="text-sm text-text-secondary">In Progress</div>
        </div>
      </div>
    </div>
  );
};

export default ViewingHistory;