# -*- coding: utf-8 -*-
"""Сборка статического макета сайта НСОШ.

Каждая страница лежит отдельным HTML-фрагментом в _src/pages/.
Скрипт подставляет общий каркас (шапка, подвал, поиск, cookie),
хлебные крошки и метаданные, затем пишет готовый HTML в корень проекта.
"""

from pathlib import Path
from html import escape
import json

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(__file__).resolve().parent
PAGES_DIR = SRC / "pages"

SITE_NAME = "Национальный совет олимпиад школьников"
SITE_SUB = "Ассоциация"
BASE_URL = "https://nsosh.example"
ASSET_V = "20261126c"

NAV = [
    {
        "id": "about",
        "label": "Об Ассоциации",
        "url": "about.html",
        "children": [
            ("О нас", "about.html", "Миссия, принципы, история"),
            ("Сведения и документы", "documents.html", "Устав, регистрация, отчёты"),
            ("Органы и составы", "bodies.html", "Составы и сроки полномочий"),
            ("Финансы", "finance.html", "Отчёт и использование средств"),
        ],
    },
    {
        "id": "expertise",
        "label": "Экспертиза",
        "url": "expertise.html",
        "children": [
            ("Направления экспертизы", "expertise.html", "Как мы работаем"),
            ("Методики", "methods.html", "Действующие и архивные"),
            ("Заключения", "reports.html", "Каталог и статусы"),
            ("Инициативная экспертиза", "initiative.html", "Проверки по инициативе"),
            ("Статистика и данные", "data.html", "Открытые данные CSV"),
            ("Конкурсы и вакансии", "calls.html", "Отбор в экспертные органы"),
        ],
    },
    {"id": "public-control", "label": "Общественный контроль", "url": "public-control.html"},
    {"id": "membership", "label": "Членство", "url": "membership.html"},
    {
        "id": "media",
        "label": "Редакция",
        "url": "media.html",
        "children": [
            ("Сетевое издание", "media.html", "Новости, аналитика, интервью"),
            ("Пресс-центр", "press.html", "Пресс-релизы и пресс-кит"),
            ("Редакционная политика", "editorial-policy.html", "Правила для авторов"),
        ],
    },
    {"id": "contacts", "label": "Контакты", "url": "contacts.html"},
]

