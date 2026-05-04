/* ═══════════════════════════════════════
   MOLROS AI — ENHANCED INTERACTIONS
   Flow Animation, ROI Calculator,
   Pilot Form, Extended Reveals
   ═══════════════════════════════════════ */

/* ─── LOOPING FLOW ANIMATION ─── */
(function () {
  const steps = document.querySelectorAll('.flow-step');
  const segs = document.querySelectorAll('.flow-progress-seg');
  const result = document.getElementById('flow-result');
  if (!steps.length) return;

  const STEP_DURATION = 2200;
  const RESULT_PAUSE = 2800;
  const RESET_PAUSE = 800;
  let current = -1;
  let timer = null;

  function reset() {
    steps.forEach(s => { s.classList.remove('active', 'done'); });
    segs.forEach(s => { s.classList.remove('active', 'done'); });
    if (result) result.classList.remove('show');
    current = -1;
  }

  function advance() {
    current++;

    if (current >= steps.length) {
      // Show result
      if (result) result.classList.add('show');
      timer = setTimeout(() => {
        reset();
        timer = setTimeout(advance, RESET_PAUSE);
      }, RESULT_PAUSE);
      return;
    }

    // Mark previous steps as done
    steps.forEach((s, i) => {
      s.classList.remove('active');
      if (i < current) s.classList.add('done');
    });
    segs.forEach((s, i) => {
      s.classList.remove('active');
      if (i < current) s.classList.add('done');
    });

    // Activate current
    steps[current].classList.add('active');
    segs[current].classList.add('active');

    timer = setTimeout(advance, STEP_DURATION);
  }

  // Start immediately on load
  reset();
  timer = setTimeout(advance, 600);
})();

/* ─── ROI CALCULATOR ─── */
(function () {
  const formulaSlider = document.getElementById('roi-formulas');
  const chemistSlider = document.getElementById('roi-chemists');
  const formulaVal = document.getElementById('roi-formulas-val');
  const chemistVal = document.getElementById('roi-chemists-val');
  const hoursSaved = document.getElementById('roi-hours');
  const costSaved = document.getElementById('roi-cost');
  const cycleSaved = document.getElementById('roi-cycle');

  if (!formulaSlider || !chemistSlider) return;

  function calc() {
    const formulas = parseInt(formulaSlider.value);
    const chemists = parseInt(chemistSlider.value);

    // Update displayed slider values
    formulaVal.textContent = formulas.toLocaleString();
    chemistVal.textContent = chemists;

    // --- Hours saved ---
    // ~80 chemist-hours per formula for manual reformulation.
    // Molros targets ~60% reduction in that bench work.
    const manualHoursPerFormula = 80;
    const reductionFactor = 0.6;
    const totalHoursSaved = Math.round(formulas * manualHoursPerFormula * reductionFactor);

    // --- Cost savings ---
    // $45/hr weighted global mid-range loaded cost.
    const hourlyRate = 45;
    const totalCostSaved = totalHoursSaved * hourlyRate;

    // --- Team capacity freed ---
    // Your team's total annual capacity = chemists × 2,080 hrs/yr.
    // Shows what % of your team's time Molros frees up.
    const teamCapacity = chemists * 2080;
    const capacityPercent = Math.min(100, Math.round((totalHoursSaved / teamCapacity) * 100));

    // Update the DOM
    hoursSaved.textContent = totalHoursSaved.toLocaleString();

    if (totalCostSaved >= 1000000) {
      costSaved.textContent = '$' + (totalCostSaved / 1000000).toFixed(1) + 'M';
    } else {
      costSaved.textContent = '$' + Math.round(totalCostSaved / 1000) + 'K';
    }

    // Show team capacity freed — this makes the chemist slider meaningful
    cycleSaved.textContent = capacityPercent + '%';
  }

  formulaSlider.addEventListener('input', calc);
  chemistSlider.addEventListener('input', calc);

  // Initial calculation
  calc();
})();


/* ─── PILOT FORM HANDLER ─── */
(function () {
  const form = document.getElementById('pilot-form');
  const successEl = document.getElementById('form-success');
  const submitBtn = form ? form.querySelector('.pilot-submit') : null;
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent the default form redirect

    if (submitBtn) {
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
    }

    const formData = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        // Show success inline
        form.style.display = 'none';
        if (successEl) successEl.classList.add('show');
        
        // Show full-screen popup modal
        showSuccessModal();
      } else {
        alert('Oops! There was a problem submitting your form. Please try again.');
        if (submitBtn) {
          submitBtn.textContent = 'Submit Pilot Application';
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
        }
      }
    })
    .catch(error => {
      alert('Oops! There was a problem submitting your form. Please try again.');
      if (submitBtn) {
        submitBtn.textContent = 'Submit Pilot Application';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
    });
  });

  function showSuccessModal() {
    const modal = document.createElement('div');
    modal.className = 'success-modal-overlay';
    modal.innerHTML = `
      <div class="success-modal-content">
        <div class="success-modal-icon">✓</div>
        <h3 class="success-modal-title">Application Received</h3>
        <p class="success-modal-text">Thank you for your interest in Molros AI. We have received your details and will get back to you within 48 hours.</p>
        <button class="success-modal-btn" onclick="this.closest('.success-modal-overlay').remove()">Done</button>
      </div>
    `;
    document.body.appendChild(modal);

    // Trigger animation
    setTimeout(() => {
      modal.classList.add('visible');
    }, 10);
  }
})();


/* ─── ENHANCED SCROLL REVEALS (for new sections) ─── */
(function () {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
})();


/* ─── SMOOTH SCROLL FOR NAV LINKS ─── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
