import Alert from '../models/Alert.js';

const checkPriceDrops = async () => {
    console.log('Running price drop check...');

    try {
        const alerts = await Alert.find({});

        for (const alert of alerts) {
            // Mock price check logic (same as frontend/controller)
            // In a real app, this would scrape the URL

            // Simulate random price fluctuation
            const fluctuation = Math.floor(Math.random() * (alert.currentPrice * 0.1)); // 10% fluctuation
            const newPrice = Math.random() > 0.5 ? alert.currentPrice - fluctuation : alert.currentPrice + fluctuation;

            if (newPrice < alert.targetPrice) {
                console.log(`ALERT TRIGGERED for ${alert.name}: Price dropped to ₹${newPrice} (Target: ₹${alert.targetPrice})`);

                // Here you would send an email or notification
                // For now, we just log it
            }
        }
    } catch (error) {
        console.error('Error checking price drops:', error);
    }
};

const startAlertScheduler = () => {
    // Run every 1 minute for demonstration
    setInterval(checkPriceDrops, 60000);
};

export default startAlertScheduler;
