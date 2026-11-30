/* ARKAN WORLD — Unified public navigation */
(function () {
  "use strict";
  /* لا تُظهر تنقلاً داخل iframe المضمّن؛ أما صفحة الحجز المفتوحة مباشرة فتأخذ تنقل التطبيق الموحد. */
  if (window.self !== window.top) return;
  if (document.getElementById("arkanGlobalNavigation")) return;

  const css = `
    #arkanGlobalNavigation{font-family:inherit;direction:rtl}
    #arkanGlobalNavigation *{box-sizing:border-box}
    .agn-trigger{position:fixed;top:14px;left:14px;z-index:10040;width:46px;height:46px;border:1px solid #D8B66D;border-radius:14px;background:#101D35;color:#F1E5C9;display:grid;place-items:center;font-size:24px;box-shadow:0 7px 22px #101d3530;cursor:pointer}
    @media(max-width:899px){.agn-trigger{position:static;flex:0 0 42px;width:42px;height:42px;border-radius:13px;margin:0;box-shadow:none} .top-actions{display:flex;align-items:center;gap:8px}}
    #arkanGlobalNavigation .agn-backdrop{position:fixed;inset:0;background:#07132699;z-index:10041;opacity:0;visibility:hidden;transition:.22s}
    #arkanGlobalNavigation .agn-drawer{position:fixed;z-index:10042;top:0;right:0;width:min(340px,88vw);height:100dvh;overflow:auto;padding:26px 20px 34px;background:linear-gradient(180deg,#101D35,#1B3152);color:#F7F8FA;transform:translateX(105%);transition:transform .25s ease;box-shadow:-18px 0 45px #0004}
    #arkanGlobalNavigation.agn-open .agn-backdrop{opacity:1;visibility:visible}
    #arkanGlobalNavigation.agn-open .agn-drawer{transform:translateX(0)}
    #arkanGlobalNavigation .agn-head{display:flex;align-items:center;justify-content:space-between;padding:12px 2px 22px;border-bottom:1px solid #D8B66D55;margin-bottom:15px}
    #arkanGlobalNavigation .agn-brand{font-weight:900;color:#F1E5C9;font-size:18px}
    #arkanGlobalNavigation .agn-brand small{display:block;font-size:10px;letter-spacing:1.5px;color:#D8B66D;margin-top:4px}
    #arkanGlobalNavigation .agn-close{border:1px solid #D8B66D66;background:#ffffff12;color:#F1E5C9;border-radius:10px;width:38px;height:38px;font-size:22px;cursor:pointer}
    #arkanGlobalNavigation .agn-link,#arkanGlobalNavigation .agn-services summary{display:flex;align-items:center;gap:12px;width:100%;padding:13px 12px;margin:5px 0;border-radius:12px;color:#F7F8FA;text-decoration:none;font-weight:700;font-size:14px;cursor:pointer}
    #arkanGlobalNavigation .agn-link:hover,#arkanGlobalNavigation .agn-services summary:hover{background:#ffffff12;color:#F1E5C9}
    #arkanGlobalNavigation .agn-icon{width:25px;text-align:center;color:#D8B66D;font-size:18px}
    #arkanGlobalNavigation .agn-services{border-bottom:1px solid #ffffff16;padding-bottom:8px;margin-bottom:8px}
    #arkanGlobalNavigation .agn-sub{padding:0 34px 8px}
    #arkanGlobalNavigation .agn-sub a{display:block;padding:9px 8px;color:#e5eaf2;text-decoration:none;font-size:13px}
    #arkanGlobalNavigation .agn-note{margin-top:24px;padding:14px;border:1px solid #D8B66D44;border-radius:13px;color:#d7deea;font-size:11px;line-height:1.9}
    #arkanGlobalNavigation .agn-bottom{position:fixed;z-index:10030;bottom:0;left:0;right:0;display:grid;grid-template-columns:repeat(5,1fr);align-items:end;padding:8px 7px calc(8px + env(safe-area-inset-bottom));background:#101D35;border-top:1px solid #D8B66D66;box-shadow:0 -8px 28px #101d3520}
    #arkanGlobalNavigation .agn-bottom a,#arkanGlobalNavigation .agn-bottom button{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#e8edf5;text-decoration:none;background:none;border:0;font:inherit;font-size:10px;font-weight:700;padding:4px 1px;cursor:pointer}
    #arkanGlobalNavigation .agn-bottom .agn-bottom-icon{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;color:#D8B66D;display:block;line-height:1.2}
    #arkanGlobalNavigation .agn-bottom .agn-home{transform:translateY(-7px);background:linear-gradient(145deg,#D8B66D,#F1E5C9);color:#101D35;border-radius:16px;padding:9px 4px;box-shadow:0 4px 14px #0003}
    #arkanGlobalNavigation .agn-bottom a.agn-active:not(.agn-home){color:#D8B66D;background:#D8B66D12;border-radius:12px}
    #arkanGlobalNavigation .agn-bottom a.agn-active:not(.agn-home) .agn-bottom-icon{color:#F1E5C9}
    #arkanGlobalNavigation .agn-bottom .agn-home .agn-bottom-icon{color:#101D35;width:24px;height:24px;stroke-width:2}
    body{padding-bottom:76px!important}
    @media(min-width:900px){#arkanGlobalNavigation .agn-bottom{left:50%;right:auto;transform:translateX(-50%);width:min(620px,70vw);border:1px solid #D8B66D55;border-bottom:0;border-radius:18px 18px 0 0}}
    @media print{#arkanGlobalNavigation{display:none!important}body{padding-bottom:0!important}}
  `;
  const style=document.createElement("style");style.id="arkanGlobalNavigationStyle";style.textContent=css;document.head.appendChild(style);

  document.querySelectorAll(".bottom-nav,.mobile-bottom").forEach(el=>el.remove());
  document.querySelectorAll(".drawer,.drawer-backdrop").forEach(el=>el.remove());
  document.querySelectorAll(".header-links,.nav-links,.nav-side").forEach(el=>{el.style.display="none";});
  /* إزالة أزرار وقوائم التنقل القديمة حتى لا يظهر أكثر من زر أو نظام قائمة. */
  document.querySelectorAll(".menu-trigger,.menu-toggle,.arkan-side-menu,.arkan-menu-overlay").forEach(el=>el.remove());

  const root=document.createElement("div");root.id="arkanGlobalNavigation";
  root.innerHTML=`
    <button class="agn-trigger" type="button" aria-label="فتح القائمة" aria-expanded="false">☰</button>
    <div class="agn-backdrop"></div>
    <aside class="agn-drawer" aria-label="القائمة الرئيسية">
      <div class="agn-head"><div class="agn-brand">أركان العالم<small>PILLARS OF THE WORLD</small></div><button class="agn-close" type="button" aria-label="إغلاق القائمة">×</button></div>
      <a class="agn-link" href="./index.html"><span class="agn-icon">⌂</span>الرئيسية</a>
      <details class="agn-services" open><summary><span class="agn-icon">✈</span>خدمات السفر</summary><div class="agn-sub">
        <a href="./trips.html">الرحلات السياحية</a><a href="./umrah.html">الحج والعمرة</a><a href="./flights.html">تذاكر الطيران</a><a href="./visas.html">التأشيرات</a><a href="./index.html#services">الفنادق</a><a href="./index.html#services">المطارات</a><a href="./booking.html">بوابة الحجوزات</a>
      </div></details>
      <a class="agn-link" href="./traveler-login.html"><span class="agn-icon">♙</span>حساب المسافر</a>
      <a class="agn-link" href="./settings.html"><span class="agn-icon">⚙</span>إعدادات التطبيق</a>
      <details class="agn-services"><summary><span class="agn-icon">✦</span>عن أركان</summary><div class="agn-sub">
        <a href="./website.html#about">من نحن</a><a href="./voices.html">اترك أثراً</a><a href="./index.html#contact">تواصل معنا</a><a href="./website.html">موقع الويب</a>
      </div></details>
      <button class="agn-link agn-install" type="button" style="border:0;background:transparent;text-align:right"><span class="agn-icon">⇩</span>تحميل التطبيق</button>
      <div class="agn-note">سفر • سياحة • ثقة<br>نصحبكم في كل رحلة... معكم في كل وجهة</div>
    </aside>
    <nav class="agn-bottom" aria-label="التنقل الرئيسي">
      <a href="./traveler-login.html"><svg class="agn-bottom-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c.5-3.5 3.2-5.5 7-5.5s6.5 2 7 5.5"/></svg><span>حسابي</span></a>
      <a href="./index.html#services"><svg class="agn-bottom-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m2 16 8-2 3-10 2-1 1 11 5 2c1.5.6 1.5 2.2 0 2.5l-6-1-2 4-1.5.5-.5-5-7 1Z"/></svg><span>الخدمات</span></a>
      <a class="agn-home" href="./index.html"><svg class="agn-bottom-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10.5 8.5-7 8.5 7"/><path d="M5.5 9.5v11h13v-11M9.5 20.5v-7h5v7"/></svg><span>الرئيسية</span></a>
      <a href="./website.html#about"><svg class="agn-bottom-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 14.7 9.3 21.5 12l-6.8 2.7L12 21.5l-2.7-6.8L2.5 12l6.8-2.7L12 2.5Z"/><path d="m19 2 .8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8L19 2Z"/></svg><span>عن أركان</span></a>
      <button class="agn-install" type="button"><svg class="agn-bottom-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 17v4h14v-4"/></svg><span>تحميل</span></button>
    </nav>`;
  document.body.appendChild(root);

  const currentPath=window.location.pathname.split("/").pop()||"index.html";
  const isServicesPage=["trips.html","umrah.html","flights.html","visas.html"].includes(currentPath)||
    (currentPath==="index.html"&&window.location.hash==="#services");
  const isAccountPage=["traveler-login.html","traveler-portal.html","traveler-card.html"].includes(currentPath);
  const isAboutPage=["website.html","voices.html"].includes(currentPath);
  root.querySelectorAll(".agn-bottom a").forEach(link=>{
    link.classList.remove("agn-home","agn-active");
    const href=link.getAttribute("href")||"";
    const active=(isServicesPage&&href==="./index.html#services")||
      (isAccountPage&&href==="./traveler-login.html")||
      (isAboutPage&&href==="./website.html#about")||
      (!isServicesPage&&!isAccountPage&&!isAboutPage&&currentPath==="index.html"&&window.location.hash!=="#services"&&href==="./index.html");
    if(active){link.classList.add("agn-active");if(href==="./index.html"&&currentPath==="index.html"&&window.location.hash!=="#services")link.classList.add("agn-home");}
  });

  const trigger=root.querySelector(".agn-trigger");
  const mobileTopActions=document.querySelector(".top-actions");
  if(mobileTopActions && window.matchMedia("(max-width:899px)").matches){
    mobileTopActions.appendChild(trigger);
  }
  const closeBtn=root.querySelector(".agn-close");
  const backdrop=root.querySelector(".agn-backdrop");
  function close(){root.classList.remove("agn-open");trigger.setAttribute("aria-expanded","false");}
  function open(){root.classList.add("agn-open");trigger.setAttribute("aria-expanded","true");}
  trigger.addEventListener("click",open);closeBtn.addEventListener("click",close);backdrop.addEventListener("click",close);
  root.querySelectorAll(".agn-drawer a").forEach(a=>a.addEventListener("click",close));
  root.querySelectorAll(".agn-install").forEach(b=>b.addEventListener("click",function(){
    if(typeof window.installApp==="function"){window.installApp();return;}
    location.href="./index.html";
  }));
})();
