(function () {
    'use strict';

    function startPlugin() {
        var movies = $('<li class="menu__item selector" data-action="ru_movies">' +
            '<div class="menu__ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg></div>' +
            '<div class="menu__text">Русские фильмы</div>' +
        '</li>');

        var series = $('<li class="menu__item selector" data-action="ru_series">' +
            '<div class="menu__ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/></svg></div>' +
            '<div class="menu__text">Русские сериалы</div>' +
        '</li>');

        movies.on('hover:enter', function () {
            Lampa.Activity.push({
                url: 'discover/movie?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10',
                title: 'Русские фильмы',
                component: 'category_full',
                source: 'tmdb',
                page: 1
            });
        });

        series.on('hover:enter', function () {
            Lampa.Activity.push({
                url: 'discover/tv?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10',
                title: 'Русские сериалы',
                component: 'category_full',
                source: 'tmdb',
                page: 1
            });
        });

        $('.menu .menu__list').eq(0).append(movies).append(series);
    }

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
