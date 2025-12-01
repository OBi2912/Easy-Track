import React, { useState } from 'react';
import { Package, Truck, MapPin, Calendar, Clock, RefreshCw, CheckCircle, Info } from 'lucide-react';
import ProgressBar from './ProgressBar';
import StatsCard from './StatsCard';
import Modal from './Modal';
import { useLanguage } from '../context/LanguageContext';

const TrackingResult = ({ data, onClear }) => {
    const { t } = useLanguage();
    const [activeModal, setActiveModal] = useState(null); // 'status', 'days', or 'locations'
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
                <div onClick={() => setActiveModal('status')} className="clickable-stats-card">
                    <StatsCard
                        icon={Package}
                        label={t('status')}
                        value={data.status || 'Unknown'}
                        color="primary"
                    />
                    <div className="card-click-indicator">
                        <Info size={14} />
                    </div>
                </div>
                <div onClick={() => setActiveModal('days')} className="clickable-stats-card">
                    <StatsCard
                        icon={Clock}
                        label={t('daysInTransit')}
                        value={daysInTransit}
                        color="secondary"
                    />
                    <div className="card-click-indicator">
                        <Info size={14} />
                    </div>
                </div>
                <div onClick={() => setActiveModal('locations')} className="clickable-stats-card">
                    <StatsCard
                        icon={MapPin}
                        label={t('locations')}
                        value={eventCount}
                        color="tertiary"
                    />
                    <div className="card-click-indicator">
                        <Info size={14} />
                    </div>
                </div>
            </div>

            {/* Status Modal */}
            <Modal
                isOpen={activeModal === 'status'}
                onClose={() => setActiveModal(null)}
                title={t('status')}
            >
                <div className="modal-stats-content">
                    <div className="status-detail">
                        <Package size={32} className="status-icon-large" />
                        <h4>{data.status || 'Unknown'}</h4>
                        <p>{t('currentStatus')}</p>
                    </div>
                </div>
            </Modal>

            {/* Days in Transit Modal */}
            <Modal
                isOpen={activeModal === 'days'}
                onClose={() => setActiveModal(null)}
                title={t('daysInTransit')}
            >
                <div className="modal-stats-content">
                    <div className="status-detail">
                        <Clock size={32} className="status-icon-large" />
                        <h4>{daysInTransit} {t('days')}</h4>
                        <p>{t('timeInTransit')}</p>
                    </div>
                </div>
            </Modal>

            {/* Locations Modal */}
            <Modal
                isOpen={activeModal === 'locations'}
                onClose={() => setActiveModal(null)}
                title={t('locations')}
            >
                <div className="modal-stats-content">
                    <div className="status-detail">
                        <MapPin size={32} className="status-icon-large" />
                        <h4>{eventCount} {t('stops')}</h4>
                        <p>{t('totalLocations')}</p>
                    </div>
                    {data.data?.events && (
                        <div className="locations-list">
                            <h5>{t('locationHistory')}</h5>
                            <div className="locations-timeline">
                                {data.data.events.map((event, index) => (
                                    <div key={index} className="location-item">
                                        <div className="location-marker"></div>
                                        <div className="location-content">
                                            <span className="location-name">{event.location}</span>
                                            <span className="location-date">{event.date}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </Modal>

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
