/* ============================================================
   SAI — Shared interaction script
   - Mobile nav toggle (aria-expanded)
   - Footer year stamp
   ============================================================ */
(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    // Hamburger menu
    var btn = document.querySelector('.nav-hamburger');
    var menu = document.querySelector('.nav-mobile-menu');
    if (btn && menu) {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'nav-mobile-menu');
      menu.id = menu.id || 'nav-mobile-menu';
      btn.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      });
      // Close menu when clicking a link
      menu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          menu.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          btn.setAttribute('aria-label', 'Open menu');
        });
      });
    }


    // Lazy background videos: <video data-lazy><source data-src="..."></video>
    // The file is only fetched when the video comes near the screen, and it pauses when off screen.
    var lazyVids = document.querySelectorAll('video[data-lazy]');
    if (lazyVids.length) {
      var arm = function (v) {
        if (v.dataset.armed) return;
        v.dataset.armed = '1';
        v.querySelectorAll('source[data-src]').forEach(function (s) { s.src = s.getAttribute('data-src'); });
        v.load();
      };
      var play = function (v) { v.muted = true; var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); };
      if ('IntersectionObserver' in window) {
        var vio = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) { arm(e.target); play(e.target); }
            else if (e.target.dataset.armed) { e.target.pause(); }
          });
        }, { rootMargin: '300px 0px' });
        lazyVids.forEach(function (v) { vio.observe(v); });
      } else {
        lazyVids.forEach(function (v) { arm(v); play(v); });
      }
    }

    // WhatsApp contact bubble — injected once per page
    if (!document.querySelector('.whatsapp-bubble')) {
      var phone = (document.body.getAttribute('data-whatsapp') || '972500000000').replace(/[^0-9]/g,'');
      var msg = encodeURIComponent("Hi SAI — I'd like to chat about the program.");
      var a = document.createElement('a');
      a.className = 'whatsapp-bubble attn';
      a.href = 'https://wa.me/' + phone + '?text=' + msg;
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'Chat with SAI on WhatsApp');
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'
        + '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>'
        + '</svg>'
        + '<span class="whatsapp-bubble-label">Chat on WhatsApp</span>';
      document.body.appendChild(a);
      // Drop the attention pulse after the initial play
      setTimeout(function(){ a.classList.remove('attn'); }, 4000);
    }

    // Footer year
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();
