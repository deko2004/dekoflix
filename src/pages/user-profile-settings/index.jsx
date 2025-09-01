import React, { useState, useEffect } from "react";
import Header from "../../components/ui/Header";
import ProfileHeader from "./components/ProfileHeader";
import SettingsNavigation from "./components/SettingsNavigation";
import AccountSettings from "./components/AccountSettings";
import ViewingPreferences from "./components/ViewingPreferences";
import ParentalControls from "./components/ParentalControls";
import SubscriptionManagement from "./components/SubscriptionManagement";
import NotificationSettings from "./components/NotificationSettings";
import ViewingHistory from "./components/ViewingHistory";
import avatar from "../../../public/assets/images/avatar1.jpg";
import tmdbApi, { getImageUrl } from "../../services/tmdbApi";

const UserProfileSettings = () => {
  const [activeTab, setActiveTab] = useState("account");
  const [isMobile, setIsMobile] = useState(false);

  // Mock user data
  const [user, setUser] = useState({
    id: 1,
    name: "Hamoudi Brh",
    email: "Hamoudi.Brh@email.com",
    avatar: avatar,
    membershipStatus: "Premium",
    memberSince: "January 2020",
  });

  // Mock viewing preferences
  const [viewingPreferences, setViewingPreferences] = useState({
    language: "en",
    videoQuality: "auto",
    autoplayNext: true,
    autoplayPreviews: false,
    skipIntro: true,
  });

  // Mock parental controls
  const [parentalControls, setParentalControls] = useState({
    hasPin: true,
    maturityLevel: "all",
    blockExplicit: false,
    blockViolence: false,
    safeSearch: true,
  });

  // Mock subscription data
  const [subscription, setSubscription] = useState({
    plan: "premium",
    planName: "Premium",
    price: "$17.99",
    status: "active",
    nextBilling: "December 15, 2024",
    paymentMethod: {
      type: "visa",
      last4: "4242",
      expiry: "12/26",
    },
  });

  // Mock notification settings
  const [notifications, setNotifications] = useState({
    newReleases: true,
    recommendations: true,
    watchlistUpdates: false,
    accountUpdates: true,
    newEpisodes: true,
    downloadComplete: true,
    reminders: false,
    socialActivity: false,
    promotions: false,
    surveys: false,
    newsletter: true,
    partnerOffers: false,
    frequency: "weekly",
    quietHours: true,
    quietStart: "22:00",
    quietEnd: "08:00",
  });

  // Fetch viewing history from TMDB API
  const [viewingHistory, setViewingHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setHistoryLoading(true);
      setHistoryError(null);
      try {
        // Example: Fetch user's rated movies as viewing history
        // Replace 'account_id' and 'session_id' with real values if you have authentication
        // For demo, we'll use popular movies as fake history
        const res = await tmdbApi.movies.getPopular(1);
        const results = res.data.results.slice(0, 5);
        const mapped = results.map((item, idx) => ({
          id: item.id,
          title: item.title || item.name,
          poster: getImageUrl(item.poster_path, "medium", "poster"),
          genre:
            Array.isArray(item.genre_ids) && item.genre_ids.length > 0
              ? item.genre_ids[0]
              : "Unknown",
          year: item.release_date
            ? new Date(item.release_date).getFullYear()
            : "N/A",
          watchedAt: new Date(Date.now() - idx * 86400000)
            .toISOString()
            .split("T")[0],
          progress: Math.floor(Math.random() * 100),
          duration: item.runtime ? `${item.runtime} min` : "45 min",
          watchTime: Math.floor(Math.random() * 60).toString(),
          completed: Math.random() > 0.5,
        }));
        setViewingHistory(mapped);
      } catch (err) {
        setHistoryError("Failed to load viewing history");
      } finally {
        setHistoryLoading(false);
      }
    };
    fetchHistory();
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  const handlePreferencesUpdate = (updatedPreferences) => {
    setViewingPreferences(updatedPreferences);
  };

  const handleControlsUpdate = (updatedControls) => {
    setParentalControls(updatedControls);
  };

  const handleSubscriptionUpdate = (updatedSubscription) => {
    setSubscription(updatedSubscription);
  };

  const handleNotificationsUpdate = (updatedNotifications) => {
    setNotifications(updatedNotifications);
  };

  const handleHistoryUpdate = (updatedHistory) => {
    setViewingHistory(updatedHistory);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "account":
        return (
          <AccountSettings user={user} onUserUpdate={handleProfileUpdate} />
        );
      case "viewing":
        return (
          <ViewingPreferences
            preferences={viewingPreferences}
            onPreferencesUpdate={handlePreferencesUpdate}
          />
        );
      case "parental":
        return (
          <ParentalControls
            controls={parentalControls}
            onControlsUpdate={handleControlsUpdate}
          />
        );
      case "subscription":
        return (
          <SubscriptionManagement
            subscription={subscription}
            onSubscriptionUpdate={handleSubscriptionUpdate}
          />
        );
      case "notifications":
        return (
          <NotificationSettings
            notifications={notifications}
            onNotificationsUpdate={handleNotificationsUpdate}
          />
        );
      case "privacy":
        return historyLoading ? (
          <div className="p-8 text-center text-text-secondary">
            Loading viewing history...
          </div>
        ) : historyError ? (
          <div className="p-8 text-center text-error">{historyError}</div>
        ) : (
          <ViewingHistory
            history={viewingHistory}
            onHistoryUpdate={setViewingHistory}
          />
        );
      default:
        return (
          <AccountSettings user={user} onUserUpdate={handleProfileUpdate} />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-2">
              Profile & Settings
            </h1>
            <p className="text-text-secondary">
              Manage your account, preferences, and viewing experience
            </p>
          </div>

          {/* Profile Header */}
          <ProfileHeader user={user} onProfileUpdate={handleProfileUpdate} />

          {/* Settings Navigation */}
          <SettingsNavigation
            activeTab={activeTab}
            onTabChange={setActiveTab}
            isMobile={isMobile}
          />

          {/* Tab Content */}
          <div className="transition-all duration-300 ease-in-out">
            {renderTabContent()}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-border mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-text-secondary text-sm">
              © {new Date().getFullYear()} Netflix Clone. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserProfileSettings;