PAGES = {
    "index": {
        "title": SITE_NAME + ". " + SITE_SUB + " — независимая экспертиза олимпиад",
        "desc": "Ассоциация «Национальный совет олимпиад школьников»: независимая экспертиза олимпиад, открытые методики, заключения и статистика. Негосударственная некоммерческая организация.",
        "nav": "home",
        "crumbs": [],
        "schema": True,
    },
    "about": {
        "title": "Об Ассоциации",
        "desc": "Миссия, принципы независимости, история и границы деятельности Ассоциации «Национальный совет олимпиад школьников».",
        "nav": "about",
        "crumbs": [("Об Ассоциации", None)],
    },
    "documents": {
        "title": "Сведения и документы",
        "desc": "Устав, сведения о регистрации, реестр положений, история изменений и годовые отчёты Ассоциации.",
        "nav": "about",
        "crumbs": [("Об Ассоциации", "about.html"), ("Сведения и документы", None)],
    },
    "bodies": {
        "title": "Органы и составы",
        "desc": "Общее собрание, Председатель, Ревизор, Экспертный совет, Апелляционная экспертная комиссия и Комиссия по этике.",
        "nav": "about",
        "crumbs": [("Об Ассоциации", "about.html"), ("Органы и составы", None)],
    },
    "finance": {
        "title": "Финансы",
        "desc": "Годовой отчёт, использование имущества, финансирование экспертных проектов, взносы и тарифы услуг.",
        "nav": "about",
        "crumbs": [("Об Ассоциации", "about.html"), ("Финансы", None)],
    },
    "expertise": {
        "title": "Экспертиза олимпиад",
        "desc": "Экспертиза олимпиад, инициативная экспертиза и независимый анализ заключений: порядок, критерии и сроки.",
        "nav": "expertise",
        "crumbs": [("Экспертиза", None)],
    },
    "methods": {
        "title": "Методики",
        "desc": "Действующие и архивные методики экспертизы, история изменений и публичное обсуждение существенных правок.",
        "nav": "expertise",
        "crumbs": [("Экспертиза", "expertise.html"), ("Методики", None)],
    },
    "reports": {
        "title": "Заключения",
        "desc": "Каталог экспертных заключений: олимпиада, дата, тип, статус, версии и исправления.",
        "nav": "expertise",
        "crumbs": [("Экспертиза", "expertise.html"), ("Заключения", None)],
    },
    "report": {
        "title": "Заключение № Э-2026-041",
        "desc": "Экспертное заключение по олимпиаде «Северная олимпиада»: резюме, выводы, версии и история исправлений.",
        "nav": "expertise",
        "crumbs": [
            ("Экспертиза", "expertise.html"),
            ("Заключения", "reports.html"),
            ("№ Э-2026-041", None),
        ],
    },
    "initiative": {
        "title": "Инициативная экспертиза",
        "desc": "Основания, порядок проведения и реестр инициативных проверок олимпиад, ответы организаторов.",
        "nav": "expertise",
        "crumbs": [("Экспертиза", "expertise.html"), ("Инициативная экспертиза", None)],
    },
    "data": {
        "title": "Статистика и данные",
        "desc": "Ежегодная статистика заявок, сроков, отводов, возражений и изменённых заключений. Открытые данные CSV.",
        "nav": "expertise",
        "crumbs": [("Экспертиза", "expertise.html"), ("Статистика и данные", None)],
    },
    "public-control": {
        "title": "Общественный контроль",
        "desc": "Мониторинг, общественные обсуждения и экспертиза: анонсы, статусы мероприятий и итоговые документы.",
        "nav": "public-control",
        "crumbs": [("Общественный контроль", None)],
    },
    "appeals": {
        "title": "Обращения",
        "desc": "Заявка на экспертизу, возражение, сообщение о конфликте интересов или давлении, общий запрос и проверка статуса.",
        "nav": "appeals",
        "crumbs": [("Обращения", None)],
    },
    "membership": {
        "title": "Членство",
        "desc": "Условия членства, права и обязанности, взносы, порядок приёма и форма заявления.",
        "nav": "membership",
        "crumbs": [("Членство", None)],
    },
    "calls": {
        "title": "Конкурсы и вакансии",
        "desc": "Открытый приём кандидатур в Экспертный совет, Апелляционную экспертную комиссию и Комиссию по этике.",
        "nav": "expertise",
        "crumbs": [("Экспертиза", "expertise.html"), ("Конкурсы и вакансии", None)],
    },
    "media": {
        "title": "Редакция",
        "desc": "Сетевое издание Ассоциации: новости, аналитика, интервью, колонки экспертов, правила и исправления.",
        "nav": "media",
        "crumbs": [("Редакция", None)],
    },
    "article": {
        "title": "Как проверять олимпиадное задание",
        "desc": "Аналитика редакции: пять критериев, по которым экспертная группа оценивает олимпиадное задание и его результаты.",
        "nav": "media",
        "crumbs": [("Редакция", "media.html"), ("Аналитика", None), ("Как проверять задание", None)],
    },
    "press": {
        "title": "Пресс-центр",
        "desc": "Пресс-релизы, пресс-кит, материалы для СМИ и контакты пресс-службы Ассоциации.",
        "nav": "media",
        "crumbs": [("Редакция", "media.html"), ("Пресс-центр", None)],
    },
    "editorial-policy": {
        "title": "Редакционная политика",
        "desc": "Разграничение новости, мнения и экспертного заключения, правила для авторов и порядок исправлений.",
        "nav": "media",
        "crumbs": [("Редакция", "media.html"), ("Редакционная политика", None)],
    },
    "contacts": {
        "title": "Контакты",
        "desc": "Адрес, почта, график работы, реквизиты и отдельный канал для сообщений о нарушениях.",
        "nav": "contacts",
        "crumbs": [("Контакты", None)],
    },
    "privacy": {
        "title": "Политика обработки персональных данных",
        "desc": "Какие данные собирает сайт, зачем, сколько хранит и как реализованы права субъекта персональных данных.",
        "nav": "none",
        "crumbs": [("Политика обработки персональных данных", None)],
    },
    "cookies": {
        "title": "Cookie и аналитика",
        "desc": "Какие cookie использует сайт, как работают категории согласия и как отказаться от аналитики.",
        "nav": "none",
        "crumbs": [("Cookie и аналитика", None)],
    },
    "accessibility": {
        "title": "Доступность",
        "desc": "Доступность сайта по WCAG 2.1 AA, версия для слабовидящих, клавиатурная навигация и обратная связь.",
        "nav": "none",
        "crumbs": [("Доступность", None)],
    },
    "sitemap": {
        "title": "Карта сайта",
        "desc": "Полная структура сайта Ассоциации «Национальный совет олимпиад школьников».",
        "nav": "none",
        "crumbs": [("Карта сайта", None)],
    },
    "404": {
        "title": "Страница не найдена",
        "desc": "Страница не найдена. Перейдите на главную или воспользуйтесь поиском.",
        "nav": "none",
        "crumbs": [("Страница не найдена", None)],
        "robots": "noindex, nofollow",
    },
}

