(function () {
    'use strict';

    function getLang() {
        var lang = (window.Lampa && Lampa.Storage && Lampa.Storage.get('language')) || 'ru';
        return lang === 'ru' ? 'ru-RU' : lang;
    }

    function withLang(url) {
        var lang = getLang();
        if (/([?&])language=/.test(url)) {
            return url.replace(/([?&])language=[^&]*/g, '$1language=' + encodeURIComponent(lang));
        }
        return url + (url.indexOf('?') === -1 ? '?' : '&') + 'language=' + encodeURIComponent(lang);
    }

    var ITEMS = [
        {
            action: 'ru_movies',
            title: 'Русские фильмы',
            url: 'discover/movie?with_origin_country=RU&sort_by=popularity.desc',
            icon: 'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z'
        },
        {
            action: 'ru_series',
            title: 'Русские сериалы',
            url: 'discover/tv?with_origin_country=RU&sort_by=popularity.desc',
            icon: 'M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z'
        },
        {
            action: 'ru_new_movies',
            title: 'Новые русские фильмы',
            url: 'discover/movie?with_origin_country=RU&sort_by=primary_release_date.desc',
            icon: 'M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z'
        },
        {
            action: 'ru_new_series',
            title: 'Новые русские сериалы',
            url: 'discover/tv?with_origin_country=RU&sort_by=first_air_date.desc',
            icon: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z'
        },
        {
            action: 'all_movies',
            title: 'Все фильмы',
            url: 'discover/movie?sort_by=popularity.desc',
            icon: 'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z'
        },
        {
            action: 'all_series',
            title: 'Все сериалы',
            url: 'discover/tv?without_genres=16&sort_by=popularity.desc',
            icon: 'M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z'
        },
        {
            action: 'all_new_movies',
            title: 'Новинки кино',
            url: 'discover/movie?sort_by=primary_release_date.desc',
            icon: 'M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z'
        },
        {
            action: 'all_new_series',
            title: 'Новинки сериалов',
            url: 'discover/tv?without_genres=16&sort_by=first_air_date.desc',
            icon: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z'
        },
        {
            action: 'year_movies_2026',
            title: 'Кино 2026',
            url: 'discover/movie?primary_release_date.gte=2026-01-01&sort_by=popularity.desc',
            icon: 'M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z'
        },
        {
            action: 'year_series_2026',
            title: 'Сериалы 2026',
            url: 'discover/tv?without_genres=16&first_air_date.gte=2026-01-01&sort_by=popularity.desc',
            icon: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z'
        },
        {
            action: 'top_movies',
            title: 'Топ кино',
            url: 'discover/movie?sort_by=vote_average.desc&vote_count.gte=150',
            icon: 'M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2z'
        },
        {
            action: 'top_series',
            title: 'Топ сериалы',
            url: 'discover/tv?without_genres=16&sort_by=vote_average.desc&vote_count.gte=150',
            icon: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'
        },
        {
            action: 'kr_doramas',
            title: 'Дорамы',
            url: 'discover/tv?with_original_language=ko&without_genres=16&sort_by=popularity.desc',
            icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
        },
        {
            action: 'kr_new_doramas',
            title: 'Новые дорамы',
            url: 'discover/tv?with_original_language=ko&without_genres=16&sort_by=first_air_date.desc',
            icon: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z'
        },
        {
            action: 'asia_doramas',
            title: 'Азиатские дорамы',
            url: 'discover/tv?with_original_language=ko|zh|ja&without_genres=16&sort_by=popularity.desc',
            icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z'
        },
        {
            action: 'cartoons',
            title: 'Мультфильмы',
            url: 'discover/movie?with_genres=16&sort_by=popularity.desc',
            icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l4.59-4.58L18 11l-6 6z'
        },
        {
            action: 'anime_series',
            title: 'Аниме',
            url: 'discover/tv?with_original_language=ja&with_genres=16&sort_by=popularity.desc',
            icon: 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z'
        },
        {
            action: 'mature_movies',
            title: 'Кино 18+',
            url: 'discover/movie?certification_country=US&certification=R|NC-17&sort_by=popularity.desc',
            icon: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z'
        }
    ];

    var observerStarted = false;

    function createItem(cfg) {
        return $('<li class="menu__item selector" data-action="' + cfg.action + '">' +
            '<div class="menu__ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="' + cfg.icon + '"/></svg></div>' +
            '<div class="menu__text">' + cfg.title + '</div>' +
        '</li>');
    }

    function openCatalog(cfg) {
        Lampa.Activity.push({
            url: withLang(cfg.url),
            title: cfg.title,
            component: 'category_full',
            source: 'tmdb',
            page: 1
        });
    }

    function injectItems() {
        var list = $('.menu .menu__list').eq(0);
        if (!list.length) return;

        ITEMS.forEach(function (cfg) {
            if (list.find('[data-action="' + cfg.action + '"]').length) return;
            var el = createItem(cfg);
            el.on('hover:enter', function () {
                openCatalog(cfg);
            });
            list.append(el);
        });
    }

    function watchMenu() {
        if (observerStarted || typeof MutationObserver === 'undefined') return;
        observerStarted = true;

        var observer = new MutationObserver(function () {
            injectItems();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    function startPlugin() {
        injectItems();
        watchMenu();
    }

    if (window.appready) {
        startPlugin();
    } else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    } else {
        setTimeout(startPlugin, 1000);
    }
})();
