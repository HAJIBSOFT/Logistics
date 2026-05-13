const CACHE_NAME = 'delivery-v3';

self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(clients.claim());
});

// استقبال طلب إظهار الإشعار من الصفحة الرئيسية
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            if (clientList.length > 0) return clientList[0].focus();
            return clients.openWindow('/');
        })
    );
});

// هذا الجزء يضمن استقبال الإشعارات حتى لو كان التطبيق مغلقاً (على بعض الأنظمة)
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : { title: 'تنبيه جديد', body: 'لديك تحديث جديد في التطبيق' };
    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: 'https://cdn-icons-png.flaticon.com/512/2343/2343894.png'
        })
    );
});