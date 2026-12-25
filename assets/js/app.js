/* Скрипт интерфейса сайта: меню, поиск, доступность, cookie, формы, заглушки, окно обращения */

(function(){var e=document.querySelectorAll('.rd-reveal');if(!('IntersectionObserver'in window)){e.forEach(function(n){n.classList.add('is-in')});return}var o=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');o.unobserve(x.target)}})},{threshold:.12});e.forEach(function(n){o.observe(n)})})();

/* ============================================================
   НСОШ — интерфейс макета: меню, поиск, доступность, фильтры,
   вкладки, пошаговые формы с черновиком, проверка статуса
   ============================================================ */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var storage = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        /* localStorage может быть недоступен — макет продолжает работать */
      }
    },
    remove: function (key) {
      try {
        window.localStorage.removeItem(key);
      } catch (e) {
        /* no-op */
      }
    }
  };

  var toastTimer = null;

  function showToast(message) {
    var toast = document.querySelector('[data-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 4200);
  }

  /* ---------------- Шапка ---------------- */

  var header = document.querySelector('[data-header]');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Мобильное меню ---------------- */

  var mobileNav = document.querySelector('[data-mobile-nav]');
  var menuOpener = null;

  function openMenu() {
    if (!mobileNav) return;
    menuOpener = document.activeElement;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    var closeBtn = mobileNav.querySelector('[data-menu-close]:not(.mobile-nav__backdrop)');
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (menuOpener) menuOpener.focus();
  }

  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', openMenu);
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (btn) {
    btn.addEventListener('click', closeMenu);
  });

  /* ---------------- Поиск ---------------- */

  var SEARCH_INDEX = [
    { title: 'Об Ассоциации', section: 'О нас', url: 'about.html', desc: 'Миссия, принципы независимости и границы деятельности' },
    { title: 'Сведения и документы', section: 'Открытость', url: 'documents.html', desc: 'Устав, регистрация, реестр положений, годовые отчёты' },
    { title: 'Органы и составы', section: 'Открытость', url: 'bodies.html', desc: 'Общее собрание, Экспертный совет, комиссии, сроки полномочий' },
    { title: 'Финансы', section: 'Открытость', url: 'finance.html', desc: 'Годовой отчёт, использование имущества, взносы и тарифы' },
    { title: 'Экспертиза олимпиад', section: 'Экспертиза', url: 'expertise.html', desc: 'Направления, порядок и критерии экспертизы' },
    { title: 'Методики', section: 'Экспертиза', url: 'methods.html', desc: 'Действующие и архивные методики, история изменений' },
    { title: 'Заключения', section: 'Экспертиза', url: 'reports.html', desc: 'Каталог заключений, статусы, версии и исправления' },
    { title: 'Заключение № Э-2026-041', section: 'Экспертиза', url: 'report.html', desc: 'Пример заключения: резюме, выводы, история версий' },
    { title: 'Инициативная экспертиза', section: 'Экспертиза', url: 'initiative.html', desc: 'Основания, порядок и реестр проведённых проверок' },
    { title: 'Статистика и данные', section: 'Экспертиза', url: 'data.html', desc: 'Ежегодные показатели и открытые данные CSV' },
    { title: 'Общественный контроль', section: 'Контроль', url: 'public-control.html', desc: 'Мониторинг, обсуждения и общественная экспертиза' },
    { title: 'Подать обращение', section: 'Обращения', url: 'appeals.html', desc: 'Заявка на экспертизу, возражение, сообщение о нарушении' },
    { title: 'Проверить статус обращения', section: 'Обращения', url: 'appeals.html#status', desc: 'Этапы, сроки и документы по номеру обращения' },
    { title: 'Сообщить о конфликте интересов', section: 'Обращения', url: 'appeals.html#conflict', desc: 'Анонимный или именной канал для сообщений о давлении' },
    { title: 'Членство', section: 'Членство', url: 'membership.html', desc: 'Условия, взносы, порядок приёма и заявление' },
    { title: 'Конкурсы и вакансии', section: 'Экспертиза', url: 'calls.html', desc: 'Отбор в Экспертный совет и комиссии' },
    { title: 'Редакция', section: 'СМИ', url: 'media.html', desc: 'Новости, аналитика, интервью и исправления' },
    { title: 'Как проверять олимпиадное задание', section: 'Аналитика', url: 'article.html', desc: 'Пять критериев экспертной оценки задания' },
    { title: 'Пресс-центр', section: 'СМИ', url: 'press.html', desc: 'Пресс-релизы, пресс-кит и контакты для СМИ' },
    { title: 'Редакционная политика', section: 'СМИ', url: 'editorial-policy.html', desc: 'Правила для авторов и разграничение материалов' },
    { title: 'Контакты', section: 'Связь', url: 'contacts.html', desc: 'Адрес, почта, график и канал для сообщений о нарушениях' },
    { title: 'Политика обработки персональных данных', section: 'Документы', url: 'privacy.html', desc: 'Какие данные собирает сайт и как их защищает' },
    { title: 'Cookie и аналитика', section: 'Документы', url: 'cookies.html', desc: 'Категории cookie и управление согласием' },
    { title: 'Доступность', section: 'Документы', url: 'accessibility.html', desc: 'WCAG 2.1 AA, версия для слабовидящих, обратная связь' },
    { title: 'Карта сайта', section: 'Навигация', url: 'sitemap.html', desc: 'Все разделы и страницы сайта' }
  ];

  var searchOverlay = document.querySelector('[data-search-overlay]');
  var searchInput = document.querySelector('[data-search-input]');
  var searchResults = document.querySelector('[data-search-results]');
  var searchOpener = null;

  function renderSearch(query) {
    if (!searchResults) return;
    searchResults.innerHTML = '';
    var q = (query || '').trim().toLowerCase();
    var items = q
      ? SEARCH_INDEX.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.section.toLowerCase().indexOf(q) !== -1 ||
            item.desc.toLowerCase().indexOf(q) !== -1
          );
        })
      : SEARCH_INDEX.filter(function (item) {
          return ['Методики', 'Заключения', 'Подать обращение', 'Проверить статус обращения', 'Органы и составы', 'Статистика и данные'].indexOf(item.title) !== -1;
        });

    if (!items.length) {
      var empty = document.createElement('li');
      empty.className = 'search-empty';
      empty.textContent = 'Ничего не найдено. Попробуйте «методика», «заключение» или «членство».';
      searchResults.appendChild(empty);
      return;
    }

    items.slice(0, 10).forEach(function (item) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      var hasSoonDialog = !!document.querySelector('[data-soon-dialog]');
      var isLegalPage = item.url === 'privacy.html' || item.url === 'cookies.html';
      if (hasSoonDialog && !isLegalPage) {
        a.href = '#';
        a.setAttribute('data-soon', '');
      } else {
        a.href = item.url;
      }
      var strong = document.createElement('strong');
      strong.textContent = item.title;
      var desc = document.createElement('span');
      desc.textContent = item.desc;
      var group = document.createElement('span');
      group.className = 'search-group';
      group.textContent = item.section;
      a.appendChild(strong);
      a.appendChild(group);
      a.appendChild(desc);
      li.appendChild(a);
      searchResults.appendChild(li);
    });
  }

  function openSearch() {
    if (!searchOverlay) return;
    searchOpener = document.activeElement;
    searchOverlay.classList.add('is-open');
    searchOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    renderSearch('');
    if (searchInput) {
      searchInput.value = '';
      window.setTimeout(function () {
        searchInput.focus();
      }, 40);
    }
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('is-open');
    searchOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (searchOpener) searchOpener.focus();
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-search-close]').forEach(function (btn) {
    btn.addEventListener('click', closeSearch);
  });
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderSearch(searchInput.value);
    });
  }
  if (searchOverlay) {
    searchOverlay.addEventListener('click', function (event) {
      if (event.target === searchOverlay) closeSearch();
    });
  }
  document.addEventListener('keydown', function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape') {
      if (searchOverlay && searchOverlay.classList.contains('is-open')) closeSearch();
      if (mobileNav && mobileNav.classList.contains('is-open')) closeMenu();
    }
  });

  /* Ловушка фокуса в открытых диалогах */
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Tab') return;
    var dialog = null;
    if (searchOverlay && searchOverlay.classList.contains('is-open')) dialog = searchOverlay;
    if (mobileNav && mobileNav.classList.contains('is-open')) dialog = mobileNav;
    if (!dialog) return;
    var focusables = Array.prototype.slice.call(
      dialog.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ---------------- Настройки доступности ---------------- */

  var a11yKey = 'nsosh-a11y';
  var a11ySettings = storage.get(a11yKey, { large: false, contrast: false, motion: false });
  var a11yPanel = document.getElementById('a11y-panel');
  var a11yToggle = document.querySelector('[data-a11y-toggle]');

  function applyA11y() {
    document.documentElement.classList.toggle('a11y-large', !!a11ySettings.large);
    document.body.classList.toggle('a11y-contrast', !!a11ySettings.contrast);
    document.body.classList.toggle('a11y-no-motion', !!a11ySettings.motion);
    document.querySelectorAll('[data-a11y]').forEach(function (input) {
      input.checked = !!a11ySettings[input.getAttribute('data-a11y')];
    });
  }

  function setA11yPanel(open) {
    if (!a11yPanel || !a11yToggle) return;
    a11yPanel.hidden = !open;
    a11yPanel.classList.toggle('is-open', open);
    a11yToggle.setAttribute('aria-expanded', String(open));
  }

  if (a11yToggle) {
    a11yToggle.addEventListener('click', function () {
      setA11yPanel(a11yPanel.hidden);
    });
  }

  document.querySelectorAll('[data-a11y]').forEach(function (input) {
    input.addEventListener('change', function () {
      a11ySettings[input.getAttribute('data-a11y')] = input.checked;
      storage.set(a11yKey, a11ySettings);
      applyA11y();
    });
  });

  var a11yReset = document.querySelector('[data-a11y-reset]');
  if (a11yReset) {
    a11yReset.addEventListener('click', function () {
      a11ySettings = { large: false, contrast: false, motion: false };
      storage.set(a11yKey, a11ySettings);
      applyA11y();
      showToast('Настройки отображения сброшены.');
    });
  }

  document.addEventListener('click', function (event) {
    if (!a11yPanel || a11yPanel.hidden) return;
    if (a11yPanel.contains(event.target) || (a11yToggle && a11yToggle.contains(event.target))) return;
    setA11yPanel(false);
  });

  applyA11y();

  /* ---------------- Cookie ---------------- */

  var cookieBanner = document.querySelector('[data-cookie]');
  var cookieChoice = storage.get('nsosh-cookie', null);

  function closeCookie(choice) {
    if (!cookieBanner) return;
    cookieBanner.hidden = true;
    if (choice) storage.set('nsosh-cookie', choice);
  }

  if (cookieBanner) {
    if (cookieChoice === null) {
      window.setTimeout(function () {
        cookieBanner.hidden = false;
      }, 900);
    } else {
      cookieBanner.hidden = true;
    }
    var acceptBtn = cookieBanner.querySelector('[data-cookie-accept]');
    var necessaryBtn = cookieBanner.querySelector('[data-cookie-necessary]');
    if (acceptBtn) acceptBtn.addEventListener('click', function () { closeCookie('all'); });
    if (necessaryBtn) necessaryBtn.addEventListener('click', function () { closeCookie('necessary'); });
  }

  /* ---------------- Вкладки ---------------- */

  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    });

    function activate(index, focus) {
      tabs.forEach(function (tab, i) {
        var selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (panels[i]) panels[i].hidden = !selected;
      });
      if (focus && tabs[index]) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activate(i, false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % tabs.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          activate(next, true);
        }
      });
    });

    activate(0, false);
  });

  /* ---------------- Фильтры и поиск по каталогам ---------------- */

  document.querySelectorAll('[data-filter]').forEach(function (root) {
    var items = Array.prototype.slice.call(root.querySelectorAll('[data-item]'));
    var chips = Array.prototype.slice.call(root.querySelectorAll('[data-filter-value]'));
    var search = root.querySelector('[data-filter-search]');
    var count = root.querySelector('[data-filter-count]');
    var empty = root.querySelector('[data-filter-empty]');
    var more = root.querySelector('[data-show-more]');
    var baseLimit = parseInt(root.getAttribute('data-limit') || '0', 10);
    var limit = baseLimit || items.length;
    var expanded = false;
    var activeCat = 'all';

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var matches = items.filter(function (item) {
        var cats = (item.getAttribute('data-cat') || '').split(/\s+/);
        var catOk = activeCat === 'all' || cats.indexOf(activeCat) !== -1;
        var text = (item.getAttribute('data-search-text') || item.textContent || '').toLowerCase();
        var qOk = !q || text.indexOf(q) !== -1;
        return catOk && qOk;
      });

      var visible = expanded ? matches.length : Math.min(limit, matches.length);

      items.forEach(function (item) {
        item.classList.add('is-hidden');
      });
      matches.slice(0, visible).forEach(function (item) {
        item.classList.remove('is-hidden');
      });

      if (count) {
        count.innerHTML = 'Показано <strong>' + visible + '</strong> из ' + matches.length;
      }
      if (empty) empty.hidden = matches.length > 0;
      if (more) {
        more.hidden = matches.length <= visible || matches.length <= limit;
        more.textContent = 'Показать ещё';
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeCat = chip.getAttribute('data-filter-value') || 'all';
        chips.forEach(function (c) {
          var active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', String(active));
        });
        expanded = false;
        apply();
      });
    });

    if (search) {
      search.addEventListener('input', function () {
        expanded = false;
        apply();
      });
    }

    if (more) {
      more.addEventListener('click', function () {
        expanded = true;
        apply();
      });
    }

    apply();
  });

  /* ---------------- Пошаговые формы обращений ---------------- */

  function formatTime(date) {
    try {
      return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }

  function initAppealForm(shell) {
    var form = shell.querySelector('[data-appeal-form]');
    if (!form) return;
    var steps = Array.prototype.slice.call(form.querySelectorAll('[data-step]'));
    var stepperItems = Array.prototype.slice.call(shell.querySelectorAll('[data-stepper-item]'));
    var nextBtns = Array.prototype.slice.call(form.querySelectorAll('[data-next]'));
    var prevBtns = Array.prototype.slice.call(form.querySelectorAll('[data-prev]'));
    var confirmation = shell.querySelector('[data-confirmation]');
    var formBody = shell.querySelector('[data-form-body]');
    var draftStatus = shell.querySelector('[data-draft-status]');
    var clearDraftBtn = shell.querySelector('[data-draft-clear]');
    var formId = form.getAttribute('data-form-id') || form.id || 'appeal';
    var draftKey = 'nsosh-draft-' + formId;
    var current = 0;
    var saveTimer = null;
    var touched = false;

    function setStatus(text, saving) {
      if (!draftStatus) return;
      draftStatus.textContent = text;
      draftStatus.classList.toggle('is-saving', !!saving);
    }

    function updateStepper() {
      stepperItems.forEach(function (item, i) {
        item.classList.toggle('is-active', i === current);
        item.classList.toggle('is-done', i < current);
        var num = item.querySelector('.stepper__num');
        if (num) {
          num.textContent = i < current ? '✓' : String(i + 1);
        }
      });
      steps.forEach(function (step, i) {
        step.hidden = i !== current;
      });
    }

    function fieldWrapper(input) {
      return input.closest('.field') || input.closest('.check') || input.closest('.radio-cards');
    }

    function validate(step, focusFirst) {
      var ok = true;
      var firstInvalid = null;
      Array.prototype.slice.call(step.querySelectorAll('[required]')).forEach(function (input) {
        var valid = true;
        if (input.type === 'radio') {
          var group = step.querySelectorAll('input[type="radio"][name="' + input.name + '"]');
          valid = Array.prototype.some.call(group, function (radio) { return radio.checked; });
        } else if (input.type === 'checkbox') {
          valid = input.checked;
        } else {
          valid = input.value.trim() !== '';
        }
        var wrapper = fieldWrapper(input);
        if (wrapper) wrapper.classList.toggle('is-invalid', !valid);
        input.setAttribute('aria-invalid', String(!valid));
        if (!valid && !firstInvalid) firstInvalid = input;
        if (!valid) ok = false;
      });
      if (firstInvalid && focusFirst !== false) {
        firstInvalid.focus({ preventScroll: true });
        var wrapper = fieldWrapper(firstInvalid);
        if (wrapper && wrapper.scrollIntoView) {
          wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return ok;
    }

    function goTo(index) {
      if (index < 0 || index >= steps.length) return;
      current = index;
      updateStepper();
      var shellTop = shell.getBoundingClientRect().top + window.scrollY - 100;
      if (Math.abs(window.scrollY - shellTop) > 220) {
        window.scrollTo({ top: shellTop, behavior: 'smooth' });
      }
    }

    function collect() {
      var data = {};
      form.querySelectorAll('input, select, textarea').forEach(function (input) {
        if (!input.name || input.type === 'file') return;
        if (input.type === 'checkbox') {
          data[input.name] = input.checked;
        } else if (input.type === 'radio') {
          if (input.checked) data[input.name] = input.value;
        } else {
          data[input.name] = input.value;
        }
      });
      return data;
    }

    function saveDraft() {
      if (!touched) return;
      setStatus('Сохраняю черновик…', true);
      storage.set(draftKey, { data: collect(), at: new Date().toISOString() });
      window.setTimeout(function () {
        setStatus('Черновик сохранён в ' + formatTime(new Date()), false);
      }, 220);
    }

    function scheduleSave() {
      touched = true;
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(saveDraft, 500);
    }

    form.addEventListener('input', scheduleSave);
    form.addEventListener('change', scheduleSave);

    var saved = storage.get(draftKey, null);
    if (saved && saved.data) {
      Object.keys(saved.data).forEach(function (name) {
        var value = saved.data[name];
        var inputs = form.querySelectorAll('[name="' + name + '"]');
        Array.prototype.forEach.call(inputs, function (input) {
          if (input.type === 'checkbox') {
            input.checked = !!value;
          } else if (input.type === 'radio') {
            input.checked = String(value) === input.value;
          } else {
            input.value = value;
          }
        });
      });
      touched = true;
      if (saved.at) {
        var when = new Date(saved.at);
        setStatus('Черновик восстановлен · ' + formatTime(when), false);
      }
    }

    if (clearDraftBtn) {
      clearDraftBtn.addEventListener('click', function () {
        storage.remove(draftKey);
        form.reset();
        touched = false;
        current = 0;
        updateStepper();
        setStatus('Черновик очищен', false);
        showToast('Черновик удалён из этого браузера.');
      });
    }

    nextBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!validate(steps[current])) return;
        if (current < steps.length - 1) goTo(current + 1);
      });
    });

    prevBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        goTo(current - 1);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var allValid = steps.every(function (step) { return validate(step, false); });
      if (!allValid) {
        var invalidStep = steps.findIndex(function (step) { return step.querySelector('.is-invalid'); });
        if (invalidStep >= 0) {
          goTo(invalidStep);
          validate(steps[invalidStep], true);
        }
        showToast('Проверьте обязательные поля формы.');
        return;
      }
      var number = form.getAttribute('data-number') || 'НС-2026-0148';
      var numberEl = shell.querySelector('[data-confirmation-number]');
      if (numberEl) numberEl.textContent = number;
      if (formBody) formBody.hidden = true;
      if (confirmation) {
        confirmation.hidden = false;
        var heading = confirmation.querySelector('h2, h3');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
        confirmation.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      storage.remove(draftKey);
      setStatus('Черновик удалён после отправки', false);
      touched = false;
    });

    updateStepper();
  }

  document.querySelectorAll('[data-form-shell]').forEach(initAppealForm);

  /* Переключение типов обращений */
  var formTabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-form-tab]'));

  function selectFormTab(button) {
    formTabButtons.forEach(function (btn) {
      var selected = btn === button;
      btn.setAttribute('aria-selected', String(selected));
      btn.setAttribute('tabindex', selected ? '0' : '-1');
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
  }

  formTabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { selectFormTab(btn); });
    btn.addEventListener('keydown', function (event) {
      var i = formTabButtons.indexOf(btn);
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % formTabButtons.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + formTabButtons.length) % formTabButtons.length;
      if (next !== null) {
        event.preventDefault();
        formTabButtons[next].focus();
        selectFormTab(formTabButtons[next]);
      }
    });
  });

  if (formTabButtons.length) {
    var hash = window.location.hash;
    var initial = formTabButtons[0];
    if (hash) {
      var hashValue = hash.slice(1);
      var hashBtn = formTabButtons.find(function (btn) {
        return btn.getAttribute('data-form-tab') === hashValue || btn.id === hashValue;
      });
      if (hashBtn) initial = hashBtn;
    }
    selectFormTab(initial);
    if (hash && hash !== '#status' && hashBtn) {
      var activePanel = document.getElementById(initial.getAttribute('aria-controls'));
      if (activePanel) {
        window.setTimeout(function () {
          activePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }

  /* ---------------- Проверка статуса ---------------- */

  var statusForm = document.querySelector('[data-status-form]');
  var statusResult = document.querySelector('[data-status-result]');
  if (statusForm && statusResult) {
    statusForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var number = statusForm.querySelector('[name="appeal-number"]');
      var code = statusForm.querySelector('[name="appeal-code"]');
      var ok = true;
      [number, code].forEach(function (input) {
        if (!input) return;
        var valid = input.value.trim() !== '';
        var wrapper = input.closest('.field');
        if (wrapper) wrapper.classList.toggle('is-invalid', !valid);
        input.setAttribute('aria-invalid', String(!valid));
        if (!valid) ok = false;
      });
      if (!ok) {
        showToast('Введите номер обращения и код из письма.');
        return;
      }
      var numberEl = statusResult.querySelector('[data-status-number]');
      if (numberEl) numberEl.textContent = number.value.trim().toUpperCase();
      statusResult.hidden = false;
      statusResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast('Демонстрационный статус: обращение зарегистрировано.');
    });
  }

  /* ---------------- Контактная форма ---------------- */

  var contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      var card = contactForm.closest('.contact-form');
      var confirmation = card ? card.querySelector('[data-contact-confirmation]') : null;
      if (confirmation) {
        contactForm.hidden = true;
        confirmation.hidden = false;
        var heading = confirmation.querySelector('h2');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
        confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast('Демонстрационный макет: сообщение не отправлено.');
    });
  }

  /* ---------------- Загрузка файлов ---------------- */

  document.querySelectorAll('[data-upload]').forEach(function (label) {
    var input = label.querySelector('input[type="file"]');
    var list = label.parentElement.querySelector('[data-upload-files]');
    if (!input || !list) return;
    input.addEventListener('change', function () {
      list.innerHTML = '';
      Array.prototype.slice.call(input.files).forEach(function (file) {
        var li = document.createElement('li');
        li.textContent = file.name + ' · ' + Math.max(1, Math.round(file.size / 1024)) + ' КБ';
        list.appendChild(li);
      });
    });
  });

  /* ---------------- Демонстрационные файлы ---------------- */

  document.querySelectorAll('[data-demo-file]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var name = link.getAttribute('data-demo-file');
      showToast(name ? 'Демонстрационный макет: «' + name + '» откроется в рабочей версии сайта.' : 'Демонстрационный макет: файл откроется в рабочей версии сайта.');
    });
  });

  /* ---------------- Заглушка «Скоро будет доступно» ---------------- */

  (function () {
    var soon = document.querySelector('[data-soon-dialog]');
    if (!soon) return;
    var lastFocus = null;
    function openSoon() {
      if (mobileNav && mobileNav.classList.contains('is-open')) closeMenu();
      if (searchOverlay && searchOverlay.classList.contains('is-open')) closeSearch();
      lastFocus = document.activeElement;
      soon.classList.add('is-open');
      soon.setAttribute('aria-hidden', 'false');
      document.body.classList.add('soon-open');
      var btn = soon.querySelector('.soon__btn');
      if (btn) btn.focus({ preventScroll: true });
    }
    function closeSoon() {
      soon.classList.remove('is-open');
      soon.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('soon-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    document.addEventListener('click', function (event) {
      var trigger = event.target && event.target.closest ? event.target.closest('[data-soon]') : null;
      if (!trigger) return;
      event.preventDefault();
      openSoon();
    });
    soon.querySelectorAll('[data-soon-close]').forEach(function (el) {
      el.addEventListener('click', closeSoon);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && soon.classList.contains('is-open')) closeSoon();
    });
    soon.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') return;
      var f = soon.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  })();


  /* ---------------- Окно «Подать обращение» ---------------- */

  (function () {
    var appeal = document.querySelector('[data-appeal-dialog]');
    if (!appeal) return;
    var lastFocus = null;

    function getFocusable() {
      return Array.prototype.slice.call(
        appeal.querySelectorAll('a[href], button:not([disabled])')
      ).filter(function (el) {
        return el.offsetParent !== null;
      });
    }

    function openAppeal() {
      if (mobileNav && mobileNav.classList.contains('is-open')) closeMenu();
      lastFocus = document.activeElement;
      appeal.classList.add('is-open');
      appeal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('soon-open');
      window.setTimeout(function () {
        var first = getFocusable()[0];
        if (first) first.focus({ preventScroll: true });
      }, 60);
    }

    function closeAppeal() {
      appeal.classList.remove('is-open');
      appeal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('soon-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    document.querySelectorAll('[data-appeal-open]').forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        openAppeal();
      });
    });
    appeal.querySelectorAll('[data-appeal-close]').forEach(function (el) {
      el.addEventListener('click', closeAppeal);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && appeal.classList.contains('is-open')) closeAppeal();
    });
    appeal.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') return;
      var f = getFocusable();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  })();

  /* ---------------- Подсветка содержания ---------------- */

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var targets = tocLinks
      .map(function (link) {
        return document.getElementById(link.getAttribute('href').slice(1));
      })
      .filter(Boolean);
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-120px 0px -65% 0px', threshold: 0 });
    targets.forEach(function (target) { observer.observe(target); });
  }

  /* ---------------- Год в подвале ---------------- */

  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
