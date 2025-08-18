const webpush = require('web-push');

module.exports = {
    sendNotification: (subscription, payload) => {
        const vapidKeys = webpush.generateVAPIDKeys();

        webpush.setVapidDetails(
            'mailto:your@email.com',
            publicKey,
            privateKey
        );
         subscription = {
            endpoint: 'subscription_endpoint',
            keys: {
                auth: 'auth_key',
                p256dh: 'p256dh_key'
            }
        };
        const payload = JSON.stringify({ title: 'Push Notification', body: 'Hello, world!' });
        webpush.sendNotification(subscription, payload)
            .catch(error => console.error(error));
    }
}
