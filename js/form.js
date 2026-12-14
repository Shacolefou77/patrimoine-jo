(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  // === ENDPOINT À CONFIGURER ===
  // Pour activer l'envoi réel, créez un compte gratuit sur https://formspree.io
  // et remplacez la valeur ci-dessous par votre endpoint Formspree.
  // Tant que cette valeur est vide, le formulaire affiche un message d'erreur :
  // on ne confirme jamais une demande qui n'a pas été envoyée.
  const FORMSPREE_ENDPOINT = ''; // À RENSEIGNER avec le nouveau formulaire Formspree

  const FLOWS = {
    normal: ['objectifs', 'capital', 'epargne', 'age', 'residence', 'coordonnees'],
    avecFiscalite: ['objectifs', 'capital', 'epargne', 'fiscalite', 'age', 'residence', 'coordonnees'],
    fiscaliteSeule: ['objectifs', 'fiscalite', 'age', 'residence', 'coordonnees'],
    succession: ['objectifs', 'succession', 'coordonnees'],
  };

  const state = {
    flow: FLOWS.normal,
    index: 0,
    answers: {
      objectifs: [],
    },
  };

  const slides = form.querySelectorAll('.form-slide');
  const progressBar = document.getElementById('form-progress-bar');

  function showSlide(name) {
    slides.forEach((s) => (s.hidden = s.dataset.slide !== name));
    updateProgress();
    window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
  }

  function updateProgress() {
    const total = state.flow.length + 1; // +1 pour le success
    const current = state.index + 1;
    const pct = Math.min(100, (current / total) * 100);
    if (progressBar) progressBar.style.width = pct + '%';
  }

  function currentSlideName() {
    return state.flow[state.index];
  }

  function determineFlow() {
    const objs = state.answers.objectifs || [];
    // Cas 1 : un seul objectif sélectionné
    if (objs.length === 1) {
      if (objs[0] === 'fiscalite') return FLOWS.fiscaliteSeule;
      if (objs[0] === 'succession') return FLOWS.succession;
    }
    // Cas 2 : fiscalité fait partie d'une sélection multiple
    if (objs.includes('fiscalite')) return FLOWS.avecFiscalite;
    // Cas 3 : flux normal
    return FLOWS.normal;
  }

  function goNext() {
    if (state.index === 0) {
      // Après les objectifs : on recalcule le flow
      state.flow = determineFlow();
    }
    state.index++;
    if (state.index >= state.flow.length) {
      submitForm();
      return;
    }
    showSlide(currentSlideName());
  }

  function goBack() {
    if (state.index === 0) return;
    state.index--;
    showSlide(currentSlideName());
  }

  // === SÉLECTION DES OPTIONS ===
  form.addEventListener('click', function (e) {
    const opt = e.target.closest('.form-option');
    if (!opt) return;
    const slide = opt.closest('.form-slide');
    const slideName = slide.dataset.slide;
    const multi = slide.dataset.multi === 'true';
    const value = opt.dataset.value;

    if (multi) {
      // Multi-sélection (objectifs)
      opt.classList.toggle('is-selected');
      const allSelected = slide.querySelectorAll('.form-option.is-selected');
      state.answers[slideName] = Array.from(allSelected).map((b) => b.dataset.value);
    } else {
      // Sélection unique : on désélectionne les autres
      slide.querySelectorAll('.form-option').forEach((b) => b.classList.remove('is-selected'));
      opt.classList.add('is-selected');
      state.answers[slideName] = value;
    }

    // Activer / désactiver le bouton Continuer
    const nextBtn = slide.querySelector('.form-next');
    if (nextBtn) {
      const hasSelection = slide.querySelectorAll('.form-option.is-selected').length > 0;
      nextBtn.disabled = !hasSelection;
    }
  });

  // === NAVIGATION ===
  form.addEventListener('click', function (e) {
    if (e.target.classList.contains('form-next')) {
      e.preventDefault();
      const slide = e.target.closest('.form-slide');
      const slideName = slide.dataset.slide;
      // Pour la slide succession (textarea requis), capter la valeur et bloquer si vide
      if (slideName === 'succession') {
        const textarea = slide.querySelector('textarea');
        if (textarea) {
          state.answers[slideName] = textarea.value.trim();
          if (!state.answers[slideName]) return;
        }
      }
      // Pour la slide coordonnées, capter les inputs (requis) + textarea libre (facultatif)
      if (slideName === 'coordonnees') {
        const fields = slide.querySelectorAll('input[name]');
        const data = {};
        for (const f of fields) {
          if (!f.value.trim()) {
            f.focus();
            return;
          }
          data[f.name] = f.value.trim();
        }
        const messageTextarea = slide.querySelector('textarea[name="message_libre"]');
        if (messageTextarea) {
          data.message_libre = messageTextarea.value.trim();
        }
        state.answers.coordonnees = data;
      }
      goNext();
    }
    if (e.target.classList.contains('form-back')) {
      e.preventDefault();
      goBack();
    }
  });

  // === Validation textarea (succession) en temps réel ===
  form.addEventListener('input', function (e) {
    if (e.target.tagName === 'TEXTAREA') {
      const slide = e.target.closest('.form-slide');
      // Le textarea de la slide coordonnees est facultatif : ne pas l'utiliser pour bloquer le bouton
      if (slide.dataset.slide === 'coordonnees') return;
      const nextBtn = slide.querySelector('.form-next');
      if (nextBtn) nextBtn.disabled = !e.target.value.trim();
    }
    if (e.target.tagName === 'INPUT') {
      const slide = e.target.closest('.form-slide');
      if (slide.dataset.slide === 'coordonnees') {
        const inputs = slide.querySelectorAll('input[name]');
        const allFilled = Array.from(inputs).every((i) => i.value.trim());
        const nextBtn = slide.querySelector('.form-next');
        if (nextBtn) nextBtn.disabled = !allFilled;
      }
    }
  });

  // === SOUMISSION ===
  function submitForm() {
    const errorMsg = document.getElementById('form-error');
    const sendBtn = form.querySelector('[data-slide="coordonnees"] .form-next');
    if (errorMsg) errorMsg.hidden = true;

    // En cas d'échec : on reste sur les coordonnées, réponses conservées
    function showError() {
      state.index = state.flow.length - 1;
      if (sendBtn) sendBtn.disabled = false;
      if (errorMsg) errorMsg.hidden = false;
    }

    // Construire un message texte lisible pour Johan
    const message = formatMessage(state.answers);

    if (FORMSPREE_ENDPOINT) {
      // Envoi réel via Formspree
      const coords = state.answers.coordonnees || {};
      const payload = {
        prenom: coords.prenom || '',
        nom: coords.nom || '',
        email: coords.email || '',
        telephone: coords.telephone || '',
        code_postal: coords.code_postal || '',
        message_libre: coords.message_libre || '',
        message: message,
        _subject: 'Nouvelle demande de contact, site Johan Demoncy',
      };
      if (sendBtn) sendBtn.disabled = true; // évite un double envoi
      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then((r) => {
          if (!r.ok) throw new Error('Envoi refusé : ' + r.status);
          showSuccess();
        })
        .catch(showError);
    } else {
      showError();
    }
  }

  function showSuccess() {
    slides.forEach((s) => (s.hidden = true));
    const successSlide = form.querySelector('[data-slide="success"]');
    if (successSlide) successSlide.hidden = false;
    if (progressBar) progressBar.style.width = '100%';
    window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
  }

  function formatMessage(answers) {
    const labels = {
      bilan: 'Faire un bilan de son patrimoine',
      developper: 'Investir et développer son patrimoine',
      retraite: 'Préparer sa retraite',
      projet: 'Financer un projet',
      fiscalite: 'Optimiser sa fiscalité',
      immobilier: 'Investir dans l\'immobilier',
      succession: 'Préparer sa succession et sa transmission',
      revenus: 'Générer des revenus complémentaires',
    };
    const lines = [];
    if (answers.objectifs && answers.objectifs.length) {
      lines.push('Objectifs : ' + answers.objectifs.map((o) => labels[o] || o).join(', '));
    }
    if (answers.fiscalite) lines.push('Impôts annuels : ' + answers.fiscalite);
    if (answers.succession) lines.push('Besoin succession : ' + answers.succession);
    if (answers.capital) lines.push('Capital disponible : ' + answers.capital);
    if (answers.epargne) lines.push('Épargne mensuelle : ' + answers.epargne);
    if (answers.age) lines.push('Âge : ' + answers.age);
    if (answers.residence) lines.push('Résidence principale : ' + answers.residence);
    if (answers.coordonnees && answers.coordonnees.message_libre) {
      lines.push('');
      lines.push('Message libre du visiteur :');
      lines.push(answers.coordonnees.message_libre);
    }
    return lines.join('\n');
  }

  // === INIT ===
  showSlide('objectifs');
})();
