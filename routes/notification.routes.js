const experss = require('express');
const router = experss.Router();
const {getNotifications,getNotificationStats,generateSampleNotifications,markNotificationAsRead,bulkMarkNotificationsAsRead,bulkMarkNotificationDelete} = require('../controllers/notification.controller.js');

router.get('/',getNotifications);
router.get('/stats',getNotificationStats);

router.post('/generate',generateSampleNotifications);
router.post('/bulk-read',bulkMarkNotificationsAsRead);
router.post('/bulk-delete',bulkMarkNotificationDelete);

router.patch('/:id/read',markNotificationAsRead);


module.exports = router;