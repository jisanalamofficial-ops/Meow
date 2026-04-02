const axios = require('axios');

module.exports = async (req, res) => {
    const { uid } = req.query;

    if (!uid) {
        return res.status(400).json({ error: "UID missing" });
    }

    try {
        const response = await axios.post("https://shop2game.com/api/auth/player_id_login", {
            "app_id": 100067,
            "login_id": uid
        });

        if (response.data && response.data.nickname) {
            res.json({ success: true, nickname: response.data.nickname });
        } else {
            res.json({ success: false, msg: "Player not found" });
        }
    } catch (e) {
        res.status(500).json({ error: "Garena server error" });
    }
};