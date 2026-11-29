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
