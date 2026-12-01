import { quizAudio } from './audio.js';
import { getDeckForCategory } from './questions.js';

const ROUND_DURATION_SECONDS = 45;
const STORAGE_KEY_BEST = 'quizrapido_best_score_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Formata segundos inteiros em formato M:SS.
 * @param {number} totalSeconds
 * @returns {string}
 */
function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export class QuizController {
  constructor() {
    /** @type {'HOME' | 'PLAYING' | 'FEEDBACK' | 'SUMMARY'} */
    this.state = 'HOME';
    this.selectedCategory = 'todas';
    this.deck = [];
    this.currentIndex = 0;

    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.answeredCount = 0;
    this.correctCount = 0;
    this.history = [];

    this.remainingSeconds = ROUND_DURATION_SECONDS;
    this.roundStartMs = 0;
    this.lastWholeSecond = ROUND_DURATION_SECONDS;
    this.timerInterval = null;
    this.bestScore = this._loadBestScore();

    this._cacheDom();
    this._bindEvents();
    this._updateHomeBestScore();
  }

  _cacheDom() {
    this.viewHome = document.getElementById('view-home');
    this.viewPlaying = document.getElementById('view-playing');
    this.viewSummary = document.getElementById('view-summary');

    this.homeBestScoreEl = document.getElementById('home-best-score');
    this.categoryButtons = Array.from(document.querySelectorAll('#category-selector .cat-btn'));
    this.startBtn = document.getElementById('start-quiz-btn');

    this.hudCategoryEl = document.getElementById('hud-category');
    this.hudQuestionCountEl = document.getElementById('hud-question-count');
    this.hudScoreEl = document.getElementById('hud-score-value');
    this.hudStreakEl = document.getElementById('hud-streak-value');

    this.timerDisplayEl = document.getElementById('timer-display');
    this.timerTextEl = document.getElementById('timer-text');
    this.timerWarningEl = document.getElementById('timer-warning-label');
    this.timerProgressBarEl = document.getElementById('timer-progressbar');
    this.timerProgressFillEl = document.getElementById('timer-progress-fill');
    this.accuracyLiveEl = document.getElementById('accuracy-live');

    this.questionTextEl = document.getElementById('question-text');
    this.optionsListEl = document.getElementById('options-list');
    this.feedbackBarEl = document.getElementById('feedback-bar');
    this.feedbackStatusEl = document.getElementById('feedback-status');
    this.feedbackExplanationEl = document.getElementById('feedback-explanation');
    this.nextQuestionBtn = document.getElementById('next-question-btn');

    this.summaryCategoryEl = document.getElementById('summary-category-label');
    this.summaryEndReasonEl = document.getElementById('summary-end-reason');
    this.summaryRecordNoteEl = document.getElementById('summary-record-note');
    this.summaryTitleEl = document.getElementById('summary-title');
    this.summarySubtitleEl = document.getElementById('summary-subtitle');
    this.summaryScoreEl = document.getElementById('summary-score');
    this.summaryAccuracyEl = document.getElementById('summary-accuracy');
    this.summaryRatioEl = document.getElementById('summary-correct-ratio');
    this.summaryTimeEl = document.getElementById('summary-time');
    this.summaryStreakEl = document.getElementById('summary-streak');
    this.summaryReviewSectionEl = document.getElementById('summary-review-section');
    this.summaryReviewListEl = document.getElementById('summary-review-list');
    this.playAgainBtn = document.getElementById('play-again-btn');
    this.changeCategoryBtn = document.getElementById('change-category-btn');
  }

  _bindEvents() {
    this.categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.category || 'todas';
        this.selectCategory(category);
      });
    });

    this.startBtn?.addEventListener('click', () => this.startRound());
    this.nextQuestionBtn?.addEventListener('click', () => this.advanceQuestion());
    this.playAgainBtn?.addEventListener('click', () => this.startRound());
    this.changeCategoryBtn?.addEventListener('click', () => this.showHome());
  }

  /**
   * @returns {number}
   */
  _loadBestScore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BEST);
      const parsed = Number(raw);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      return 0;
    }
  }

  /**
   * @param {number} score
   */
  _saveBestScore(score) {
    try {
      localStorage.setItem(STORAGE_KEY_BEST, String(score));
    } catch {
      // Ignora caso localStorage esteja indisponível
    }
  }

  _updateHomeBestScore() {
    if (this.homeBestScoreEl) {
      this.homeBestScoreEl.textContent = `Recorde: ${this.bestScore} pts`;
    }
  }

  /**
   * Seleciona uma categoria na interface inicial.
   * @param {string} category
   */
  selectCategory(category) {
    this.selectedCategory = category;
    this.categoryButtons.forEach((btn) => {
      const isSelected = btn.dataset.category === category;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    });
  }

  /**
   * Volta ao ecrã inicial limpando qualquer temporizador ativo.
   */
  showHome() {
    this._stopTimer();
    this.state = 'HOME';
    this._switchView(this.viewHome);
    this._updateHomeBestScore();
  }

  /**
   * Inicia uma nova ronda de 45 segundos.
   * @param {string} [overrideCategory]
   */
  startRound(overrideCategory) {
    if (overrideCategory) {
      this.selectCategory(overrideCategory);
    }

    this._stopTimer();
    this.deck = getDeckForCategory(this.selectedCategory);
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.answeredCount = 0;
    this.correctCount = 0;
    this.history = [];
    this.remainingSeconds = ROUND_DURATION_SECONDS;
    this.lastWholeSecond = ROUND_DURATION_SECONDS;
    this.roundStartMs = performance.now();

    this.state = 'PLAYING';
    this._switchView(this.viewPlaying);
    this._updateHud();
    this._renderTimerVisuals(ROUND_DURATION_SECONDS);
    this._renderQuestion();
    this._startTimer();
  }

  /**
   * @param {HTMLElement | null} targetView
   */
  _switchView(targetView) {
    [this.viewHome, this.viewPlaying, this.viewSummary].forEach((view) => {
      if (!view) return;
      const active = view === targetView;
      view.hidden = !active;
      view.classList.toggle('is-active', active);
    });
  }

  _startTimer() {
    this._stopTimer();
    this.timerInterval = window.setInterval(() => {
      const elapsedSec = (performance.now() - this.roundStartMs) / 1000;
      this.remainingSeconds = Math.max(0, ROUND_DURATION_SECONDS - elapsedSec);

      const wholeRemaining = Math.ceil(this.remainingSeconds);
      if (wholeRemaining < this.lastWholeSecond && wholeRemaining > 0 && wholeRemaining <= 5) {
        quizAudio.playTick();
      }
      this.lastWholeSecond = wholeRemaining;

      this._renderTimerVisuals(this.remainingSeconds);

      if (this.remainingSeconds <= 0) {
        this.finishRound('Tempo esgotado');
      }
    }, 100);
  }

  _stopTimer() {
    if (this.timerInterval !== null) {
      window.clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  /**
   * @param {number} secondsLeft
   */
  _renderTimerVisuals(secondsLeft) {
    const whole = Math.max(0, Math.ceil(secondsLeft));
    const ratio = Math.max(0, Math.min(1, secondsLeft / ROUND_DURATION_SECONDS));
    const isUrgent = whole <= 10 && whole > 0;

    if (this.timerTextEl) {
      this.timerTextEl.textContent = `${formatClock(whole)} Segundos`;
    }
    if (this.timerDisplayEl) {
      this.timerDisplayEl.classList.toggle('is-urgent', isUrgent);
    }
    if (this.timerWarningEl) {
      this.timerWarningEl.hidden = !isUrgent;
    }
    if (this.timerProgressBarEl) {
      this.timerProgressBarEl.setAttribute('aria-valuenow', String(whole));
    }
    if (this.timerProgressFillEl) {
      this.timerProgressFillEl.style.transform = `scaleX(${ratio})`;
      this.timerProgressFillEl.classList.toggle('is-urgent', isUrgent);
    }
  }

  _updateHud() {
    const currentQuestion = this.deck[this.currentIndex];
    if (this.hudCategoryEl && currentQuestion) {
      this.hudCategoryEl.textContent = currentQuestion.category;
    }
    if (this.hudQuestionCountEl) {
      this.hudQuestionCountEl.textContent = `Pergunta ${this.currentIndex + 1}`;
    }
    if (this.hudScoreEl) {
      this.hudScoreEl.textContent = String(this.score);
    }
    if (this.hudStreakEl) {
      this.hudStreakEl.textContent = `${this.streak}x`;
    }
    if (this.accuracyLiveEl) {
      const label = this.correctCount === 1 ? 'certa' : 'certas';
      this.accuracyLiveEl.textContent = `${this.correctCount} ${label}`;
    }
  }

  _renderQuestion() {
    const item = this.deck[this.currentIndex];
    if (!item || !this.optionsListEl || !this.questionTextEl) return;

    this.state = 'PLAYING';
    this.questionTextEl.textContent = item.question;
    this.optionsListEl.innerHTML = '';

    if (this.feedbackBarEl) {
      this.feedbackBarEl.hidden = true;
    }

    item.options.forEach((optionText, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(index);

      const mainWrap = document.createElement('span');
      mainWrap.className = 'option-main';

      const letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = OPTION_LETTERS[index];

      const text = document.createElement('span');
      text.className = 'option-text';
      text.textContent = optionText;

      mainWrap.append(letter, text);

      const stateTag = document.createElement('span');
      stateTag.className = 'option-state-tag';
      stateTag.hidden = true;

      btn.append(mainWrap, stateTag);
      btn.addEventListener('click', () => this.selectOption(index));
      this.optionsListEl.appendChild(btn);
    });

    this._updateHud();
  }

  /**
   * Avalia a opção selecionada e apresenta feedback imediato.
   * @param {number} selectedIndex
   */
  selectOption(selectedIndex) {
    if (this.state !== 'PLAYING') return;
    const item = this.deck[this.currentIndex];
    if (!item || !this.optionsListEl) return;

    this.state = 'FEEDBACK';
    this.answeredCount += 1;
    const isCorrect = selectedIndex === item.correctIndex;

    if (isCorrect) {
      this.correctCount += 1;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const bonus = this.streak >= 2 ? 5 : 0;
      this.score += 10 + bonus;
      quizAudio.playCorrect();
    } else {
      this.streak = 0;
      quizAudio.playWrong();
    }

    this.history.push({
      question: item.question,
      correctAnswer: item.options[item.correctIndex],
      isCorrect,
    });

    const buttons = Array.from(this.optionsListEl.querySelectorAll('.option-btn'));
    buttons.forEach((btn, idx) => {
      btn.setAttribute('disabled', 'true');
      const tag = btn.querySelector('.option-state-tag');

      if (idx === item.correctIndex) {
        btn.classList.add('is-correct');
        if (tag) {
          tag.hidden = false;
          tag.textContent = isCorrect && idx === selectedIndex ? '✓ Correto' : '✓ Resposta certa';
        }
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add('is-wrong');
        if (tag) {
          tag.hidden = false;
          tag.textContent = '✕ Incorreto';
        }
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    this._updateHud();

    if (this.feedbackBarEl && this.feedbackStatusEl && this.feedbackExplanationEl) {
      this.feedbackStatusEl.textContent = isCorrect
        ? this.streak >= 2
          ? `Correto! +15 pontos (sequência ${this.streak}x)`
          : 'Correto! +10 pontos'
        : 'Incorreto. Veja a resposta certa acima.';
      this.feedbackStatusEl.classList.toggle('is-wrong', !isCorrect);
      this.feedbackExplanationEl.textContent = item.explanation;
      this.feedbackBarEl.hidden = false;
    }

    if (this.nextQuestionBtn) {
      const isLast = this.currentIndex >= this.deck.length - 1;
      this.nextQuestionBtn.textContent = isLast ? 'Ver Resultado' : 'Próxima Pergunta';
      this.nextQuestionBtn.focus({ preventScroll: true });
    }
  }

  /**
   * Avança para a pergunta seguinte ou termina a ronda se o baralho acabou.
   */
  advanceQuestion() {
    if (this.state !== 'FEEDBACK') return;

    if (this.currentIndex >= this.deck.length - 1) {
      this.finishRound('Baralho concluído');
      return;
    }

    this.currentIndex += 1;
    this._renderQuestion();
  }

  /**
   * Termina a ronda e apresenta o resumo final.
   * @param {string} reason
   */
  finishRound(reason) {
    this._stopTimer();
    this.state = 'SUMMARY';
    quizAudio.playFinish();

    const elapsedSeconds = Math.min(
      ROUND_DURATION_SECONDS,
      Math.max(1, Math.round((performance.now() - this.roundStartMs) / 1000))
    );
    const accuracy =
      this.answeredCount > 0 ? Math.round((this.correctCount / this.answeredCount) * 100) : 0;

    let isNewRecord = false;
    if (this.score > this.bestScore && this.score > 0) {
      this.bestScore = this.score;
      this._saveBestScore(this.bestScore);
      isNewRecord = true;
    }

    if (this.summaryCategoryEl) {
      this.summaryCategoryEl.textContent =
        this.selectedCategory === 'todas' ? 'Todas as Categorias' : this.selectedCategory;
    }
    if (this.summaryEndReasonEl) {
      this.summaryEndReasonEl.textContent = reason;
    }
    if (this.summaryRecordNoteEl) {
      this.summaryRecordNoteEl.hidden = !isNewRecord;
    }

    if (this.summaryTitleEl && this.summarySubtitleEl) {
      if (this.answeredCount === 0) {
        this.summaryTitleEl.textContent = 'O tempo terminou';
        this.summarySubtitleEl.textContent = 'Tente responder mais depressa na próxima tentativa.';
      } else if (accuracy >= 80) {
        this.summaryTitleEl.textContent = 'Excelente desempenho!';
        this.summarySubtitleEl.textContent = 'Respondeu com grande precisão e ritmo rápido.';
      } else if (accuracy >= 50) {
        this.summaryTitleEl.textContent = 'Bom trabalho!';
        this.summarySubtitleEl.textContent = 'Tem uma boa base. Jogue outra ronda para bater o seu recorde.';
      } else {
        this.summaryTitleEl.textContent = 'Ronda concluída';
        this.summarySubtitleEl.textContent = 'Cada tentativa ajuda a memorizar novos factos.';
      }
    }

    if (this.summaryScoreEl) this.summaryScoreEl.textContent = `${this.score} pts`;
    if (this.summaryAccuracyEl) this.summaryAccuracyEl.textContent = `${accuracy}%`;
    if (this.summaryRatioEl) {
      this.summaryRatioEl.textContent = `${this.correctCount} de ${this.answeredCount} certas`;
    }
    if (this.summaryTimeEl) {
      const displayElapsed =
        reason === 'Tempo esgotado' ? formatClock(ROUND_DURATION_SECONDS) : formatClock(elapsedSeconds);
      this.summaryTimeEl.textContent = displayElapsed;
    }
    if (this.summaryStreakEl) this.summaryStreakEl.textContent = `${this.bestStreak}x`;

    this._renderReviewList();
    this._switchView(this.viewSummary);
    this._updateHomeBestScore();
  }

  _renderReviewList() {
    if (!this.summaryReviewSectionEl || !this.summaryReviewListEl) return;

    this.summaryReviewListEl.innerHTML = '';
    if (this.history.length === 0) {
      this.summaryReviewSectionEl.hidden = true;
      return;
    }

    this.summaryReviewSectionEl.hidden = false;
    this.history.forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'review-item';

      const textWrap = document.createElement('div');
      const qEl = document.createElement('p');
      qEl.className = 'review-question';
      qEl.textContent = entry.question;

      const hintEl = document.createElement('span');
      hintEl.className = 'review-answer-hint';
      hintEl.textContent = `Resposta certa: ${entry.correctAnswer}`;

      textWrap.append(qEl, hintEl);

      const badge = document.createElement('span');
      badge.className = `review-badge ${entry.isCorrect ? 'is-right' : 'is-wrong'}`;
      badge.textContent = entry.isCorrect ? '✓ Certa' : '✕ Errada';

      li.append(textWrap, badge);
      this.summaryReviewListEl.appendChild(li);
    });
  }
}
