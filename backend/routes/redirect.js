const express = require('express');
const router = express.Router();
const QRCodeModel = require('../models/QRCode');
const bcrypt = require('bcryptjs');
const path = require('path');

router.get('/r/:shortId', async (req, res) => {
    try {
        const qr = await QRCodeModel.findOne({ shortId: req.params.shortId });
        if (!qr || !qr.isActive) {
            return res.status(404).send('<h2>QR Code not found or inactive</h2>');
        }

        if (qr.expiresAt && new Date() > qr.expiresAt) {
            return res.status(403).send('<h2>This QR Code has expired.</h2>');
        }

        if (qr.password) {
            return res.redirect(`${req.protocol}://${req.hostname}:5173/unlock/${qr.shortId}`);
        }

        await processVisit(qr);
        handleRedirect(res, qr);

    } catch (e) {
        console.log("redirect err", e);
        res.status(500).send('Server Error');
    }
});

router.post('/api/qr/unlock/:shortId', async (req, res) => {
    try {
        const { password } = req.body;
        const qr = await QRCodeModel.findOne({ shortId: req.params.shortId });
        if (!qr || !qr.isActive) return res.status(404).json({ error: 'Not found' });

        if (qr.expiresAt && new Date() > qr.expiresAt) {
            return res.status(403).json({ error: 'Expired' });
        }

        const isMatch = await bcrypt.compare(password, qr.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Incorrect password' });
        }

        await processVisit(qr);

        res.json({ success: true, type: qr.type, destinationUrl: qr.destinationUrl, content: qr.content });
    } catch (err) {
        console.log("unlock error:", err);
        res.status(500).json({ error: 'Server Error' });
    }
});

async function processVisit(qr) {
    qr.scans += 1;
    if (qr.oneTime) {
        qr.isActive = false;
    }
    await qr.save();
}

function handleRedirect(res, qr) {
    if (qr.type === 'url') {
        return res.redirect(qr.destinationUrl || qr.content.url);
    } else if (qr.type === 'email') {
        return res.redirect(`mailto:${qr.content.email}?subject=${qr.content.subject || ''}&body=${qr.content.body || ''}`);
    } else if (qr.type === 'phone') {
        return res.redirect(`tel:${qr.content.phone}`);
    } else if (qr.type === 'text') {
        return res.send(`<div style="font-family: sans-serif; padding: 20px; display: flex; justify-content:center; align-items:center; height: 100vh;">
      <div style="background:#f4f4f4; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); max-width: 500px; width:100%; word-wrap: break-word;">
        <h2>Text Content</h2>
        <p style="font-size: 18px; white-space: pre-wrap;">${qr.content.text}</p>
      </div>
    </div>`);
    } else if (qr.type === 'vcard') {
        const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${qr.content.name}\nTEL:${qr.content.phone}\nEMAIL:${qr.content.email}\nEND:VCARD`;
        res.set('Content-Type', 'text/vcard');
        res.set('Content-Disposition', 'attachment; filename="contact.vcard"');
        return res.send(vcard);
    } else if (qr.type === 'wifi') {
        return res.send(`<div style="font-family: sans-serif; padding: 20px; display: flex; justify-content:center; align-items:center; height: 100vh;">
      <div style="background:#f4f4f4; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); max-width: 400px; width:100%;">
        <h2>WiFi Network</h2>
        <p><strong>SSID:</strong> ${qr.content.ssid}</p>
        <p><strong>Password:</strong> ${qr.content.password}</p>
        <p><strong>Type:</strong> ${qr.content.encryption}</p>
      </div>
    </div>`);
    } else {
        return res.send('<h2>Invalid QR Type</h2>');
    }
}

module.exports = router;
