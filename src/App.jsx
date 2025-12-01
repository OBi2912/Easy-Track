import React, { useState, useEffect } from 'react';
import Logo from './components/Logo';
import TrackingForm from './components/TrackingForm';
import TrackingResult from './components/TrackingResult';
import Footer from './components/Footer';
import { useLanguage } from './context/LanguageContext';
import { trackParcel } from './services/searates';
import { saveTrackingData, getLastTrackingData, clearTrackingHistory } from './services/storage';
import './App.css';

function App() {
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { t } = useLanguage();

  // Load tracking data based on visit status
  useEffect(() => {
    const hasVisited = localStorage.getItem('easy_track_has_visited');

    if (!hasVisited) {
      // First visit - mark as visited and load any saved data
      localStorage.setItem('easy_track_has_visited', 'true');
      const lastData = getLastTrackingData();
      if (lastData && lastData.data) {
        setTrackingData(lastData.data);
      }
    } else {
      // Subsequent visits - clear saved data and show main form
      clearTrackingHistory();
      setTrackingData(null);
    }
  }, []);

  const handleTrack = async (number) => {
    setIsLoading(true);
    setError(null);
    setTrackingData(null);

    try {
      // Real-time update callback
      const handleUpdate = (data) => {
        setTrackingData(data);
      };

      // Call trackParcel with update callback for real-time simulation
      const data = await trackParcel(number, handleUpdate);
      setTrackingData(data);

      // Save to local storage
      saveTrackingData(number, data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-container">
          <Logo size={56} />
          <h1>{t('appName')}</h1>
        </div>
        <p>{t('tagline')}</p>
      </header>
      <main>
        {!trackingData ? (
          <TrackingForm onTrack={handleTrack} isLoading={isLoading} />
        ) : (
          <TrackingResult data={trackingData} onClear={() => setTrackingData(null)} />
        )}

        {error && <div className="error-message">{error}</div>}
      </main>
      <Footer />
    </div>
  );
}

export default App;
