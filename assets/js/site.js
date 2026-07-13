/* AquaCurage Pro — comportements « Lagon » : doux, lents, apaisants */
(function () {
  'use strict';

  var mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Année courante ---------- */
  document.querySelectorAll('[data-annee]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Navigation mobile ---------- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav-principale');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var ouvert = nav.classList.toggle('ouvert');
      burger.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
      burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('ouvert');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('ouvert')) {
        nav.classList.remove('ouvert');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  /* ---------- Révélations au scroll (fondu + léger scale) ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window && !mouvementReduit) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          var delai = parseInt(entree.target.getAttribute('data-delai') || '0', 10);
          setTimeout(function () { entree.target.classList.add('visible'); }, delai);
          obs.unobserve(entree.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Compteurs lents ---------- */
  var compteurs = document.querySelectorAll('[data-compteur]');
  if (compteurs.length && 'IntersectionObserver' in window) {
    var obsC = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (!entree.isIntersecting) return;
        var el = entree.target;
        var cible = parseFloat(el.getAttribute('data-compteur'));
        var suffixe = el.getAttribute('data-suffixe') || '';
        if (mouvementReduit) { el.textContent = cible + suffixe; obsC.unobserve(el); return; }
        var debut = null;
        var duree = 1800;
        function pas(t) {
          if (!debut) debut = t;
          var p = Math.min((t - debut) / duree, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(cible * eased) + suffixe;
          if (p < 1) requestAnimationFrame(pas);
        }
        requestAnimationFrame(pas);
        obsC.unobserve(el);
      });
    }, { threshold: 0.5 });
    compteurs.forEach(function (el) { obsC.observe(el); });
  }

  /* ---------- Tilt 3D très léger (max 4°) ---------- */
  var tactile = window.matchMedia('(hover: none)').matches;
  if (!mouvementReduit && !tactile) {
    document.querySelectorAll('[data-tilt]').forEach(function (carte) {
      carte.addEventListener('mousemove', function (e) {
        var r = carte.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        carte.style.transform = 'perspective(900px) rotateX(' + (-y * 4) + 'deg) rotateY(' + (x * 4) + 'deg)';
      });
      carte.addEventListener('mouseleave', function () {
        carte.style.transform = '';
      });
    });
  }

  /* ---------- Ripple doux au clic sur les boutons ---------- */
  if (!mouvementReduit) {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.btn');
      if (!btn) return;
      var r = btn.getBoundingClientRect();
      var d = Math.max(r.width, r.height);
      var onde = document.createElement('span');
      onde.className = 'onde';
      onde.style.width = onde.style.height = d + 'px';
      onde.style.left = (e.clientX - r.left - d / 2) + 'px';
      onde.style.top = (e.clientY - r.top - d / 2) + 'px';
      btn.appendChild(onde);
      setTimeout(function () { onde.remove(); }, 850);
    });
  }

  /* ---------- Gouttes animées du schéma isométrique ---------- */
  /* Les gouttes SVG utilisent stroke-dashoffset en CSS ; ici on ne fait
     que déclencher la classe quand le schéma entre à l'écran. */
  var schema = document.querySelector('[data-schema-eau]');
  if (schema && 'IntersectionObserver' in window && !mouvementReduit) {
    var obsS = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          schema.classList.add('anime');
          obsS.unobserve(schema);
        }
      });
    }, { threshold: 0.3 });
    obsS.observe(schema);
  }

  /* ---------- Intro vidéo (accueil uniquement) ---------- */
  var intro = document.getElementById('intro-eau');
  if (intro) {
    var CLE = 'acp-intro-vue';
    var video = intro.querySelector('video');
    var fini = false;

    function fermer(immediat) {
      if (fini) return;
      fini = true;
      try { sessionStorage.setItem(CLE, '1'); } catch (err) { /* stockage indisponible */ }
      if (immediat || mouvementReduit) {
        intro.remove();
      } else {
        intro.style.transition = 'opacity .8s ease';
        intro.style.opacity = '0';
        setTimeout(function () { intro.remove(); }, 820);
      }
    }

    var dejaVue = false;
    try { dejaVue = sessionStorage.getItem(CLE) === '1'; } catch (err) { dejaVue = false; }

    if (dejaVue || !video) {
      fermer(true);
    } else {
      var passer = intro.querySelector('[data-passer]');
      if (passer) passer.addEventListener('click', function () { fermer(false); });
      video.addEventListener('ended', function () { fermer(false); });
      /* Timeout dur : 3,2 s max */
      setTimeout(function () { fermer(false); }, 3200);
      /* Si la vidéo n'a pas chargé en 1,5 s → skip immédiat */
      setTimeout(function () {
        if (video.readyState < 2) fermer(true);
      }, 1500);
      var lecture = video.play();
      if (lecture && lecture.catch) lecture.catch(function () { fermer(true); });
    }
  }
})();
