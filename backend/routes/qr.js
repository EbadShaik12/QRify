const express = require('express');
const router = express.Router();
const QRCodeModel = require('../models/QRCode');
const auth = require('../middleware/auth');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

router.post('/create', auth, async (req, res) => {
    try {
        const { name, type, content, destinationUrl, expiresAt, password, oneTime } = req.body;

        const shortId = crypto.randomBytes(4).toString('hex');

        let hashedPassword = undefined;
        if (password) {
            const salt = await bcrypt.genSalt(10);
            hashedPassword = await bcrypt.hash(password, salt);
        }

        const newQR = new QRCodeModel({
            user: req.user.id,
            name,
            type,
            content,
            destinationUrl,
            shortId,
            expiresAt: expiresAt ? new Date(expiresAt) : undefined,
            password: hashedPassword,
            oneTime: oneTime || false
        });

        await newQR.save();
        res.json(newQR);
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});

router.get('/', auth, async (req, res) => {
    try {
        const qrs = await QRCodeModel.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(qrs);
    } catch (err) {
        console.log("get qrs err:", err);
        res.status(500).send('Something went wrong');
    }
});

router.delete('/:id', auth, async (req, res) => {
    try {
        const qr = await QRCodeModel.findById(req.params.id);
        if (!qr) return res.status(404).json({ msg: 'QR not found' });

        if (qr.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await qr.deleteOne();
        res.json({ msg: 'QR Code removed' });
    } catch (e) {
        console.log(e);
        res.status(500).send('err');
    }
});

module.exports = router;
