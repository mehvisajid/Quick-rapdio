import { quizAudio } from './audio.js';
import { QuizController } from './quiz.js';

const MODAL_CONTENT = {
  sobre: {
    title: 'Sobre o QuizRapido',
    html: `
      <p>
        O <strong>QuizRapido</strong> é uma aplicação web gratuita de perguntas e respostas em português, pensada para sessões curtas de 45 segundos que estimulam o raciocínio rápido e a curiosidade.
      </p>
      <p>
        Todas as perguntas estão organizadas em quatro temas essenciais — Conhecimentos Gerais, Geografia, Ciência e História — com explicações breves após cada resposta para que aprenda enquanto joga.
      </p>
      <p>
        Não necessita de criar conta nem de instalar qualquer aplicação: basta escolher uma categoria e começar de imediato.
      </p>
    `,
  },
  privacidade: {
    title: 'Privacidade e Dados Locais',
    html: `
      <p>
        O QuizRapido respeita integralmente a sua privacidade. Esta aplicação funciona diretamente no seu navegador sem recolha de dados pessoais, sem rastreadores publicitários e sem cookies de terceiros.
      </p>
      <p>
        Apenas a sua melhor pontuação pessoal é guardada localmente no armazenamento do navegador (<em>localStorage</em>) para que possa acompanhar a sua evolução entre rondas.
      </p>
      <p>
        Pode limpar essa pontuação a qualquer momento através das definições de limpeza de dados do seu navegador.
      </p>
    `,
  },
  contacto: {
    title: 'Contacto',
    html: `
      <p>
        Tem sugestões de novas perguntas, correções ou feedback sobre o QuizRapido? Envie-nos uma mensagem abaixo.
      </p>
      <form id="contact-form" class="contact-form">
        <div class="form-field">
          <label for="contact-name">Nome</label>
          <input id="contact-name" name="name" type="text" required placeholder="O seu nome" />
        </div>
        <div class="form-field">
          <label for="contact-email">E-mail</label>
          <input id="contact-email" name="email" type="email" required placeholder="nome@exemplo.pt" />
        </div>
        <div class="form-field">
          <label for="contact-message">Mensagem</label>
          <textarea id="contact-message" name="message" rows="3" required placeholder="Escreva a sua sugestão ou dúvida..."></textarea>
        </div>
        <button type="submit" class="btn btn-amber">Enviar Mensagem</button>
        <div id="contact-feedback" class="form-feedback" hidden>
          Obrigado pela sua mensagem! Agradecemos o contributo para melhorar o QuizRapido.
        </div>
      </form>
    `,
  },
};

function initApp() {
  const quiz = new QuizController();

  // Botão "Jogar Agora" do cabeçalho
  const headerStartBtn = document.getElementById('header-start-btn');
  headerStartBtn?.addEventListener('click', () => {
    document.getElementById('quiz-palco')?.scrollIntoView({ behavior: 'smooth' });
    quiz.startRound();
  });

  // Cartões de acesso rápido na secção de categorias
  const quickCategoryCards = document.querySelectorAll('[data-quick-category]');
  quickCategoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const category = card.getAttribute('data-quick-category') || 'todas';
      document.getElementById('quiz-palco')?.scrollIntoView({ behavior: 'smooth' });
      quiz.startRound(category);
    });
  });

  // Alternador de som
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const soundLabelEl = document.getElementById('sound-toggle-label');
  const iconOn = soundToggleBtn?.querySelector('.icon-sound-on');
  const iconOff = soundToggleBtn?.querySelector('.icon-sound-off');

  let soundEnabled = true;
  soundToggleBtn?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    quizAudio.setEnabled(soundEnabled);
    soundToggleBtn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
    if (soundLabelEl) {
      soundLabelEl.textContent = soundEnabled ? 'Som ligado' : 'Som desligado';
    }
    if (iconOn instanceof SVGElement) iconOn.toggleAttribute('hidden', !soundEnabled);
    if (iconOff instanceof SVGElement) iconOff.toggleAttribute('hidden', soundEnabled);
  });

  // Navegação suave para âncoras internas
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetKey = link.getAttribute('data-nav');
      if (!targetKey) return;
      const targetEl = document.getElementById(targetKey);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Modal informativo (Sobre / Privacidade / Contacto)
  const modalBackdrop = document.getElementById('info-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  let lastTrigger = null;

  function openModal(key, trigger) {
    const content = MODAL_CONTENT[key];
    if (!content || !modalBackdrop || !modalTitle || !modalBody) return;

    lastTrigger = trigger || null;
    modalTitle.textContent = content.title;
    modalBody.innerHTML = content.html;
    modalBackdrop.hidden = false;

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    if (form instanceof HTMLFormElement && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        feedback.hidden = false;
        form.reset();
      });
    }

    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const key = trigger.getAttribute('data-modal-open');
      if (key) {
        openModal(key, trigger);
      }
    });
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  // Atalhos de teclado acessíveis para o jogo e modal
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
      return;
    }

    if (modalBackdrop && !modalBackdrop.hidden) return;

    if (quiz.state === 'PLAYING' && ['1', '2', '3', '4'].includes(event.key)) {
      const idx = Number(event.key) - 1;
      quiz.selectOption(idx);
    } else if (quiz.state === 'FEEDBACK' && event.key === 'Enter') {
      const activeTag = document.activeElement?.tagName;
      if (activeTag !== 'BUTTON') {
        event.preventDefault();
        quiz.advanceQuestion();
      }
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
