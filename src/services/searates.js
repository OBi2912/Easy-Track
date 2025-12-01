
/**
 * Tracks a parcel using mock data with simulated real-time updates and localStorage caching.
 * @param {string} trackingNumber - The tracking number.
 * @param {function} onUpdate - Callback function for real-time updates.
 * @returns {Promise<Object>} - The mock tracking data.
 */
export const trackParcel = async (trackingNumber, onUpdate) => {
  // Check localStorage for cached data first
  const cacheKey = `tracking_${trackingNumber}`;
  const cachedData = localStorage.getItem(cacheKey);

  if (cachedData) {
    // Return cached data immediately if available
    const parsedData = JSON.parse(cachedData);
    if (onUpdate) {
      onUpdate(parsedData);
    }
    return parsedData;
  }

  // Simulate initial API delay
  await new Promise(resolve => setTimeout(resolve, 200));

  // Define all events for the Honduras route
  const allEvents = [
    {
      date: '2025-11-28 08:30 AM',
      descriptionKey: 'packagePickedUp',
      description: 'Package picked up',
      location: 'La Ceiba, Atlántida, Honduras'
    },
    {
      date: '2025-11-28 02:15 PM',
      descriptionKey: 'departedFromOrigin',
      description: 'Departed from origin facility',
      location: 'La Ceiba Distribution Center, Honduras'
    },
    {
      date: '2025-11-29 09:45 AM',
      descriptionKey: 'inTransitToDestination',
      description: 'In transit to destination',
      location: 'San Pedro Sula Hub, Cortés, Honduras'
    },
    {
      date: '2025-11-30 11:20 AM',
      descriptionKey: 'arrivedAtDestination',
      description: 'Arrived at destination facility',
      location: 'Tegucigalpa Distribution Center, Francisco Morazán, Honduras'
    },
    {
      date: '2025-11-30 03:00 PM',
      descriptionKey: 'outForDelivery',
      description: 'Out for delivery',
      location: 'Tegucigalpa, Francisco Morazán, Honduras'
    }
  ];

  // If onUpdate callback is provided, simulate real-time updates
  if (onUpdate && trackingNumber === 'HN-2025-001') {
    // Start with first event
    let currentEvents = [allEvents[0]];

    onUpdate({
      status: 'success',
      message: 'Tracking information retrieved successfully',
      data: {
        container: trackingNumber,
        carrier: 'Transportes Catrachos Express',
        status: 'In Transit',
        events: currentEvents
      }
    });

    // Add events progressively with delays
    for (let i = 1; i < allEvents.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 150)); // 0.15 second delay between updates
      currentEvents = [...allEvents.slice(0, i + 1)];

      onUpdate({
        status: 'success',
        message: 'Tracking information retrieved successfully',
        data: {
          container: trackingNumber,
          carrier: 'Transportes Catrachos Express',
          status: i === allEvents.length - 1 ? 'Out for Delivery' : 'In Transit',
          events: currentEvents
        }
      });
    }
  }

  // Return final complete data
  const finalData = {
    status: 'success',
    message: 'Tracking information retrieved successfully',
    data: {
      container: trackingNumber,
      carrier: 'Transportes Catrachos Express',
      status: 'Out for Delivery',
      events: allEvents
    }
  };

  // Save to localStorage for future quick access
  localStorage.setItem(cacheKey, JSON.stringify(finalData));

  return finalData;
};
