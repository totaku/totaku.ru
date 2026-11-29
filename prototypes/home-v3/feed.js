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

function postContent(post, featured) {
    const meta = element('div', '', 'meta');
    const date = element('time', dateFormat.format(new Date(post.date)));
    date.dateTime = post.date;
    meta.append(date);
    if (post.categories.length)
        meta.append(element('span', post.categories[0]));

    const heading = element('h3');
    const link = element('a', post.title, 'post-link');
    link.href =
        post.slug === 'ustanovka-docker-i-docker-compose-na-ubuntu-26-04'
            ? 'article-docker.html'
            : 'https://totaku.ru/' + encodeURIComponent(post.slug) + '/';
    heading.append(link);

    const content = element('div', '', featured ? 'lead-copy' : 'entry-copy');
    content.append(meta, heading);
    if (post.description) content.append(element('p', post.description));
    return content;
}

function cover(post, eager) {
    const image = element('img', '', 'cover');
    image.src = '../../src/content/posts/' + post.cover;
    image.alt = '';
    image.width = 640;
    image.height = 360;
    image.loading = eager ? 'eager' : 'lazy';
    if (eager) image.fetchPriority = 'high';
    return image;
}

function postCard(post, variant = 'entry') {
    const card = element('article', '', variant);
    const featured = variant !== 'entry';
    const content = postContent(post, featured);
    if (post.cover) card.append(cover(post, variant === 'lead lead-wide'));
    card.append(content);
    return card;
}

const feed = document.querySelector('#feed');
const featured = document.querySelector('#featured');
if (featured) {
    const featuredSlugs = [
        'ustanovka-docker-i-docker-compose-na-ubuntu-26-04',
        'why-fish-is-better-than-zsh-and-bash',
        'ustanovka-docker-i-docker-compose-na-ubuntu-24-04',
    ];
    const featuredPosts = featuredSlugs
        .map((slug) => posts.find((post) => post.slug === slug))
        .filter(Boolean);
    const recentPosts = posts.filter(
        (post) => !featuredSlugs.includes(post.slug)
    );
    featured.append(
        ...featuredPosts.map((post, index) =>
            postCard(post, index === 0 ? 'lead lead-wide' : 'lead lead-small')
        )
    );
    feed.append(...recentPosts.slice(0, 6).map((post) => postCard(post)));
} else {
    setupArchive();
}

function setupArchive() {
    const filter = document.querySelector('#category');
    for (const category of [
        ...new Set(posts.flatMap((post) => post.categories)),
    ].sort((a, b) => a.localeCompare(b, 'ru'))) {
        filter.add(new Option(category, category));
    }

    const more = document.querySelector('#more');
    const sentinel = document.querySelector('#sentinel');
    const feedStatus = document.querySelector('#feed-status');
    const batchSize = 9;
    let matching = posts;
    let shown = 0;

    function appendBatch(focusFirst = false) {
        const batch = matching.slice(shown, shown + batchSize);
        if (!batch.length) return;
        let firstLink;
        for (const post of batch) {
            const entry = postCard(post);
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
            : posts;
        shown = 0;
        feed.replaceChildren();
        observer?.unobserve(sentinel);
        appendBatch();
        if (!more.hidden) observer?.observe(sentinel);
    }

    more.addEventListener('click', () => appendBatch(true));
    filter.addEventListener('change', reset);
    reset();
}
