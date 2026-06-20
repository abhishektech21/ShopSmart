import Wishlist from '../models/Wishlist.js';

// @desc    Get user wishlist
// @route   GET /wishlist
// @access  Private
const getWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(wishlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add to wishlist
// @route   POST /wishlist/add
// @access  Private
const addToWishlist = async (req, res) => {
    const { name, store, price, url } = req.body;

    try {
        const wishlistItem = new Wishlist({
            userId: req.user._id,
            name,
            store,
            price,
            url
        });

        const createdItem = await wishlistItem.save();
        res.status(201).json(createdItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove from wishlist
// @route   DELETE /wishlist/:id
// @access  Private
const removeFromWishlist = async (req, res) => {
    try {
        const item = await Wishlist.findById(req.params.id);

        if (item) {
            if (item.userId.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            await item.deleteOne();
            res.json({ message: 'Item removed' });
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getWishlist, addToWishlist, removeFromWishlist };
