import fetch from 'node-fetch';

const chatWithAI = async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ message: 'Message is required' });
    }

    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ message: 'Gemini API key is not configured' });
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: `You are ShopSmart AI, a helpful shopping assistant for the ShopSmart price comparison app. Answer this user query: ${message}` }]
                }]
            })
        });

        const data = await response.json();
        
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            const aiResponse = data.candidates[0].content.parts[0].text;
            res.json({ reply: aiResponse });
        } else {
            res.status(500).json({ message: 'Failed to generate response from Gemini API' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { chatWithAI };
