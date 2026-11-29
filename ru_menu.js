(function () {
    'use strict';

    var MOVIES_URL = 'discover/movie?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10';
    var SERIES_URL = 'discover/tv?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10';
    var NEW_URL = 'discover/movie?with_origin_country=RU&sort_by=primary_release_date.desc&vote_count.gte=3';

    function createItem(action, title, svgPath) {
        return $('<li class="menu__item selector" data-action="' + action + '">' +
            '<div class="menu__ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="' + svgPath + '"/></svg></div>' +
            '<div class="menu__text">' + title + '</div>' +
        '</li>');
    }

    function openCatalog(url, title) {
        Lampa.Activity.push({
            url: url,
            title: title,
            component: 'category_full',
            source: 'tmdb',
            page: 1
        });
    }

    function startPlugin() {
        var list = $('.menu .menu__list').eq(0);
        if (!list.length || list.find('[data-action="ru_movies"]').length) return;

        var movies = createItem(
            'ru_movies',
            'Русские фильмы',
            'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z'
        );

        var series = createItem(
            'ru_series',
            'Русские сериалы',
            'M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z'
        );

        var fresh = createItem(
            'ru_fresh',
            'Русские новинки',
            'M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z'
        );

        movies.on('hover:enter', function () {
            openCatalog(MOVIES_URL, 'Русские фильмы');
        });

        series.on('hover:enter', function () {
            openCatalog(SERIES_URL, 'Русские сериалы');
        });

        fresh.on('hover:enter', function () {
            openCatalog(NEW_URL, 'Русские новинки');
        });

        list.append(movies).append(series).append(fresh);
    }

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
