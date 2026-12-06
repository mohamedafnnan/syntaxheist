(() => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('[data-site-nav]');

  if (menuButton && navigation) {
    const closeNavigation = () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };

    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      navigation.classList.toggle('is-open', !isOpen);
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNavigation);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeNavigation();
        menuButton.focus();
      }
    });
  }

  const command = document.querySelector('[data-terminal-command]');
  const terminalOutput = document.querySelector('[data-terminal-output]');

  if (command && terminalOutput) {
    command.addEventListener('click', () => {
      const isOpen = command.getAttribute('aria-expanded') === 'true';
      terminalOutput.hidden = isOpen;
      command.setAttribute('aria-expanded', String(!isOpen));
      command.classList.toggle('is-executed', !isOpen);
    });
  }

  const countdown = {
    days: document.querySelector('[data-countdown-days]'),
    hours: document.querySelector('[data-countdown-hours]'),
    minutes: document.querySelector('[data-countdown-minutes]'),
    state: document.querySelector('[data-countdown-state]')
  };

  if (countdown.days && countdown.hours && countdown.minutes && countdown.state) {
    const startsAt = new Date('2027-03-20T10:00:00+05:30').getTime();
    const endsAt = new Date('2027-03-21T10:00:00+05:30').getTime();
    const pad = (value) => String(value).padStart(2, '0');

    const updateCountdown = () => {
      const now = Date.now();
      let remaining;

      if (now < startsAt) {
        countdown.state.textContent = 'Countdown to opening';
        remaining = startsAt - now;
      } else if (now < endsAt) {
        countdown.state.textContent = 'Event in progress / time remaining';
        remaining = endsAt - now;
      } else {
        countdown.state.textContent = 'Event complete';
        remaining = 0;
      }

      const totalMinutes = Math.floor(remaining / 60000);
      countdown.days.textContent = String(Math.floor(totalMinutes / 1440)).padStart(2, '0');
      countdown.hours.textContent = pad(Math.floor((totalMinutes % 1440) / 60));
      countdown.minutes.textContent = pad(totalMinutes % 60);
    };

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  const form = document.querySelector('[data-registration-form]');
  const success = document.querySelector('[data-form-success]');

  if (form && success) {
    const teamSize = form.elements.teamSize;
    const members = form.elements.members;
    const membersHint = document.querySelector('[data-members-hint]');
    const membersRequiredMark = document.querySelector('[data-members-required-mark]');
    const fields = Array.from(form.querySelectorAll('input, select, textarea'));
    const errorElement = (field) => document.querySelector(`[data-error-for="${field.name}"]`);

    const showError = (field, message) => {
      const error = errorElement(field);
      if (!error) return;
      error.textContent = message;
      field.setAttribute('aria-invalid', 'true');
    };

    const clearError = (field) => {
      const error = errorElement(field);
      if (error) error.textContent = '';
      field.removeAttribute('aria-invalid');
    };

    const updateMembersRequirement = () => {
      const expected = Math.max(0, Number(teamSize.value || 1) - 1);
      members.required = teamSize.value !== '' && expected > 0;
      if (membersRequiredMark) membersRequiredMark.hidden = !members.required;
      if (membersHint) {
        membersHint.textContent = members.required
          ? `Enter ${expected} other team member${expected === 1 ? '' : 's'}, one per line, with a name and email address.`
          : 'For teams of 2–4, list each member other than the team lead. Leave blank for a solo build.';
      }
    };

    const validateMemberDetails = () => {
      if (!teamSize.value) return true;
      const expected = Number(teamSize.value) - 1;
      const lines = members.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

      if (lines.length !== expected) {
        const message = expected === 0
          ? 'A solo team should leave this field blank.'
          : `List ${expected} other team member${expected === 1 ? '' : 's'}, one per line.`;
        showError(members, message);
        return false;
      }

      const lineHasNameAndEmail = lines.every((line) => {
        const email = line.match(/[^\s@,]+@[^\s@,]+\.[^\s@,]+/);
        return email && line.slice(0, email.index).trim().length > 0;
      });

      if (!lineHasNameAndEmail) {
        showError(members, 'Include each person’s name and a valid email address on the same line.');
        return false;
      }

      clearError(members);
      return true;
    };

    const validateField = (field) => {
      const value = field.type === 'checkbox' ? field.checked : field.value.trim();
      if (field.required && (field.type === 'checkbox' ? !value : value === '')) {
        showError(field, field.type === 'checkbox' ? 'Confirm the details and event rules to continue.' : 'This field is required.');
        return false;
      }

      if (field.type === 'email' && value && !field.validity.valid) {
        showError(field, 'Enter a valid email address.');
        return false;
      }

      if (field.name === 'contactNumber' && value) {
        const digits = String(value).replace(/\D/g, '').length;
        if (!/^\+?[0-9\s().-]+$/.test(value) || digits < 7 || digits > 15) {
          showError(field, 'Use a valid number with 7–15 digits; spaces, brackets, hyphens, and a leading + are allowed.');
          return false;
        }
      }

      if (field.name === 'members') return validateMemberDetails();
      clearError(field);
      return true;
    };

    updateMembersRequirement();
    teamSize.addEventListener('change', () => {
      updateMembersRequirement();
      if (members.value.trim() || members.hasAttribute('aria-invalid')) validateField(members);
    });

    fields.forEach((field) => {
      field.addEventListener('input', () => {
        if (field.hasAttribute('aria-invalid')) validateField(field);
      });
      field.addEventListener('change', () => {
        if (field.hasAttribute('aria-invalid')) validateField(field);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const valid = fields.map(validateField).every(Boolean);
      if (!valid) {
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }

      form.hidden = true;
      success.hidden = false;
      success.focus();
    });
  }
})();
