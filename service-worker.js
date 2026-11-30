
const CACHE_NAME = "arkan-app-v21";
const IMAGE_CACHE = "arkan-images-v4";

const APP_FILES = [
  "./",
  "./index.html",
  "./booking.html",
  "./notifications.html",
  "./settings.html",
  "./manifest.webmanifest",
  "./config.js",
  "./arkan-navigation.js",
  "./assets/arkan-logo.png",
  "./assets/arkan-app-icon.png",
  "./assets/arkan-app-icon.png",
  "./assets/arkan-app-icon.png"
];

const SUPABASE_HOST = "pwjntufyeydlbzolmgsi.supabase.co";

/* تثبيت التطبيق وحفظ ملفاته */

self.addEventListener("install", event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await Promise.allSettled(
        APP_FILES.map(file => cache.add(file))
      );

      await self.skipWaiting();
    })()
  );
});

/* تفعيل الإصدار الجديد وتنظيف الإصدارات القديمة */

self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            (
              key.startsWith("arkan-app-") ||
              key.startsWith("arkan-images-")
            ) &&
            key !== CACHE_NAME &&
            key !== IMAGE_CACHE
          )
          .map(key => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

/* إدارة طلبات الملفات والصور والصفحات */

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  /* تحديث صور أركان من Supabase */

  const isSupabaseImage =
    url.hostname === SUPABASE_HOST &&
    url.pathname.includes(
      "/storage/v1/object/public/site-media/"
    );

  if (isSupabaseImage) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(IMAGE_CACHE);

        try {
          const response = await fetch(request);

          if (response.ok || response.type === "opaque") {
            await cache.put(request, response.clone());
            return response;
          }

          const cached = await cache.match(request);

          return cached || response;

        } catch (error) {
          const cached = await cache.match(request);

          if (cached) return cached;

          return new Response("", {
            status: 503,
            statusText: "Image unavailable offline"
          });
        }
      })()
    );

    return;
  }

  /* تجاهل الطلبات الخارجية الأخرى */

  if (url.origin !== self.location.origin) return;

  /* صفحات التطبيق */

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);

          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }

          return response;

        } catch (error) {
          const cached = await caches.match(request);

          if (cached) return cached;

          const pagePath = url.pathname;

          if (pagePath.endsWith("/notifications.html")) {
            const notifications = await caches.match(
              "./notifications.html"
            );

            if (notifications) return notifications;
          }

          if (pagePath.endsWith("/booking.html")) {
            const booking = await caches.match(
              "./booking.html"
            );

            if (booking) return booking;
          }

          const home = await caches.match("./index.html");

          if (home) return home;

          return new Response(
            "التطبيق غير متاح دون اتصال. افتحه مرة واحدة مع الإنترنت أولاً.",
            {
              status: 503,
              headers: {
                "Content-Type": "text/plain; charset=utf-8"
              }
            }
          );
        }
      })()
    );

    return;
  }

  /* ملفات التطبيق المحلية */

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      const cached = await cache.match(request);

      if (cached) return cached;

      try {
        const response = await fetch(request);

        if (response.ok) {
          await cache.put(request, response.clone());
        }

        return response;

      } catch (error) {
        return new Response("", { status: 503 });
      }
    })()
  );
});

/* استقبال إشعارات أركان الخارجية */

self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {
      title: "أركان العالم",
      body: event.data
        ? event.data.text()
        : "لديك إشعار جديد"
    };
  }

  const title = data.title || "أركان العالم";

  const options = {
    body: data.body || "لديك تحديث جديد بخصوص رحلتك",
    icon: "./assets/arkan-app-icon.png",
    badge: "./assets/arkan-app-icon.png",
    dir: "rtl",
    lang: "ar",
    data: {
      url: data.url || "./notifications.html"
    },
    vibrate: [200, 100, 200]
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

/* فتح التطبيق عند الضغط على الإشعار */

self.addEventListener("notificationclick", event => {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || "./notifications.html",
    self.location.origin
  ).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(clients => {
      for (const client of clients) {
        if (client.url.startsWith(self.location.origin)) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }

      return self.clients.openWindow(targetUrl);
    })
  );
});
