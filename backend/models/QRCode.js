const mongoose = require('mongoose');

const qrCodeSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    type: { type: String, required: true, enum: ['url', 'text', 'email', 'phone', 'wifi', 'vcard'] },
    content: { type: Object, required: true }, // Can store an object of fields or just a string depending on type
    destinationUrl: { type: String }, // Calculated URL or text to redirect to or display
    shortId: { type: String, required: true, unique: true },
    scans: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
    password: { type: String }, // Hashed password if protected
    oneTime: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('QRCode', qrCodeSchema);
