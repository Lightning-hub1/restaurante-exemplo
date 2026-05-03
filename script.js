/* =========================================
   SCRIPT.JS — Sabor & Fogo
========================================= */

// ---- LOADER ----
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    const heroImg = document.getElementById('heroImg');
    if (heroImg) heroImg.classList.add('loaded');
  }, 2000);
});
document.body.style.overflow = 'hidden';

// ---- URGENCY BANNER ----
const urgencyBanner = document.getElementById('urgencyBanner');
const urgencyClose  = document.getElementById('urgencyClose');
const header        = document.getElementById('header');

// Conta regressiva de mesas (efeito persuasão)
const mesasEl = document.getElementById('mesasCount');
let mesasNum = 3;
setTimeout(() => {
  const tick = setInterval(() => {
    if (mesasNum > 1) {
      mesasNum--;
      if (mesasEl) mesasEl.textContent = mesasNum;
    } else {
      clearInterval(tick);
    }
  }, 45000); // reduz 1 mesa a cada 45s
}, 15000);

if (urgencyClose) {
  urgencyClose.addEventListener('click', () => {
    urgencyBanner.classList.add('hidden');
    header.classList.add('banner-hidden');
  });
}

// ---- HEADER SCROLL ----
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- MOBILE MENU ----
const menuToggle = document.getElementById('menuToggle');
const mobileNav  = document.getElementById('mobileNav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileNav.classList.remove('open'));
  });
}

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll(
  '.menu-item, .section-header, .sobre-left, .sobre-right, ' +
  '.info-item, .stats, .review-card, .oferta-left, .oferta-right, .trust-box'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => observer.observe(el));

// ---- MENU ITEM STAGGER ----
document.querySelectorAll('.menu-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.08}s`;
});

// ---- PARALLAX HERO ----
const heroBgImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (heroBgImg && window.scrollY < window.innerHeight) {
    heroBgImg.style.transform = `scale(1.0) translateY(${window.scrollY * 0.3}px)`;
  }
}, { passive: true });

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- FORMULÁRIO → WHATSAPP ----
const btnSubmit = document.getElementById('btnSubmit');
const WA_NUMBER = '551799742115'; // ← altere aqui

if (btnSubmit) {
  btnSubmit.addEventListener('click', () => {
    const nome    = document.getElementById('formNome')?.value.trim();
    const tel     = document.getElementById('formTel')?.value.trim();
    const data    = document.getElementById('formData')?.value;
    const pessoas = document.getElementById('formPessoas')?.value;
    const obs     = document.getElementById('formObs')?.value.trim();

    if (!nome || !tel) {
      btnSubmit.textContent = 'Preencha nome e telefone ✕';
      btnSubmit.style.background = '#8B0000';
      setTimeout(() => {
        btnSubmit.textContent = 'Confirmar Reserva via WhatsApp';
        btnSubmit.style.background = '';
      }, 2500);
      return;
    }

    const dataFormatada = data
      ? new Date(data + 'T12:00:00').toLocaleDateString('pt-BR')
      : 'a combinar';

    let msg = `Olá! Gostaria de fazer uma reserva.\n\n`;
    msg += `👤 Nome: ${nome}\n`;
    msg += `📱 Telefone: ${tel}\n`;
    msg += `📅 Data: ${dataFormatada}\n`;
    if (pessoas) msg += `👥 Pessoas: ${pessoas}\n`;
    if (obs)     msg += `📝 Observações: ${obs}\n`;

    window.open(`https://wa.me/1799742115?text=${encodeURIComponent(msg)}`, '_blank');

    btnSubmit.textContent = 'Reserva Enviada ✓';
    btnSubmit.style.background = '#1a6b2a';
    setTimeout(() => {
      btnSubmit.textContent = 'Confirmar Reserva via WhatsApp';
      btnSubmit.style.background = '';
    }, 4000);
  });
}

// ---- MODAL DE PRODUTO ----
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalImg     = document.getElementById('modalImg');
const modalBadge   = document.getElementById('modalBadge');
const modalNum     = document.getElementById('modalNum');
const modalTitle   = document.getElementById('modalTitle');
const modalDesc    = document.getElementById('modalDesc');
const modalPrice   = document.getElementById('modalPrice');
const modalCta     = document.getElementById('modalCta');

function openModal(item) {
  const num     = item.dataset.index;
  const nome    = item.dataset.nome;
  const desc    = item.dataset.desc;
  const preco   = item.dataset.preco;
  const img     = item.dataset.img;
  const destaque = item.dataset.destaque || '';

  modalImg.src         = img;
  modalImg.alt         = nome;
  modalNum.textContent = `/ Produto ${num}`;
  modalTitle.textContent = nome;
  modalDesc.textContent  = desc;
  modalPrice.textContent = preco;

  if (destaque) {
    modalBadge.textContent = destaque;
    modalBadge.classList.add('visible');
  } else {
    modalBadge.classList.remove('visible');
  }

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Clique no overlay de cada card abre o modal
document.querySelectorAll('.menu-item').forEach(item => {
  const overlay = item.querySelector('.img-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(item);
    });
  }
  // Clique no card inteiro também abre
  item.addEventListener('click', () => openModal(item));
});

// Fecha ao clicar no X
if (modalClose) modalClose.addEventListener('click', closeModal);

// Fecha ao clicar fora da box
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Fecha com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Botão "Reservar" dentro do modal fecha o modal e faz scroll
if (modalCta) {
  modalCta.addEventListener('click', () => {
    closeModal();
  });
}
