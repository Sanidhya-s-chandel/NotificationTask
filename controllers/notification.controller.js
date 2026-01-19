const Notification = require('../models/notification.model.js');
const { generateNotifications } = require('../helpers/generator.functions.js')

const getNotifications = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const [total, notifications] = await Promise.all([
            Notification.countDocuments(),
            Notification.find()
                .skip(skip)
                .limit(limit)
        ]);

        console.log('Total notifications:', total);
        console.log('Notifications on this page:', notifications[0]);

        res.status(200).json({
            notifications,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getNotificationStats = async (req, res) => {
    try {
        console.log("Fetching notification stats");
        const [totalRead, totalDocs] = await Promise.all([
            Notification.countDocuments({ isRead: true }),
            Notification.countDocuments()
        ]);
        const totalUnread = totalDocs - totalRead;

        console.log(`Total Read: ${totalRead}, Total Unread: ${totalUnread}`);


        res.status(200).json({
            totalRead,
            totalUnread,
            total: totalDocs
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
};

const generateSampleNotifications = async (req, res) => {
    try {

        const messageCount = req.body.count || 10;
        console.log(`Generating ${messageCount} sample notifications`);

        const sampleNotifications = await generateNotifications(messageCount);
        await Notification.insertMany(sampleNotifications);
        res.status(201).json({ message: 'Sample notifications generated successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const markNotificationAsRead = async (req, res) => {
    try {
        const notificationId = req.params.id;
        console.log(`Marking notification ${notificationId} as read`);

        const notification = await Notification.findByIdAndUpdate(
            notificationId,
            { isRead: true },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({ error: 'Notification not found' });
        }

        res.status(200).json({ message: 'Notification marked as read', notification });
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log(error);
    }
};

const bulkMarkNotificationsAsRead = async (req, res) => {

    const notificationIds = req.body.notificationIds;
    if (!Array.isArray(notificationIds) || notificationIds.length === 0) {
        throw new Error("notificationIds must be a non-empty array");
    }

    try {
        console.log("Marking notifications as read:", notificationIds);

        const result = await Notification.updateMany(
            { _id: { $in: notificationIds } },
            { $set: { isRead: true } }
        );

        console.log(`Successfully updated ${result.length} notifications`);
        res.status(200).json({ message: 'Notifications marked as read', modifiedCount: result.length });
    } catch (error) {
        console.log("Failed to bulk mark notifications as read:", error);
        throw error;
    }
};

const bulkMarkNotificationDelete = async (req, res) => {
    const notificationIds = req.body.notificationIds;
    if (!Array.isArray(notificationIds) || notificationIds.length === 0) {
        throw new Error("notificationIds must be a non-empty array");
    }

    try {
        console.log("Marking notifications as read:", notificationIds);

        const result = await Notification.deleteMany(
            { _id: { $in: notificationIds } }
        );

        const count = result.length || 0;

        console.log(`Successfully deleted ${count} notifications`);
        res.status(200).json({ message: 'Notifications deleted', count });
    } catch (error) {
        console.log("Failed to bulk delete notifications:", error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getNotifications,
    getNotificationStats,
    generateSampleNotifications,
    markNotificationAsRead,
    bulkMarkNotificationsAsRead,
    bulkMarkNotificationDelete
};