import Alert from '../models/Alert.js';

// @desc    Get user alerts
// @route   GET /alerts
// @access  Private
const getAlerts = async (req, res) => {
    try {
        const alerts = await Alert.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(alerts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add price alert
// @route   POST /alerts/add
// @access  Private
const addAlert = async (req, res) => {
    const { name, store, targetPrice, currentPrice, url } = req.body;

    try {
        const alert = new Alert({
            userId: req.user._id,
            name,
            store,
            targetPrice,
            currentPrice,
            url
        });

        const createdAlert = await alert.save();
        res.status(201).json(createdAlert);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove alert
// @route   DELETE /alerts/:id
// @access  Private
const removeAlert = async (req, res) => {
    try {
        const alert = await Alert.findById(req.params.id);

        if (alert) {
            if (alert.userId.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            await alert.deleteOne();
            res.json({ message: 'Alert removed' });
        } else {
            res.status(404).json({ message: 'Alert not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getAlerts, addAlert, removeAlert };
