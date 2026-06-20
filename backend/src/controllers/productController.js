// Helper to generate random price within range
const getRandomPrice = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Helper to determine price range based on keywords
const getPriceRange = (query) => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('iphone')) return { min: 40000, max: 90000 };
    if (lowerQuery.includes('macbook')) return { min: 89000, max: 200000 };
    if (lowerQuery.includes('laptop')) return { min: 30000, max: 150000 };
    if (lowerQuery.includes('phone')) return { min: 10000, max: 100000 };
    if (lowerQuery.includes('headphone')) return { min: 2000, max: 30000 };
    if (lowerQuery.includes('shoes')) return { min: 1500, max: 8000 };
    if (lowerQuery.includes('watch')) return { min: 3000, max: 50000 };
    if (lowerQuery.includes('clothing') || lowerQuery.includes('shirt') || lowerQuery.includes('jeans')) {
        return { min: 300, max: 5000 };
    }

    // Default range
    return { min: 1000, max: 10000 };
};

// Platform multipliers
const platforms = [
    { name: 'Amazon', multiplier: 1.0, url: 'https://www.amazon.in/s?k=' },
    { name: 'Flipkart', multiplier: 0.95, url: 'https://www.flipkart.com/search?q=' },
    { name: 'eBay', multiplier: 1.05, url: 'https://www.ebay.com/sch/i.html?_nkw=' },
    { name: 'Meesho', multiplier: 0.75, url: 'https://www.meesho.com/search?q=' },
    { name: 'Myntra', multiplier: 0.85, url: 'https://www.myntra.com/' },
];

// @desc    Compare prices
// @route   GET /api/compare
// @access  Public
const comparePrices = (req, res) => {
    const { product } = req.query;

    if (!product) {
        return res.status(400).json({ message: 'Product query is required' });
    }

    const { min, max } = getPriceRange(product);
    const basePrice = getRandomPrice(min, max);

    const results = platforms.map(platform => {
        // Apply platform multiplier
        let priceValue = Math.floor(basePrice * platform.multiplier);

        // Random fluctuation
        const fluctuation = Math.floor(Math.random() * (priceValue * 0.05)); // 5% fluctuation
        priceValue = Math.random() > 0.5 ? priceValue + fluctuation : priceValue - fluctuation;

        // Discount logic
        let discount = null;
        let originalPrice = null;
        if (Math.random() > 0.5) {
            const discountPercent = Math.floor(Math.random() * 25) + 5; // 5-30%
            originalPrice = Math.floor(priceValue / (1 - discountPercent / 100));
            discount = `${discountPercent}% off`;
        }

        return {
            name: platform.name,
            priceValue: priceValue,
            price: `₹${priceValue.toLocaleString('en-IN')}`,
            originalPrice: originalPrice ? `₹${originalPrice.toLocaleString('en-IN')}` : null,
            discount: discount,
            url: `${platform.url}${encodeURIComponent(product)}`,
            error: null
        };
    });

    // Sort by price (lowest first)
    results.sort((a, b) => a.priceValue - b.priceValue);

    res.json(results);
};

export { comparePrices };
