(function () {
    'use strict';

    var ROWS = [
        {
            title: 'Русские сериалы',
            url: 'discover/tv?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10',
            type: 'tv'
        },
        {
            title: 'Русские фильмы',
            url: 'discover/movie?with_origin_country=RU&sort_by=popularity.desc&vote_count.gte=10',
            type: 'movie'
        },
        {
            title: 'Русские новинки',
            url: 'discover/movie?with_origin_country=RU&sort_by=primary_release_date.desc&vote_count.gte=3',
            type: 'movie'
        }
    ];

    function loadRussianRows(done) {
        var loaded = [];
        var left = ROWS.length;

        ROWS.forEach(function (row, idx) {
            var endpoint = Lampa.TMDB.api(row.url + '&page=1');

            Lampa.Network.silent(endpoint, function (json) {
                if (json && json.results && json.results.length) {
                    json.results.forEach(function (item) {
                        item.media_type = row.type;
                    });

                    loaded[idx] = {
                        results: json.results,
                        title: row.title,
                        url: row.url,
                        source: 'tmdb',
                        params: {
                            module: 'tmdb'
                        }
                    };
                }
                finish();
            }, function () {
                finish();
            });
        });

        function finish() {
            left--;
            if (left > 0) return;
            done(loaded.filter(Boolean));
        }
    }

    function hookMainPage() {
        // 1. Хук для новых версий Lampa (через Lampa.Maker.map('Main'))
        if (Lampa.Maker && Lampa.Maker.map && !Lampa.Maker._ruMainHooked) {
            var origMap = Lampa.Maker.map;
            Lampa.Maker._ruMainHooked = true;

            Lampa.Maker.map = function (name) {
                var res = origMap.apply(this, arguments);
                if (name === 'Main' && res && res.Items && !res.Items._ruHooked) {
                    var origOnCreate = res.Items.onCreate;
                    res.Items._ruHooked = true;

                    res.Items.onCreate = function () {
                        var self = this;
                        loadRussianRows(function (ruRows) {
                            ruRows.forEach(function (r) {
                                self.append(r);
                            });
                        });
                        if (origOnCreate) return origOnCreate.apply(this, arguments);
                    };
                }
                return res;
            };
        }

        // 2. Хук для классического Lampa.Api.sources.tmdb.main
        if (Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb && !Lampa.Api.sources.tmdb._ruHooked) {
            var origMain = Lampa.Api.sources.tmdb.main;
            Lampa.Api.sources.tmdb._ruHooked = true;

            Lampa.Api.sources.tmdb.main = function (params, oncomplite, onerror) {
                origMain.call(this, params, function (data) {
                    var results = Array.isArray(data) ? data : [];
                    loadRussianRows(function (ruRows) {
                        oncomplite(ruRows.concat(results));
                    });
                }, onerror);
            };
        }
    }

    function addMenuItems() {
        var list = $('.menu .menu__list').eq(0);
        if (!list.length || list.find('[data-action="ru_series"]').length) return;

        var icons = [
            'M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z',
            'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z',
            'M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z'
        ];

        var actions = ['ru_series', 'ru_movies', 'ru_fresh'];

        ROWS.forEach(function (row, idx) {
            var item = $('<li class="menu__item selector" data-action="' + actions[idx] + '">' +
                '<div class="menu__ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="' + icons[idx] + '"/></svg></div>' +
                '<div class="menu__text">' + row.title + '</div>' +
            '</li>');

            item.on('hover:enter', function () {
                Lampa.Activity.push({
                    url: row.url,
                    title: row.title,
                    component: 'category_full',
                    source: 'tmdb',
                    page: 1
                });
            });

            list.append(item);
        });
    }

    function startPlugin() {
        hookMainPage();
        addMenuItems();
    }

    // Ставим хук максимально рано, ещё до appready
    hookMainPage();

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
