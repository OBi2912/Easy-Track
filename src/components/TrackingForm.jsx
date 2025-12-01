import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const TrackingForm = ({ onTrack, isLoading }) => {
    const [trackingNumber, setTrackingNumber] = useState('');
    const { t } = useLanguage();

    const handleSubmit = (e) => {
        e.preventDefault();
        onTrack(trackingNumber);
    };

    return (
        <form className="tracking-form" onSubmit={handleSubmit}>
            <div className="input-group">
                <label htmlFor="trackingNumber">{t('trackingLabel')}</label>
                <div className="input-wrapper">
                    <Search className="input-icon" size={20} />
                    <input
                        type="text"
                        id="trackingNumber"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        placeholder={t('trackingPlaceholder')}
                        required
                    />
                </div>
            </div>
            <button type="submit" disabled={isLoading} className="track-button">
                {isLoading ? t('tracking') : t('trackButton')}
            </button>
        </form>
    );
};

export default TrackingForm;
