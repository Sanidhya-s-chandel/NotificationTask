const notificationModel = require("../models/notification.model");

async function generateNotifications(count) {
    return Array.from({ length: count }, (_, i) => ({
        title: `Notification ${i + 1}`,
        message: `This is notification message ${i + 1}`,
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        isRead: Math.random() > 0.7,
        userId: "user123",
    }));
}

async function generateUserId() {
    let lastUser = await notificationModel.findOne().sort({ userId: -1 }).select('userId');
    if (!lastUser) return 'user001';

    const user = 'user' + String(parseInt(lastUser.userId.slice(4)) + 1).padStart(3, '0');
    return user;
}

module.exports = { generateNotifications, generateUserId };