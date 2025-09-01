import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Breadcrumb = ({ movie }) => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: 'Home', path: '/home-dashboard' },
    { label: 'Movies', path: '/home-dashboard' },
    { label: movie.title, path: null }
  ];

  const handleNavigation = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <div className="bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <nav className="flex items-center space-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <Icon name="ChevronRight" size={16} className="text-text-secondary" />
              )}
              {item.path ? (
                <button
                  onClick={() => handleNavigation(item.path)}
                  className="text-text-secondary hover:text-primary transition-colors duration-200 truncate max-w-32 sm:max-w-none"
                >
                  {item.label}
                </button>
              ) : (
                <span className="text-text-primary font-medium truncate max-w-32 sm:max-w-none">
                  {item.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;