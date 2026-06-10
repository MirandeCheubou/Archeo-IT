
document.addEventListener('DOMContentLoaded', () => {

  
  const toggleBtn = document.getElementById('togglemode');
  const body      = document.body;

  const ICONS = {
    day:   '☀ Jour',
    night: '☾ Nuit'
  };

  // Restaure la préférence sauvegardée
  const savedMode = localStorage.getItem('archeo-mode');
  if (savedMode === 'night') {
    body.classList.add('night');
    if (toggleBtn) toggleBtn.textContent = ICONS.day;
  } else {
    if (toggleBtn) toggleBtn.textContent = ICONS.night;
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isNight = body.classList.toggle('night');
      toggleBtn.textContent = isNight ? ICONS.day : ICONS.night;
      localStorage.setItem('archeo-mode', isNight ? 'night' : 'day');

      toggleBtn.style.transform = 'scale(0.92)';
      setTimeout(() => { toggleBtn.style.transform = ''; }, 200);
    });
  }

  
  const animTargets = document.querySelectorAll(
    '.card, .carte, .valeur, .presentation, .equipe, .sommaire'
  );

  if (animTargets.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const siblings = [...entry.target.parentElement.children];
          const index    = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animTargets.forEach(el => observer.observe(el));
  }

  
  const banniere = document.querySelector('.banniere');
  if (banniere) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 2;
      opacity: 0.35;
    `;
    banniere.style.position = 'relative';
    banniere.insertBefore(canvas, banniere.firstChild);

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrame;

    function resizeCanvas() {
      canvas.width  = banniere.offsetWidth;
      canvas.height = banniere.offsetHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.floor(canvas.width / 10);
      for (let i = 0; i < count; i++) {
        particles.push({
          x:     Math.random() * canvas.width,
          y:     Math.random() * canvas.height,
          r:     Math.random() * 1.5 + 0.3,
          dx:    (Math.random() - 0.5) * 0.25,
          dy:   -Math.random() * 0.3 - 0.1,
          alpha: Math.random() * 0.5 + 0.1,
          color: Math.random() > 0.5 ? '#C9A84C' : '#F2E8D5'
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.y < -5) {
          p.y = canvas.height + 5;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0)              p.x = canvas.width;
        if (p.x > canvas.width)   p.x = 0;
      });
      ctx.globalAlpha = 1;
      animFrame = requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(animFrame);
      else drawParticles();
    });
  }

  
  const formContact = document.getElementById('form-contact');
  if (formContact) {
    formContact.addEventListener('submit', (e) => {
      const nom      = formContact.querySelector('[name="nom"]');
      const email    = formContact.querySelector('[name="Email"]');
      const demande  = formContact.querySelector('[name="Demande"]');

      let valid = true;

      [nom, email, demande].forEach(field => {
        if (!field) return;
        if (!field.value.trim()) {
          field.style.borderColor = '#8B2020';
          field.style.boxShadow   = '0 0 0 3px rgba(139, 32, 32, 0.15)';
          valid = false;
        } else {
          field.style.borderColor = '';
          field.style.boxShadow   = '';
        }
      });

      if (!valid) {
        e.preventDefault();
        let msg = formContact.querySelector('.error-msg');
        if (!msg) {
          msg = document.createElement('p');
          msg.className = 'error-msg';
          msg.style.cssText = 'color: #8B2020; font-size: 0.85rem; margin-top: 10px; text-align: center;';
          formContact.appendChild(msg);
        }
        msg.textContent = 'Veuillez remplir les champs obligatoires.';
        return;
      }

      let successMsg = formContact.querySelector('.success-msg');
      if (!successMsg) {
        successMsg = document.createElement('p');
        successMsg.className = 'success-msg';
        successMsg.style.cssText = 'color: var(--gold); font-size: 0.85rem; margin-top: 10px; text-align: center; font-family: Cinzel, serif; letter-spacing: 1px;';
        formContact.appendChild(successMsg);
      }
      successMsg.textContent = 'Message envoyé. Merci !';
    });
  }

  
  window.verifierConnexion = function () {
    // Redirige vers la page de connexion si pas connecté
    window.location.href = '/php/connexion.php';
  };

  
  document.querySelectorAll('.table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.style.transition = 'background 0.2s';
    });
  });

  
  const currentPath = window.location.pathname.split('/').pop();
  document.querySelectorAll('nav ul li a').forEach(link => {
    const linkFile = link.getAttribute('href').split('/').pop();
    if (linkFile === currentPath) {
      link.style.color       = 'var(--gold-light)';
      link.style.borderBottom = '2px solid var(--gold-light)';
    }
  });

});