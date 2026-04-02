const axios = require('axios');

export default async function handler(req, res) {
    // CORS Permission
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');

    const { uid } = req.query;

    if (!uid) {
        return res.status(400).json({ error: "UID provide karein" });
    }

    // Garena Official Top-up System ka endpoint (Singapore/India)
    // Ye direct Garena ka verification system hai
    const url = "https://shop2game.com/api/auth/player_id_login";

    const payload = {
        "app_id": 100067, // Free Fire App ID
        "login_id": uid
    };

    try {
        const response = await axios.post(url, payload, {
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
                'Referer': 'https://shop2game.com/app/100067/login'
            }
        });

        const data = response.data;

        // Agar Garena response deta hai
        if (data && data.nickname) {
            return res.status(200).json({
                success: true,
                source: "Garena Direct",
                data: {
                    uid: uid,
                    nickname: data.nickname,
                    region: "India/International"
                }
            });
        } else {
            return res.status(404).json({ 
                success: false, 
                message: "Player nahi mila ya UID galat hai." 
            });
        }

    } catch (error) {
        return res.status(500).json({ 
            success: false, 
            message: "Garena Server Busy hai ya API block ho rahi hai.",
            error: error.message 
        });
    }
}