SPRITE = """
<svg xmlns="http://www.w3.org/2000/svg" class="visually-hidden" aria-hidden="true" focusable="false">
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></symbol>
  <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></symbol>
  <symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M20 12H5M11 6l-6 6 6 6"/></symbol>
  <symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
  <symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
  <symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-file" viewBox="0 0 24 24"><path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5Z"/><path d="M14 3v4.5h4.5M9 13h6M9 16.5h4"/></symbol>
  <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 6.5"/></symbol>
  <symbol id="i-check-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.6 2.6L16.5 9"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/></symbol>
  <symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3.5 21 20H3Z"/><path d="M12 9.5v5M12 17.2v.1"/></symbol>
  <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/></symbol>
  <symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m14 6 3 3"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path d="M7 3.5H4.5A1.5 1.5 0 0 0 3 5c0 8.8 7.2 16 16 16a1.5 1.5 0 0 0 1.5-1.5V17l-4-1.5-2 2a14.5 14.5 0 0 1-6.5-6.5l2-2Z"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></symbol>
  <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5"/><path d="M16 5.2a3 3 0 0 1 0 5.8M17.5 14.8c1.8.6 3 2.4 3 5.2"/></symbol>
  <symbol id="i-scale" viewBox="0 0 24 24"><path d="M12 4v16M7 20h10M4 8h16"/><path d="M4 8 1.5 14h5L4 8ZM20 8l-2.5 6h5L20 8Z"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3.5 20 6v6c0 4.5-3.4 7.4-8 8.5-4.6-1.1-8-4-8-8.5V6Z"/><path d="m8.5 12 2.4 2.4 4.6-4.8"/></symbol>
  <symbol id="i-lock" viewBox="0 0 24 24"><rect x="4.5" y="10" width="15" height="10" rx="1.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10M12 14v2.5"/></symbol>
  <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-filter" viewBox="0 0 24 24"><path d="M3.5 6h17M6.5 12h11M10 18h4"/></symbol>
  <symbol id="i-quote" viewBox="0 0 24 24"><path d="M9 6H5.5A1.5 1.5 0 0 0 4 7.5V11h5V6ZM9 11c0 4-1.5 6-4.5 7M20 6h-3.5A1.5 1.5 0 0 0 15 7.5V11h5V6ZM20 11c0 4-1.5 6-4.5 7"/></symbol>
  <symbol id="i-accessibility" viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="1.8"/><path d="M4.5 8.5c2.5.8 5 1.2 7.5 1.2s5-.4 7.5-1.2M12 9.7V14M12 14l-3 6.5M12 14l3 6.5"/></symbol>
  <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></symbol>
  <symbol id="i-external" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-8 8"/><path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H10"/></symbol>
  <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></symbol>
  <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3.5 12 8.5 4.7 8.5-4.7M3.5 16l8.5 4.7 8.5-4.7"/></symbol>
  <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 4.5h6a2.5 2.5 0 0 1 2.5 2.5v13A2.5 2.5 0 0 0 10 17.5H4ZM20 4.5h-6A2.5 2.5 0 0 0 11.5 7v13A2.5 2.5 0 0 1 14 17.5h6Z"/></symbol>
  <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 8.5A8 8 0 1 0 20.5 14"/><path d="M20 3.5v5h-5"/></symbol>
  <symbol id="i-map" viewBox="0 0 24 24"><path d="m3 6 6-2.5 6 2.5 6-2.5v14L15 20l-6-2.5L3 20Z"/><path d="M9 3.5v14M15 6v14"/></symbol>
  <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></symbol>
</svg>
"""


def icon(name, cls=""):
    cls_attr = f" {cls}" if cls else ""
    return f'<svg class="icon{cls_attr}" aria-hidden="true" focusable="false"><use href="#i-{name}"/></svg>'


