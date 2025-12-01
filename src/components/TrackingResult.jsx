import React from 'react';
import { Package, Truck, MapPin, Calendar, Clock, RefreshCw, CheckCircle } from 'lucide-react';
import ProgressBar from './ProgressBar';
import StatsCard from './StatsCard';
import { useLanguage } from '../context/LanguageContext';

const TrackingResult = ({ data, onClear }) => {
    const { t } = useLanguage();
    if (!data) return null;

    const eventCount = data.data?.events?.length || 0;
    const daysInTransit = eventCount > 0 ? Math.floor(Math.random() * 5) + 1 : 0;

    return (
        <div className="tracking-result">
            <div className="result-header">
                <h2>{t('trackingInfo')}</h2>
                <button onClick={onClear} className="clear-button">
                    <RefreshCw size={16} />
                    <span>{t('trackAnother')}</span>
                </button>
            </div>

            <ProgressBar status={data.status} />

            <div className="stats-grid">
                <StatsCard
                    icon={Package}
                    label={t('status')}
                    value={data.status || 'Unknown'}
                    color="primary"
                />
                <StatsCard
                    icon={Clock}
                    label={t('daysInTransit')}
                    value={daysInTransit}
                    color="secondary"
                />
                <StatsCard
                    icon={MapPin}
                    label={t('locations')}
                    value={eventCount}
                    color="tertiary"
                />
            </div>

            <div className="result-card">
                <div className="status-header">
                    <div className="status-label-group">
                        <Package size={20} className="status-icon" />
                        <span className="label">{t('packageDetails')}</span>
                    </div>
                </div>

                {data.message && <p className="message">{data.message}</p>}

                {data.data && (
                    <div className="details">
                        <div className="info-grid">
                            {data.data.container && (
                                <div className="info-item">
                                    <span className="info-label">{t('container')}</span>
                                    <div className="info-value-wrapper">
                                        <Package size={16} className="info-icon" />
                                        <span className="info-value">{data.data.container}</span>
                                    </div>
                                </div>
                            )}
                            {data.data.carrier && (
                                <div className="info-item">
                                    <span className="info-label">{t('carrier')}</span>
                                    <div className="info-value-wrapper">
                                        <Truck size={16} className="info-icon" />
                                        <span className="info-value">{data.data.carrier}</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {data.data.events && data.data.events.length > 0 && (
                            <div className="events-timeline">
                                <h3>{t('shipmentHistory')}</h3>
                                <div className="timeline">
                                    {data.data.events.map((event, index) => (
                                        <div key={index} className="timeline-item">
                                            <div className="timeline-marker"></div>
                                            <div className="timeline-content">
                                                <div className="event-date">
                                                    <Calendar size={14} />
                                                    <span>{event.date}</span>
                                                </div>
                                                <div className="event-description">
                                                    {event.descriptionKey ? t(event.descriptionKey) : event.description}
                                                </div>
                                                <div className="event-location">
                                                    <MapPin size={14} />
                                                    <span>{event.location}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrackingResult;
