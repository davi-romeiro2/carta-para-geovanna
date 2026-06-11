/* ========================================
   Carta para Geovanna 💙
   Interações:
   - Estrelinhas flutuando no fundo
   - Envelope que abre ao tocar
   - Efeito máquina de escrever no parágrafo final
   - Polaroids/seções aparecem com o scroll
   ======================================== */

(() => {
  'use strict';

  /* ----------------------------------------------------
     1. ESTRELINHAS NO FUNDO
     ---------------------------------------------------- */
  const canvas = document.getElementById('estrelas');
  const ctx = canvas.getContext('2d');
  let estrelas = [];
  let w, h;

  function redimensionar() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    criarEstrelas();
  }

  function criarEstrelas() {
    const quantidade = Math.min(120, Math.floor((w * h) / 12000));
    estrelas = Array.from({ length: quantidade }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random() * 0.7 + 0.3,
      va: (Math.random() - 0.5) * 0.008,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
    }));
  }

  function desenharEstrelas() {
    ctx.clearRect(0, 0, w, h);
    for (const e of estrelas) {
      e.x += e.vx;
      e.y += e.vy;
      e.a += e.va;
      if (e.a < 0.1 || e.a > 1) e.va *= -1;
      if (e.x < 0) e.x = w;
      if (e.x > w) e.x = 0;
      if (e.y < 0) e.y = h;
      if (e.y > h) e.y = 0;

      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 169, 106, ${e.a * 0.6})`;
      ctx.fill();
    }
    requestAnimationFrame(desenharEstrelas);
  }

  window.addEventListener('resize', redimensionar);
  redimensionar();
  desenharEstrelas();


  /* ----------------------------------------------------
     2. ENVELOPE QUE ABRE AO TOCAR
     ---------------------------------------------------- */
  const capa   = document.getElementById('capa');
  const carta  = document.getElementById('carta');
  const envelope = document.getElementById('envelope');

  function abrirEnvelope() {
    envelope.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
    envelope.style.transform = 'translateY(-30px) scale(0.95)';
    envelope.style.opacity   = '0.4';

    setTimeout(() => {
      capa.classList.add('hidden-capa');
      carta.classList.remove('hidden');
      // inicia observador de scroll
      observarSecoes();
      // dispara typewriter se já estiver visível
      setTimeout(iniciarTypewriter, 600);
      // rola pro topo só por garantia
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 600);
  }

  envelope.addEventListener('click', abrirEnvelope);
  envelope.addEventListener('touchstart', (e) => {
    e.preventDefault();
    abrirEnvelope();
  }, { passive: false });


  /* ----------------------------------------------------
     3. FADE-IN DAS SEÇÕES CONFORME O SCROLL
     ---------------------------------------------------- */
  function observarSecoes() {
    const secoes = document.querySelectorAll('.fade-in');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // quando uma seção com typewriter entra na tela, dispara
          const tw = entry.target.querySelector('.typewriter');
          if (tw && !tw.dataset.disparou) {
            tw.dataset.disparou = 'sim';
            escreverTypewriter(tw);
          }
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    secoes.forEach(s => obs.observe(s));
  }


  /* ----------------------------------------------------
     4. EFEITO MÁQUINA DE ESCREVER
     ---------------------------------------------------- */
  function escreverTypewriter(el) {
    // pega o texto de dentro dos colchetes (depois você tira os colchetes)
    const conteudo = el.textContent.trim();
    // se tiver [colchete], não anima — espera o Davi escrever
    if (conteudo.startsWith('[') && conteudo.endsWith(']')) {
      el.textContent = '';
      el.classList.remove('typewriter'); // remove cursor enquanto tá placeholder
      return;
    }
    const texto = conteudo;
    el.textContent = '';
    let i = 0;
    const velocidade = 35; // ms por caractere

    function digitar() {
      if (i < texto.length) {
        el.textContent += texto.charAt(i);
        i++;
        setTimeout(digitar, velocidade);
      }
    }
    digitar();
  }

  // exposto pra ser chamado se a seção já estiver visível ao abrir
  function iniciarTypewriter() {
    const visivel = document.querySelector('.typewriter.visible, .typewriter');
    if (visivel && !visivel.dataset.disparou) {
      visivel.dataset.disparou = 'sim';
      escreverTypewriter(visivel);
    }
  }


  /* ----------------------------------------------------
     5. TOQUE SUAVE NAS POLAROIDS (efeito extra no mobile)
     ---------------------------------------------------- */
  document.querySelectorAll('.polaroid').forEach(p => {
    p.addEventListener('touchstart', () => {
      p.style.transform = 'scale(1.05) rotate(0deg)';
      p.style.zIndex = '20';
    }, { passive: true });
    p.addEventListener('touchend', () => {
      setTimeout(() => {
        p.style.transform = '';
        p.style.zIndex = '';
      }, 800);
    }, { passive: true });
  });


  /* ----------------------------------------------------
     6. FALLBACK DO VÍDEO + REINICIAR AO TERMINAR
     - Se o vídeo não existir, mostra o placeholder
     - Mesmo que o atributo 'loop' falhe, garantimos que
       ele reinicie quando chegar no fim
     ---------------------------------------------------- */
  const videoEl = document.querySelector('.polaroid video');
  const placeholderEl = document.querySelector('.video-placeholder');
  if (videoEl && placeholderEl) {
    // começa com o vídeo visível e o placeholder escondido
    videoEl.style.display = 'block';
    placeholderEl.style.display = 'none';

    // se o <video> disparar erro (arquivo não existe / caminho errado),
    // aí sim escondemos o vídeo e mostramos o placeholder
    videoEl.addEventListener('error', () => {
      videoEl.style.display = 'none';
      placeholderEl.style.display = 'flex';
    });

    // garantia extra: se o vídeo chegar ao fim, volta pro começo e dá play
    videoEl.addEventListener('ended', () => {
      videoEl.currentTime = 0;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => { /* autoplay bloqueado, sem problema */ });
      }
    });
  }

})();