def render_breadcrumbs(page):
    crumbs = page.get("crumbs") or []
    if not crumbs:
        return ""
    items = ['<li><a href="index.html">Главная</a></li>']
    for label, url in crumbs:
        if url:
            items.append(f'<li><a href="{url}">{escape(label)}</a></li>')
        else:
            items.append(f'<li><span aria-current="page">{escape(label)}</span></li>')
    return '<nav aria-label="Хлебные крошки"><ol class="breadcrumbs">' + "".join(items) + "</ol></nav>"


def render_topbar():
    return f"""
<div class="topbar" id="topbar">
  <div class="container topbar__inner">
    <div class="topbar__note">
      <span class="topbar__dot" aria-hidden="true"></span>
      <span>Ассоциация — негосударственная некоммерческая организация</span>
    </div>
    <div class="topbar__links">
      <button type="button" class="a11y-link" data-a11y-toggle aria-expanded="false" aria-controls="a11y-panel">
        Версия для слабовидящих
      </button>
      <a href="sitemap.html">Карта сайта</a>
      <span class="topbar__age">12+</span>
    </div>
    <div class="a11y-panel" id="a11y-panel" hidden>
      <p class="a11y-panel__title">Настройки отображения</p>
      <p class="a11y-panel__hint">Настройки сохраняются в этом браузере и применяются ко всем страницам макета.</p>
      <div class="a11y-options">
        <label class="a11y-option"><input type="checkbox" data-a11y="large"> Крупный шрифт</label>
        <label class="a11y-option"><input type="checkbox" data-a11y="contrast"> Высокий контраст</label>
        <label class="a11y-option"><input type="checkbox" data-a11y="motion"> Отключить анимации</label>
      </div>
      <button type="button" class="btn btn--outline btn--sm btn--block" data-a11y-reset>Сбросить настройки</button>
    </div>
  </div>
</div>
"""


def render_header(page):
    nav_html = []
    for item in NAV:
        active = item["id"] in (page.get("nav"), "home" if item["id"] == "home" else None)
        active_cls = " is-active" if page.get("nav") == item["id"] else ""
        if item.get("children"):
            sub = ['<div class="nav-panel" role="group" aria-label="' + escape(item["label"]) + '">',
                   '<p class="nav-panel__label">' + escape(item["label"]) + "</p>"]
            for label, url, desc in item["children"]:
                sub.append(
                    f'<a href="{url}">{escape(label)}<span>{escape(desc)}</span></a>'
                )
            sub.append("</div>")
            nav_html.append(
                f'<li class="nav-item{active_cls} has-menu">'
                f'<a class="nav-link" href="{item["url"]}" aria-haspopup="true">{escape(item["label"])}</a>'
                + "".join(sub) + "</li>"
            )
        else:
            nav_html.append(
                f'<li class="nav-item{active_cls}"><a class="nav-link" href="{item["url"]}">{escape(item["label"])}</a></li>'
            )

    return f"""
<header class="site-header" data-header>
  <div class="container header__inner">
    <a class="brand" href="index.html" aria-label="Национальный совет олимпиад школьников, Ассоциация — на главную">
      <img class="brand__mark" src="assets/img/logo-mark.svg" width="44" height="44" alt="">
      <span class="brand__text">
        <span class="brand__name">Национальный совет олимпиад школьников</span>
        <span class="brand__sub">Ассоциация</span>
      </span>
    </a>
    <nav class="main-nav" aria-label="Основная навигация">
      <ul class="nav-list">{''.join(nav_html)}</ul>
    </nav>
    <div class="header__actions">
      <button type="button" class="icon-btn" data-search-open aria-label="Поиск по сайту" title="Поиск (Ctrl+K)">
        {icon("search")}
      </button>
      <a class="btn btn--primary btn--sm header-cta" href="appeals.html">Подать обращение </a>
      <button type="button" class="icon-btn menu-toggle" data-menu-open aria-label="Открыть меню" aria-expanded="false" aria-controls="mobile-nav">
        {icon("menu")}
      </button>
    </div>
  </div>
</header>
"""


