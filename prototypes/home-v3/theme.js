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
