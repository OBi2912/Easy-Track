import React from 'react';
import { Package, Truck, MapPin, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ProgressBar = ({ status }) => {
    const { t } = useLanguage();

    const stages = [
        { id: 1, label: t('pickedUp'), icon: Package },
        { id: 2, label: t('inTransit'), icon: Truck },
        { id: 3, label: t('arrived'), icon: MapPin },
        { id: 4, label: t('delivered'), icon: CheckCircle }
    ];

    const getProgress = () => {
        const statusLower = status?.toLowerCase() || '';
        if (statusLower.includes('delivered')) return 100;
        if (statusLower.includes('out for delivery')) return 90; // More granular
        if (statusLower.includes('arrived')) return 75;
        if (statusLower.includes('in transit') || statusLower.includes('transit')) return 50;
        if (statusLower.includes('departed')) return 35; // Added intermediate stage
        if (statusLower.includes('picked')) return 25;
        return 0;
    };

    const getCurrentStage = () => {
        const progress = getProgress();
        if (progress >= 100) return 4;
        if (progress >= 75) return 3;
        if (progress >= 50) return 2;
        if (progress >= 25) return 1;
        return 0;
    };

    const [animatedProgress, setAnimatedProgress] = React.useState(0);

    React.useEffect(() => {
        const duration = 400; // Faster animation: 400ms instead of 1500ms
        const start = animatedProgress; // Start from current position for smoother transitions
        const end = getProgress();
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const t = Math.min(elapsed / duration, 1);
            // Ease out cubic function for smooth deceleration
            const ease = 1 - Math.pow(1 - t, 3);

            setAnimatedProgress(start + (end - start) * ease);

            if (t < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [status]); // Re-run if status changes

    const getStageFromProgress = (p) => {
        if (p >= 100) return 4;
        if (p >= 75) return 3;
        if (p >= 50) return 2;
        if (p >= 25) return 1;
        return 0;
    };

    const currentStage = getStageFromProgress(animatedProgress);

    return (
        <div className="progress-bar-container">
            <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${animatedProgress}%` }}></div>
            </div>
            <div className="progress-stages">
                {stages.map((stage) => {
                    const Icon = stage.icon;
                    const isActive = stage.id <= currentStage;
                    const isCurrent = stage.id === currentStage;

                    return (
                        <div
                            key={stage.id}
                            className={`progress-stage ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}
                        >
                            <div className="progress-stage-icon">
                                <Icon size={20} />
                            </div>
                            <div className="progress-stage-label">{stage.label}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProgressBar;
