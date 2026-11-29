(function () {
    'use strict';

    var MOVIES_URL = 'discover/movie?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10';
    var SERIES_URL = 'discover/tv?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10';

    function fetchRow(url, title, type, callback) {
        var endpoint = Lampa.TMDB.api(url + '&page=1');

        Lampa.Network.silent(endpoint, function (json) {
            var results = (json && json.results) ? json.results.slice(0, 12) : [];

            results.forEach(function (item) {
                item.media_type = type;
            });

            callback({
                title: title,
                results: results,
                url: url,
                type: type
            });
        }, function () {
            callback({
                title: title,
                results: [],
                url: url,
                type: type
            });
        });
    }

    function addMainRows() {
        Lampa.Listener.follow('main', function (e) {
            if (e.type !== 'complite' || !e.object || !e.object.activity) return;

            var render = e.object.activity.render();
            if (!render || render.find('.ru-home-row').length) return;

            fetchRow(MOVIES_URL, 'Русские фильмы', 'movie', function (moviesData) {
                fetchRow(SERIES_URL, 'Русские сериалы', 'tv', function (seriesData) {
                    [moviesData, seriesData].forEach(function (rowData) {
                        if (!rowData.results.length) return;

                        var body = Lampa.Template.get('items_line', {
                            title: rowData.title
                        });

                        body.addClass('ru-home-row');

                        var line = body.find('.items-line__body');

                        rowData.results.forEach(function (cardData) {
                            var card = Lampa.Template.get('card', cardData);

                            card.on('hover:enter', function () {
                                Lampa.Activity.push({
                                    url: '',
                                    component: 'full',
                                    id: cardData.id,
                                    method: rowData.type,
                                    card: cardData,
                                    source: 'tmdb'
                                });
                            });

                            line.append(card);
                        });

                        var moreBtn = body.find('.items-line__more');
                        if (moreBtn.length) {
                            moreBtn.on('hover:enter', function () {
                                Lampa.Activity.push({
                                    url: rowData.url,
                                    title: rowData.title,
                                    component: 'category_full',
                                    source: 'tmdb',
                                    page: 1
                                });
                            });
                        }

                        render.find('.scroll__body').prepend(body);
                    });
                });
            });
        });
    }

    function addMenuItems() {
        if ($('.menu .menu__list [data-action="ru_movies"]').length) return;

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
                url: MOVIES_URL,
                title: 'Русские фильмы',
                component: 'category_full',
                source: 'tmdb',
                page: 1
            });
        });

        series.on('hover:enter', function () {
            Lampa.Activity.push({
                url: SERIES_URL,
                title: 'Русские сериалы',
                component: 'category_full',
                source: 'tmdb',
                page: 1
            });
        });

        $('.menu .menu__list').eq(0).append(movies).append(series);
    }

    function startPlugin() {
        addMenuItems();
        addMainRows();
    }

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
