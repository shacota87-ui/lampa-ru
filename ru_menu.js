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
            title:
