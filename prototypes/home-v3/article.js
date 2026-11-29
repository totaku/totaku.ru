const outline = document.querySelector('.article-toc');
if (matchMedia('(min-width: 851px)').matches) outline.open = true;

const copyStatus = document.querySelector('#article-copy-status');
for (const button of document.querySelectorAll('.article-copy')) {
    const code = button.closest('.article-code').querySelector('code');
    let reset;
    button.hidden = false;
    button.addEventListener('click', async () => {
        clearTimeout(reset);
        try {
            await navigator.clipboard.writeText(code.textContent);
            button.textContent = 'Скопировано';
            copyStatus.textContent = 'Код скопирован';
        } catch {
            button.textContent = 'Не скопировалось';
            copyStatus.textContent = 'Выделите и скопируйте код вручную';
        }
        reset = setTimeout(() => {
            button.textContent = 'Копировать';
            copyStatus.textContent = '';
        }, 2200);
    });
}