def render_mobile_nav():
    items = []
    for item in NAV:
        if item.get("children"):
            sub = "".join(f'<li><a href="{url}">{escape(label)}</a></li>' for label, url, _ in item["children"])
            items.append(
                f'<li><details><summary>{escape(item["label"])}{icon("plus")}</summary>'
                f'<ul class="mobile-sub">{sub}</ul></details></li>'
            )
        else:
            items.append(f'<li><a href="{item["url"]}">{escape(item["label"])}</a></li>')
    return f"""
<div class="mobile-nav" id="mobile-nav" data-mobile-nav aria-hidden="true">
  <button type="button" class="mobile-nav__backdrop" data-menu-close tabindex="-1" aria-label="Закрыть меню"></button>
  <div class="mobile-nav__panel" role="dialog" aria-modal="true" aria-label="Меню сайта">
    <div class="mobile-nav__head">
      <a class="brand" href="index.html">
        <img class="brand__mark" src="assets/img/logo-mark.svg" width="36" height="36" alt="">
        <span class="brand__text">
          <span class="brand__name">Национальный совет олимпиад школьников</span>
          <span class="brand__sub">Ассоциация</span>
        </span>
      </a>
      <button type="button" class="icon-btn" data-menu-close aria-label="Закрыть меню">{icon("close")}</button>
    </div>
    <ul class="mobile-nav__list">{''.join(items)}</ul>
    <div class="mobile-nav__actions">
      <a class="btn btn--primary btn--block" href="appeals.html">Подать обращение </a>
      <a class="btn btn--outline btn--block" href="appeals.html#status">Проверить статус обращения</a>
    </div>
    <div class="mobile-nav__foot">
      <span>Ассоциация — негосударственная некоммерческая организация</span>
      <a href="sitemap.html">Карта сайта</a>
    </div>
  </div>
</div>
"""


def render_footer():
    return f"""
<footer class="site-footer">
  <div class="container">
    <div class="footer__main">
      <div class="footer__brand">
        <a class="brand" href="index.html">
          <img class="brand__mark" src="assets/img/logo-mark-light.svg" width="44" height="44" alt="">
          <span class="brand__text">
            <span class="brand__name">Национальный совет олимпиад школьников</span>
            <span class="brand__sub">Ассоциация</span>
          </span>
        </a>
        <p class="footer__desc">Независимая экспертиза олимпиад, открытые методики и проверяемые решения. Основана в 2026 году.</p>
        <div class="footer__status">
          {icon("shield")}
          <span>Ассоциация — негосударственная некоммерческая организация. Сайт не является государственным ресурсом.</span>
        </div>
      </div>
      <div>
        <h2 class="footer__title">Разделы</h2>
        <ul class="footer__links">
          <li><a href="about.html">Об Ассоциации</a></li>
          <li><a href="expertise.html">Экспертиза</a></li>
          <li><a href="public-control.html">Общественный контроль</a></li>
          <li><a href="membership.html">Членство</a></li>
          <li><a href="media.html">Редакция</a></li>
          <li><a href="press.html">Пресс-центр</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer__title">Документы</h2>
        <ul class="footer__links">
          <li><a href="documents.html">Сведения и документы</a></li>
          <li><a href="methods.html">Методики</a></li>
          <li><a href="reports.html">Заключения</a></li>
          <li><a href="finance.html">Финансы</a></li>
          <li><a href="privacy.html">Политика обработки ПД</a></li>
          <li><a href="accessibility.html">Доступность</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer__title">Обращения и связь</h2>
        <ul class="footer__links" style="margin-bottom:16px">
          <li><a href="appeals.html">Подать обращение</a></li>
          <li><a href="appeals.html#status">Проверить статус</a></li>
          <li><a href="appeals.html#conflict">Сообщить о нарушении</a></li>
          <li><a href="calls.html">Конкурсы и вакансии</a></li>
        </ul>
        <address class="footer__contact">
          <div>{icon("pin")}<span>Москва, Пресненская набережная, 12<br><span class="text-muted">адрес — после регистрации</span></span></div>
          <div>{icon("mail")}<a href="mailto:info@nsosh.example">info@nsosh.example</a></div>
          <div>{icon("clock")}<span>Пн–Пт, 10:00–18:00 (МСК)</span></div>
        </address>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© 2026 Ассоциация «Национальный совет олимпиад школьников». Все права защищены.</p>
      <div class="footer__bottom-links">
        <a href="privacy.html">Персональные данные</a>
        <a href="cookies.html">Cookie</a>
        <a href="sitemap.html">Карта сайта</a>
        <span>12+</span>
        <span class="footer__demo">Демонстрационный макет</span>
      </div>
    </div>
  </div>
</footer>
"""


