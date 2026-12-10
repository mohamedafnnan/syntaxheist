(() => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('[data-site-nav]');

  if (menuButton && navigation) {
    const close = () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      navigation.classList.toggle('is-open', !open);
      menuButton.setAttribute('aria-expanded', String(!open));
      menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
    window.addEventListener('scroll', () => {
      if (menuButton.getAttribute('aria-expanded') === 'true') close();
    }, { passive: true });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        close();
        menuButton.focus();
      }
    });
  }

  // Opt in only after JavaScript is ready so content stays visible if JS fails.
  const revealTargets = document.querySelectorAll('[data-reveal]');
  if (revealTargets.length) {
    document.documentElement.classList.add('has-scroll-reveal');
    const reveal = (element) => {
      element.classList.add('is-revealed');
      element.addEventListener('transitionend', () => element.removeAttribute('data-reveal'), { once: true });
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, instance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            instance.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealTargets.forEach((element) => observer.observe(element));
    } else {
      revealTargets.forEach(reveal);
    }
  }

  const command = document.querySelector('[data-terminal-command]');
  const output = document.querySelector('[data-terminal-output]');
  if (command && output) {
    command.addEventListener('click', () => {
      const open = command.getAttribute('aria-expanded') === 'true';
      output.hidden = open;
      command.setAttribute('aria-expanded', String(!open));
      command.classList.toggle('is-executed', !open);
    });
  }

  const countdown = {
    days: document.querySelector('[data-countdown-days]'),
    hours: document.querySelector('[data-countdown-hours]'),
    minutes: document.querySelector('[data-countdown-minutes]'),
    seconds: document.querySelector('[data-countdown-seconds]'),
    state: document.querySelector('[data-countdown-state]')
  };
  if (countdown.days && countdown.hours && countdown.minutes && countdown.seconds && countdown.state) {
    const start = new Date('2027-03-20T10:00:00+05:30').getTime();
    const end = new Date('2027-03-21T10:00:00+05:30').getTime();
    const update = () => {
      const now = Date.now();
      let remaining;
      if (now < start) {
        countdown.state.textContent = 'Countdown to opening';
        remaining = start - now;
      } else if (now < end) {
        countdown.state.textContent = 'Event in progress / time remaining';
        remaining = end - now;
      } else {
        countdown.state.textContent = 'Event complete';
        remaining = 0;
      }
      const totalSeconds = Math.floor(Math.max(0, remaining) / 1000);
      countdown.days.textContent = String(Math.floor(totalSeconds / 86400)).padStart(2, '0');
      countdown.hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0');
      countdown.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      countdown.seconds.textContent = String(totalSeconds % 60).padStart(2, '0');
    };
    update();
    setInterval(update, 1000);
  }

  const form = document.querySelector('[data-registration-form]');
  const success = document.querySelector('[data-form-success]');
  if (form && success) {
    const teamSize = form.elements.teamSize;
    const members = form.elements.members;
    const hint = document.querySelector('[data-members-hint]');
    const mark = document.querySelector('[data-members-required-mark]');
    const fields = [...form.querySelectorAll('input,select,textarea')];
    const errorFor = (field) => document.querySelector(`[data-error-for="${field.name}"]`);
    const show = (field, message) => {
      const error = errorFor(field);
      if (error) error.textContent = message;
      field.setAttribute('aria-invalid', 'true');
    };
    const clear = (field) => {
      const error = errorFor(field);
      if (error) error.textContent = '';
      field.removeAttribute('aria-invalid');
    };
    const updateMembers = () => {
      const expected = Math.max(0, Number(teamSize.value || 1) - 1);
      members.required = teamSize.value !== '' && expected > 0;
      if (mark) mark.hidden = !members.required;
      if (hint) hint.textContent = members.required
        ? `Enter ${expected} other team member${expected === 1 ? '' : 's'}, one per line, with a name and email address.`
        : 'For teams of 2–4, list each member other than the team lead. Leave blank for a solo build.';
    };
    const validateMembers = () => {
      if (!teamSize.value) return true;
      const expected = Number(teamSize.value) - 1;
      const lines = members.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      if (lines.length !== expected) {
        show(members, expected === 0 ? 'A solo team should leave this field blank.' : `List ${expected} other team member${expected === 1 ? '' : 's'}, one per line.`);
        return false;
      }
      if (!lines.every((line) => {
        const email = line.match(/[^\s@,]+@[^\s@,]+\.[^\s@,]+/);
        return email && line.slice(0, email.index).trim();
      })) {
        show(members, 'Include each person’s name and a valid email address on the same line.');
        return false;
      }
      clear(members);
      return true;
    };
    const validate = (field) => {
      const value = field.type === 'checkbox' ? field.checked : field.value.trim();
      if (field.required && (field.type === 'checkbox' ? !value : value === '')) {
        show(field, field.type === 'checkbox' ? 'Confirm the details and event rules to continue.' : 'This field is required.');
        return false;
      }
      if (field.type === 'email' && value && !field.validity.valid) {
        show(field, 'Enter a valid email address.');
        return false;
      }
      if (field.name === 'contactNumber' && value) {
        const digits = String(value).replace(/\D/g, '').length;
        if (!/^\+?[0-9\s().-]+$/.test(value) || digits < 7 || digits > 15) {
          show(field, 'Use a valid number with 7–15 digits; spaces, brackets, hyphens, and a leading + are allowed.');
          return false;
        }
      }
      if (field.name === 'members') return validateMembers();
      clear(field);
      return true;
    };
    updateMembers();
    teamSize.addEventListener('change', () => {
      updateMembers();
      if (members.value.trim() || members.hasAttribute('aria-invalid')) validate(members);
    });
    fields.forEach((field) => {
      field.addEventListener('input', () => { if (field.hasAttribute('aria-invalid')) validate(field); });
      field.addEventListener('change', () => { if (field.hasAttribute('aria-invalid')) validate(field); });
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!fields.map(validate).every(Boolean)) {
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });
  }
})();
