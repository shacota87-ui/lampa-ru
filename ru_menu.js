(function () {
    'use strict';

    var ITEMS = [
        {
            type: 'catalog',
            action: 'fresh_movies',
            title: 'Свежие релизы (кино)',
            url: 'discover/movie?sort_by=primary_release_date.desc&vote_count.gte=15',
            icon: 'M13 2.05v3.02c3.92.49 7 3.82 7 7.93 0 4.42-3.58 8-8 8s-8-3.58-8-8c0-4.11 3.08-7.44 7-7.93V2.05C5.95 2.58 2 6.85 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10c0-5.15-3.95-9.42-9-9.95z'
        },
        {
            type: 'catalog',
            action: 'fresh_series',
            title: 'Свежие релизы (сериалы)',
            url: 'discover/tv?without_genres=16&sort_by=first_air_date.desc&vote_count.gte=15',
            icon: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z'
        },
        {
            type: 'catalog',
            action: 'ru_movies',
            title: 'Русские фильмы',
            url: 'discover/movie?with_origin_country=RU&sort_by=popularity.desc',
            icon: 'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z'
        },
        {
            type: 'catalog',
            action: 'ru_series',
            title: 'Русские сериалы',
            url: 'discover/tv?with_origin_country=RU&sort_by=popularity.desc',
            icon: 'M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z'
        },
        {
            type: 'catalog',
            action: 'ru_new_movies',
            title: 'Новые русские фильмы',
            url: 'discover/movie?with_origin_country=RU&sort_by=primary_release_date.desc',
            icon: 'M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z'
        },
        {
            type: 'catalog',
            action: 'ru_new_series',
            title: 'Новые русские сериалы',
            url: 'discover/tv?with_origin_country=RU&sort_by=first_air_date.desc',
            icon: 'M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z'
        },
        {
            type: 'catalog',
            action: 'all_movies',
            title: 'Все фильмы',
            url: 'discover/movie?sort_by=popularity.desc',
            icon: 'M20 8h-2.81l2.55-4.42-1.73-1L15.17 7h-2.34l2.84-4.92-1.73-1L11.1 6H8.76l2.84-4.92-1.73-1L7.03 5H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z'
        },
        {
            type: 'catalog',
            action: 'all_series',
            title: 'Все сериалы',
            url: 'discover/tv?without_genres=16&sort_by=popularity.desc',
            icon: 'M19 3H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h6v2H7v2h10v-2h-4v-2h6c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 12H5V5h14v10z'
        },
        {
            type: 'catalog',
            action: 'all_new_movies',
            title: 'Новинки кино',
            url: 'discover/movie?sort_by=primary_release_date.desc',
            icon: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z'
        },
        {
            type: 'catalog',
            action: 'all_new_series',
            title: 'Новинки сериалов',
            url: 'discover/tv?without_genres=16&sort_by=first_air_date.desc',
            icon: 'M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z'
        },
        {
            type: 'catalog',
            action: 'year_movies_2026',
            title: 'Кино 2026',
            url: 'discover/movie?primary_release_date.gte=2026-01-01&sort_by=popularity.desc',
            icon: 'M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z'
        },
        {
            type: 'catalog',
            action: 'year_series_2026',
            title: 'Сериалы 2026',
            url: 'discover/tv?without_genres=16&first_air_date.gte=2026-01-01&sort_by=popularity.desc',
            icon: 'M7 11h2v2H7zm0 4h2v2H7zm4-4h2v2h-2zm0 4h2v2h-2zm4-4h2v2h-2zM19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V9h14v10z'
        },
        {
            type: 'catalog',
            action: 'masterpieces_movies',
            title: 'Шедевры кино (топ)',
            url: 'discover/movie?sort_by=vote_average.desc&vote_count.gte=500',
            icon: 'M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2z'
        },
        {
            type: 'catalog',
            action: 'top_movies',
            title: 'Топ кино',
            url: 'discover/movie?sort_by=vote_average.desc&vote_count.gte=150',
            icon: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'
        },
        {
            type: 'catalog',
            action: 'top_series',
            title: 'Топ сериалы',
            url: 'discover/tv?without_genres=16&sort_by=vote_average.desc&vote_count.gte=150',
            icon: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z'
        },
        {
            type: 'catalog',
            action: 'mood_chill',
            title: 'На вечер / ненапряжное',
            url: 'discover/movie?with_genres=35|10751&without_genres=27,53,18&sort_by=popularity.desc',
            icon: 'M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4v-2z'
        },
        {
            type: 'catalog',
            action: 'mood_dark',
            title: 'Мрачное и напряжённое',
            url: 'discover/movie?with_genres=53|80|9648&without_genres=16,35&sort_by=popularity.desc',
            icon: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z'
        },
        {
            type: 'catalog',
            action: 'kr_doramas',
            title: 'Дорамы',
            url: 'discover/tv?with_original_language=ko&without_genres=16&sort_by=popularity.desc',
            icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
        },
        {
            type: 'catalog',
            action: 'kr_new_doramas',
            title: 'Новые дорамы',
            url: 'discover/tv?with_original_language=ko&without_genres=16&sort_by=first_air_date.desc',
            icon: 'M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z'
        },
        {
            type: 'catalog',
            action: 'asia_doramas',
            title: 'Азиатские дорамы',
            url: 'discover/tv?with_original_language=ko|zh|ja&without_genres=16&sort_by=popularity.desc',
            icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z'
        },
        {
            type: 'catalog',
            action: 'tr_series',
            title: 'Турецкие сериалы',
            url: 'discover/tv?with_original_language=tr&without_genres=16&sort_by=popularity.desc',
            icon: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z'
        },
        {
            type: 'catalog',
            action: 'uk_series',
            title: 'Британские сериалы',
            url: 'discover/tv?with_origin_country=GB&without_genres=16&sort_by=popularity.desc',
            icon: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z'
        },
        {
            type: 'catalog',
            action: 'cartoons',
            title: 'Мультфильмы',
            url: 'discover/movie?with_genres=16&sort_by=popularity.desc',
            icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l4.59-4.58L18 11l-6 6z'
        },
        {
            type: 'catalog',
            action: 'anime_series',
            title: 'Аниме',
            url: 'discover/tv?with_original_language=ja&with_genres=16&sort_by=popularity.desc',
            icon: 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z'
        },
        {
            type: 'catalog',
            action: 'documentaries',
            title: 'Документальное',
            url: 'discover/movie?with_genres=99&sort_by=popularity.desc',
            icon: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z'
        },
        {
            type: 'catalog',
            action: 'music_concerts',
            title: 'Концерты и музыка',
            url: 'discover/movie?with_genres=10402&sort_by=popularity.desc',
            icon: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z'
        },
        {
            type: 'catalog',
            action: 'martial_action',
            title: 'Боевые искусства и экшен',
            url: 'discover/movie?with_original_language=id|th|ko|ja|zh&with_genres=28&without_genres=16&vote_count.gte=25&sort_by=popularity.desc',
            icon: 'M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z'
        },
        {
            type: 'catalog',
            action: 'mature_movies',
            title: 'Кино 18+',
            url: 'discover/movie?with_genres=27|53|18&without_genres=16&sort_by=popularity.desc',
            icon: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z'
        },
        {
            type: 'search',
            action: 'quick_search',
            title: 'Быстрый поиск',
            icon: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z'
        }
    ];

    function createItem(cfg) {
        return $('<li class="menu__item selector" data-action="' + cfg.action + '">' +
            '<div class="menu__ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="' + cfg.icon + '"/></svg></div>' +
            '<div class="menu__text">' + cfg.title + '</div>' +
        '</li>');
    }

    function openAction(cfg) {
        if (!window.Lampa) return;

        if (cfg.type === 'search') {
            if (Lampa.Search && typeof Lampa.Search.open === 'function') {
                Lampa.Search.open();
            } else if (Lampa.Activity && typeof Lampa.Activity.push === 'function') {
                Lampa.Activity.push({
                    component: 'search',
                    title: cfg.title
                });
            }
            return;
        }

        if (Lampa.Activity && typeof Lampa.Activity.push === 'function') {
            Lampa.Activity.push({
                url: cfg.url,
                title: cfg.title,
                component: 'category_full',
                source: 'tmdb',
                page: 1
            });
        }
    }

    function startPlugin() {
        var list = $('.menu .menu__list').eq(0);
        if (!list.length) return;

        for (var i = 0; i < ITEMS.length; i++) {
            var cfg = ITEMS[i];
            if (list.find('[data-action="' + cfg.action + '"]').length) continue;

            (function (itemCfg) {
                var el = createItem(itemCfg);
                el.on('hover:enter', function () {
                    openAction(itemCfg);
                });
                list.append(el);
            })(cfg);
        }
    }

    if (window.appready) {
        startPlugin();
    } else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
