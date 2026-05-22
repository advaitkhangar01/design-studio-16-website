/**
 * smooth-enhancements.js  |  DS16 — Scroll & Loading Polish
 *
 * Provides:
 *   1. Page transition fade-out (fade-in is handled by CSS animation — always works)
 *   2. Scroll-reveal via IntersectionObserver (only hides elements BELOW the fold)
 *   3. Staggered reveal for dynamically injected masonry items
 *   4. Image shimmer skeleton while loading
 */

(function () {
  'use strict';


  /* ─────────────────────────────────────────────────────────────────
     HELPERS
  ───────────────────────────────────────────────────────────────── */

  /** True if any part of the element is already visible in the viewport */
  function isAboveFold(el) {
    try {
      var rect = el.getBoundingClientRect();
      // Consider "above fold" if top half is within the visible area
      return rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
    } catch (e) {
      return true; // safe default — don't hide it
    }
  }


  /* ─────────────────────────────────────────────────────────────────
     1. PAGE TRANSITION FADE-OUT
     CSS animation handles fade-IN (no JS required, never gets stuck).
     JS only handles the fade-OUT when user clicks a link.
  ───────────────────────────────────────────────────────────────── */

  // Restore page instantly when browser serves it from back/forward cache
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      document.body.classList.remove('page-exiting');
    }
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';

    // Skip: external links, new-tab, special protocols, pure hash anchors
    if (
      link.target === '_blank'     ||
      href.startsWith('http')      ||
      href.startsWith('//')        ||
      href.startsWith('mailto:')   ||
      href.startsWith('tel:')      ||
      href === '#'                 ||
      (href.startsWith('#') && href.indexOf('.html') === -1)
    ) return;

    e.preventDefault();

    // Use the raw href attribute for navigation so that servers doing
    // clean-URL rewriting cannot strip .html or drop query-string params.
    // Resolve it relative to the current page to get a full absolute URL.
    var dest = new URL(href, window.location.href).href;

    document.body.classList.add('page-exiting');

    // Safety: if navigation is somehow delayed beyond 600ms, clear the
    // fade-out so the page doesn't stay invisible.
    var safetyTimer = setTimeout(function () {
      document.body.classList.remove('page-exiting');
    }, 600);

    setTimeout(function () {
      clearTimeout(safetyTimer);
      window.location.href = dest;
    }, 290);
  });


  /* ─────────────────────────────────────────────────────────────────
     2. SCROLL REVEAL — IntersectionObserver
     SAFETY RULE: only hide (reveal) elements that are currently
     BELOW the visible viewport fold. Elements already in view
     are immediately marked .is-visible so they never flicker.
  ───────────────────────────────────────────────────────────────── */

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

  /**
   * Tag an element for reveal:
   * - If already in viewport → add both 'reveal' and 'is-visible' instantly (no hide)
   * - If below fold → add 'reveal' (opacity: 0) and observe for scroll
   */
  function tagReveal(el, staggerIndex) {
    if (el.classList.contains('reveal')) return;

    el.classList.add('reveal');

    if (isAboveFold(el)) {
      // Already visible — show immediately with no flash
      el.classList.add('is-visible');
    } else {
      // Below fold — apply stagger delay and observe
      if (staggerIndex && staggerIndex > 0 && staggerIndex <= 5) {
        el.classList.add('reveal-delay-' + staggerIndex);
      }
      revealObserver.observe(el);
    }
  }

  // Selectors to auto-tag after DOM loads (staggered siblings)
  var AUTO_REVEAL_GROUPS = [
    '.category-pair',         // index.html + past-works.html cards
    '.footer-grid > div',     // footer columns
  ];

  // Single-item reveal (no stagger)
  var AUTO_REVEAL_SINGLES = [
    '.project-navigation-controls',
  ];

  function autoTagReveal() {
    AUTO_REVEAL_GROUPS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el, i) {
        tagReveal(el, i);
      });
    });
    AUTO_REVEAL_SINGLES.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        tagReveal(el, 0);
      });
    });
  }


  /* ─────────────────────────────────────────────────────────────────
     3. MASONRY STAGGER — MutationObserver
     Watches for .masonry-item elements injected by project-loader.js
     and stagger-reveals them as they arrive.
  ───────────────────────────────────────────────────────────────── */

  var staggerCount = 0;

  function revealMasonryItem(item) {
    if (item.classList.contains('reveal')) return;

    item.classList.add('reveal');

    if (isAboveFold(item)) {
      item.classList.add('is-visible');
    } else {
      // Stagger: up to 0.35s spread across 6 positions
      var delay = (staggerCount % 6) * 0.065;
      item.style.transitionDelay = delay + 's';
      revealObserver.observe(item);
    }
    staggerCount++;
  }

  var masonryObserver = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        if (node.classList && node.classList.contains('masonry-item')) {
          revealMasonryItem(node);
        }
        if (node.querySelectorAll) {
          node.querySelectorAll('.masonry-item').forEach(revealMasonryItem);
        }
      });
    });
  });


  /* ─────────────────────────────────────────────────────────────────
     4. IMAGE SHIMMER SKELETON
     Adds a shimmer class while images are loading, removes on load/error.
     Only applies to images that haven't finished loading yet.
  ───────────────────────────────────────────────────────────────── */

  function applyShimmer(img) {
    // Skip SVGs, data URIs, and already-loaded images
    var src = img.getAttribute('src') || '';
    if (!src || src.startsWith('data:') || src.endsWith('.svg')) return;
    if (img.complete && img.naturalWidth > 0) return;

    img.classList.add('img-loading');
    img.addEventListener('load',  function () { img.classList.remove('img-loading'); }, { once: true });
    img.addEventListener('error', function () { img.classList.remove('img-loading'); }, { once: true });
  }

  var imageObserver = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        if (node.tagName === 'IMG') applyShimmer(node);
        if (node.querySelectorAll) node.querySelectorAll('img').forEach(applyShimmer);
      });
    });
  });


  /* ─────────────────────────────────────────────────────────────────
     INIT — wire everything up on DOMContentLoaded
  ───────────────────────────────────────────────────────────────── */

  document.addEventListener('DOMContentLoaded', function () {

    // Scroll reveal
    autoTagReveal();

    // Watch for masonry items being injected dynamically
    masonryObserver.observe(document.body, { childList: true, subtree: true });

    // Image shimmer — existing images
    document.querySelectorAll('img').forEach(applyShimmer);

    // Image shimmer — dynamically added images
    imageObserver.observe(document.body, { childList: true, subtree: true });

  });

}());
