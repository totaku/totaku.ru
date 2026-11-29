const root = document.documentElement;
const theme = document.querySelector('.theme');
let savedTheme;
try {
    savedTheme = localStorage.getItem('totaku-prototype-theme');
} catch {
    // Локальный файл может быть открыт с отключённым хранилищем.
}

function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
}

setTheme(
    savedTheme
        ? savedTheme === 'dark'
        : matchMedia('(prefers-color-scheme: dark)').matches
);
theme.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
    try {
        localStorage.setItem('totaku-prototype-theme', root.dataset.theme);
    } catch {
        // Переключатель работает и без сохранения настройки.
    }
});

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Moscow',
});
function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
}

function postContent(post, featured = false) {
    const meta = element('div', '', 'meta');
    const date = element('time', dateFormat.format(new Date(post.date)));
    date.dateTime = post.date;
    meta.append(date);
    if (post.categories.length)
        meta.append(element('span', post.categories[0]));

    const heading = element(featured ? 'h2' : 'h3');
    const link = element('a', post.title);
    link.href = 'https://totaku.ru/' + encodeURIComponent(post.slug) + '/';
    heading.append(link);

    const content = element('div', '', featured ? 'lead-copy' : '');
    content.append(meta, heading);
    if (post.description) content.append(element('p', post.description));
    return content;
}

function cover(post, featured = false) {
    const image = element('img', '', featured ? '' : 'cover');
    image.src = '../../src/content/posts/' + post.cover;
    image.alt = '';
    image.width = 640;
    image.height = 360;
    image.loading = featured ? 'eager' : 'lazy';
    if (featured) image.fetchPriority = 'high';
    return image;
}

const [latest, ...archive] = posts;
const lead = document.querySelector('#lead');
lead.append(postContent(latest, true));
if (latest.cover) lead.append(cover(latest, true));

const filter = document.querySelector('#category');
for (const category of [
    ...new Set(posts.flatMap((post) => post.categories)),
].sort((a, b) => a.localeCompare(b, 'ru'))) {
    filter.add(new Option(category, category));
}

const feed = document.querySelector('#feed');
const more = document.querySelector('#more');
const sentinel = document.querySelector('#sentinel');
const feedStatus = document.querySelector('#feed-status');
const batchSize = 9;
let matching = archive;
let shown = 0;

function appendBatch(focusFirst = false) {
    const batch = matching.slice(shown, shown + batchSize);
    if (!batch.length) return;
    let firstLink;
    for (const post of batch) {
        const entry = element('article', '', 'entry');
        if (post.cover) entry.append(cover(post));
        entry.append(postContent(post));
        firstLink ??= entry.querySelector('a');
        feed.append(entry);
    }
    shown += batch.length;
    more.hidden = shown >= matching.length;
    feedStatus.textContent = `Показано ${shown} из ${matching.length}`;
    if (focusFirst) firstLink.focus();
}

const observer =
    'IntersectionObserver' in window
        ? new IntersectionObserver(
              ([entry]) => {
                  if (entry.isIntersecting && !more.matches(':focus'))
                      appendBatch();
              },
              { rootMargin: '180px' }
          )
        : null;

function reset() {
    matching = filter.value
        ? posts.filter((post) => post.categories.includes(filter.value))
        : archive;
    shown = 0;
    feed.replaceChildren();
    observer?.unobserve(sentinel);
    appendBatch();
    if (!more.hidden) observer?.observe(sentinel);
}

more.addEventListener('click', () => appendBatch(true));
filter.addEventListener('change', reset);
reset();
