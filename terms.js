// ?lang=ru / ?lang=ja ならその言語版、それ以外は英語版を表示する
// 中国語・韓国語を選んでいる人には英語版を出し、対応言語を知らせる
(function () {
    const TITLES = {
        en: 'Terms of Service - Blur Remover for VK Video',
        ru: 'Условия использования - Blur Remover for VK Video',
        ja: '利用規約 - Blur Remover for VK Video'
    };
    const lang = new URLSearchParams(location.search).get('lang') || 'en';
    const show = TITLES[lang] ? lang : 'en';

    document.documentElement.lang = show;
    document.title = TITLES[show];
    document.querySelectorAll('article').forEach(article => {
        article.hidden = article.lang !== show;
    });
    document.getElementById('langNote').hidden = !(lang === 'zh' || lang === 'ko');
})();
