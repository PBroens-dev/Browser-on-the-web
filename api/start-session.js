import fetch from 'node-fetch';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const HYPERBEAM_API_KEY = process.env.HYPERBEAM_API_KEY;

    if (!HYPERBEAM_API_KEY) {
        return res.status(500).json({ error: 'HYPERBEAM_API_KEY environment variable is missing on Vercel.' });
    }

    try {
        const response = await fetch('https://engine.hyperbeam.com/v0/vm', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${HYPERBEAM_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                start_url: 'https://google.com'
            })
        });

        const responseText = await response.text();
        let data;

        try {
            data = JSON.parse(responseText);
        } catch {
            console.error('Hyperbeam returned non-JSON:', {
                status: response.status,
                body: responseText.slice(0, 1000)
            });

            return res.status(502).json({
                error: `Hyperbeam returned a non-JSON response (HTTP ${response.status}).`
            });
        }

        if (!response.ok) {
            console.error('Hyperbeam API Error Details:', {
                status: response.status,
                data
            });

            return res.status(response.status).json({
                error: data.message || data.error || `Hyperbeam rejected the request (HTTP ${response.status}).`
            });
        }

        if (!data.embed_url) {
            console.error('Hyperbeam response missing embed_url:', data);
            return res.status(502).json({ error: 'Hyperbeam returned no embed URL.' });
        }

        return res.status(200).json({
            embed_url: data.embed_url,
            session_id: data.session_id
        });
    } catch (error) {
        console.error('Vercel Serverless Function Crash:', error);
        return res.status(502).json({
            error: 'Failed to connect to Hyperbeam: ' + error.message
        });
    }
}
