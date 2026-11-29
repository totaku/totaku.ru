// Для новой ссылки добавьте SVG в icons/ и строку с названием, адресом и именем файла.
const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/totaku', icon: 'github.svg' },
    { label: 'Telegram', href: 'https://t.me/totaku', icon: 'telegram.svg' },
    {
        label: 'Twitter',
        href: 'https://twitter.com/totaku',
        icon: 'twitter.svg',
    },
    {
        label: 'Last.fm',
        href: 'https://last.fm/user/totaku-kun',
        icon: 'lastfm.svg',
    },
];

const socialList = document.querySelector('#socials');
for (const { label, href, icon } of socialLinks) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = href;
    const glyph = document.createElement('img');
    glyph.className = 'social-icon';
    glyph.src = 'icons/' + icon;
    glyph.alt = '';
    glyph.width = 15;
    glyph.height = 15;
    link.append(glyph, label);
    item.append(link);
    socialList.append(item);
}