def render_overlays():
    return f"""
<div class="search-overlay" data-search-overlay aria-hidden="true">
  <div class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
    <div class="search-dialog__top">
      {icon("search")}
      <label class="visually-hidden" for="site-search" id="search-title">Поиск по сайту</label>
      <input class="search-dialog__input" id="site-search" type="search" placeholder="Методика, заключение, возражение…" autocomplete="off" data-search-input>
      <button type="button" class="icon-btn" data-search-close aria-label="Закрыть поиск">{icon("close")}</button>
    </div>
    <p class="search-dialog__hint">Начните вводить запрос. Например: «методика», «возражение», «состав органов».</p>
    <ul class="search-results" data-search-results aria-live="polite"></ul>
  </div>
</div>

<div class="cookie" data-cookie hidden>
  <p>Сайт использует необходимые cookie для работы форм и сохранения черновиков. Аналитика подключается только с вашего согласия. Подробнее — в <a href="cookies.html">политике cookie</a>.</p>
  <div class="cookie__actions">
    <button type="button" class="btn btn--primary btn--sm" data-cookie-accept>Разрешить аналитику</button>
    <button type="button" class="btn btn--outline btn--sm" data-cookie-necessary>Только необходимые</button>
  </div>
</div>

<div class="toast" data-toast role="status" aria-live="polite"></div>
"""


def render_head(page):
    stem = page["stem"]
    title = page["title"]
    if stem == "index":
        full_title = title
    else:
        full_title = f"{title} — {SITE_NAME}. {SITE_SUB}"
    canonical = f"{BASE_URL}/{'' if stem == 'index' else stem + '.html'}"
    robots = page.get("robots", "index, follow")
    schema = ""
    if page.get("schema"):
        data = {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": SITE_NAME,
            "alternateName": f"{SITE_SUB} «{SITE_NAME}»",
            "description": page["desc"],
            "url": BASE_URL + "/",
            "logo": BASE_URL + "/assets/img/logo-mark.svg",
            "email": "info@nsosh.example",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Москва",
                "addressCountry": "RU",
            },
        }
        schema = '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False) + "</script>"
    return f"""<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(full_title)}</title>
  <meta name="description" content="{escape(page['desc'])}">
  <meta name="robots" content="{robots}">
  <meta name="theme-color" content="#1F3A5F">
  <link rel="canonical" href="{canonical}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:site_name" content="{SITE_NAME}. {SITE_SUB}">
  <meta property="og:title" content="{escape(full_title)}">
  <meta property="og:description" content="{escape(page['desc'])}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{BASE_URL}/assets/img/og.svg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/pt-serif-700-normal-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/pt-sans-400-normal-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/fonts.css?v={ASSET_V}">
  <link rel="stylesheet" href="assets/css/base.css?v={ASSET_V}">
  <link rel="stylesheet" href="assets/css/components.css?v={ASSET_V}">
  <link rel="stylesheet" href="assets/css/forms.css?v={ASSET_V}">
  <link rel="stylesheet" href="assets/css/overlays.css?v={ASSET_V}">
  <link rel="stylesheet" href="assets/css/pages.css?v={ASSET_V}">
  <link rel="stylesheet" href="assets/css/responsive.css?v={ASSET_V}">
  <link rel="stylesheet" href="assets/css/typography.css?v={ASSET_V}">
  {schema}
</head>
<body class="page-{stem}">
<a class="skip-link" href="#main">Перейти к содержанию</a>
{SPRITE}
{render_topbar()}
{render_header(page)}
<main id="main">
"""


def render_foot(page):
    return f"""
</main>
{render_footer()}
{render_mobile_nav()}
{render_overlays()}
<script src="assets/js/app.js?v={ASSET_V}" defer></script>
</body>
</html>
"""


def build():
    missing = [stem for stem in PAGES if not (PAGES_DIR / f"{stem}.html").exists()]
    if missing:
        print("Нет фрагментов:", ", ".join(missing))
    built = 0
    for stem, page in PAGES.items():
        page = dict(page)
        page["stem"] = stem
        fragment_path = PAGES_DIR / f"{stem}.html"
        if not fragment_path.exists():
            continue
        fragment = fragment_path.read_text(encoding="utf-8")
        fragment = fragment.replace("<!--BREADCRUMBS-->", render_breadcrumbs(page))
        html = render_head(page) + fragment + render_foot(page)
        out_name = "index.html" if stem == "index" else f"{stem}.html"
        (ROOT / out_name).write_text(html, encoding="utf-8", newline="\n")
        built += 1
        print("built", out_name)
    print(f"\nГотово: {built} страниц")


if __name__ == "__main__":
    build()
