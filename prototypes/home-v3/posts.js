// Снимок опубликованных постов для автономного HTML-прототипа.
const posts = [
    {
        "slug": "ustanovka-docker-i-docker-compose-na-ubuntu-26-04",
        "title": "Установка Docker и Docker Compose на Ubuntu 26.04",
        "date": "2026-08-19T09:00:00.000Z",
        "description": "Убунту снова обновили, докер как ставился одной командой, так и ставится — просто чуть по-другому.",
        "cover": "images/cover/ustanovka-docker-i-docker-compose-na-ubuntu-26-04.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "why-fish-is-better-than-zsh-and-bash",
        "title": "Почему Fish лучше Zsh и уж тем более Bash",
        "date": "2026-03-31T19:05:00.000Z",
        "description": "Личный опыт перехода с Bash и Zsh на Fish Shell: автодополнение из коробки, подсветка синтаксиса, человеческий язык скриптов и настройка без боли. Разбираю, чем Fish объективно удобнее для ежедневной работы в терминале.",
        "cover": "images/cover/why-fish-is-better-than-zsh-and-bash.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ustanovka-docker-i-docker-compose-na-ubuntu-24-04",
        "title": "Установка Docker и Docker-compose на Ubuntu 24.04",
        "date": "2024-04-30T12:35:19.000Z",
        "description": "В этом посте я расскажу как быстро и просто установить Docker и Docker-compose на Ubuntu 24.04",
        "cover": "images/cover/ustanovka-docker-i-docker-compose-na-ubuntu-24-04.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "how-to-embed-youtube-in-nuxt-website-via-markdown-file",
        "title": "Как встроить Youtube в сайт на Nuxt используя Markdown",
        "date": "2023-12-04T13:32:18.000Z",
        "description": "Встраивать Youtube в блог с Nuxt еще никогда не было так просто. Подключите к нему пакет `lite-youtube-embed`, создайте плагин и компонент Nuxt, и все. Дальше вы сможете использовать этот компонент во всех своимх Markdown файлах.",
        "cover": "images/cover/how-to-embed-youtube-in-nuxt-website-via-markdown-file.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ustanovka-docker-i-docker-compose-na-ubuntu-22-04",
        "title": "Установка Docker и Docker-compose на Ubuntu 22.04",
        "date": "2022-05-30T12:35:19.000Z",
        "description": "В этом посте я расскажу как быстро и просто установить Docker и Docker-compose на Ubuntu 22.04",
        "cover": "images/cover/ustanovka-docker-i-docker-compose-na-ubuntu-22-04.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "keeping-your-local-and-remote-sites-synchronized-drupal",
        "title": "Синхронизация локальных и рабочих сайтов на Drupal 8/9",
        "date": "2022-05-17T12:10:44.000Z",
        "description": "Как синхронизировать локальную и рабочую копию сайта на Drupal 8/9. Да все очень просто и логично!",
        "cover": "images/cover/keeping-your-local-and-remote-sites-synchronized-drupal.jpeg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "how-to-perform-automated-backups-on-drupal-8-or-9-website",
        "title": "Делаем автоматическое резервное копирование сайта на Drupal 8/9",
        "date": "2021-04-13T17:32:18.000Z",
        "description": "Несколько способов автоматического резервного копирования сайтов на Drupal 8/9. На самом деле не все так сложно как кажется. Даже не обязательно иметь доступ к терминалу.",
        "cover": "images/cover/how-to-perform-automated-backups-on-drupal-8-or-9-website.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "drupal-9-docker",
        "title": "Docker и Drupal 9 — как быстро их свести",
        "date": "2020-12-21T13:38:03.000Z",
        "description": "Устанавливаем Drupal 9 использую DDEV для локальной разработки.",
        "cover": "images/cover/drupal-9-docker.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "supernatural-is-over",
        "title": "Сверхъестественное все",
        "date": "2020-12-09T13:35:08.000Z",
        "description": "Наконец-то оно закончилось! Наконец-то! 15 лет, шел сериал. Я смотрел его конечно же не столько, уже не помню на выходе какого сезона я начал смотреть. Но мнение мое не изменилось, закрыть его надо было еще на первом сезоне и это была бы куда лучше концовка, чем то что показали.",
        "cover": "images/cover/supernatural-is-over.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "assassin-s-creed-odyssey-the-fate-of-atlantis",
        "title": "Поиграл в «Судьбу Атлантиды»",
        "date": "2020-12-08T15:43:57.000Z",
        "description": "Примерно неделю назад, решил дать шанс DLC «Судьба Атлантиды» для Assassin’s Creed Odyssey (про саму игру я обязательно как нибудь возможно нет напишу). Слышал от знакомых, что оно хорошее. Запустил и охренел!",
        "cover": "images/cover/assassin-s-creed-odyssey-the-fate-of-atlantis.jpg",
        "categories": [
            "Игры"
        ]
    },
    {
        "slug": "embed-a-codepen-in-a-hugo-site",
        "title": "Встраиваем Codepen в сайт на Hugo",
        "date": "2020-11-03T11:20:31.000Z",
        "description": "Codepen можно очень просто встроить в посты на hugo используя кастомные шорткоды.",
        "cover": "images/cover/embed-a-codepen-in-a-hugo-site.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "telegram",
        "title": "Телеграмм",
        "date": "2020-11-03T04:03:35.000Z",
        "description": "Просто списочек моих телеграм каналов и чатов. Дуров — верни стену!",
        "cover": "images/cover/telegram.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "yarn-ili-npm-vsie-chto-vam-nuzhno-znat-o-nikh",
        "title": "Yarn или npm: все, что вам нужно знать о них",
        "date": "2020-07-29T13:31:18.000Z",
        "description": "Yarn это новый менеджер пакетов, совместно созданный Facebook,  Google, Exponent и Tilde.",
        "cover": "images/cover/yarn-ili-npm-vsie-chto-vam-nuzhno-znat-o-nikh.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "25-krieativnykh-stranits-404-s-krutoi-animatsiiei",
        "title": "25 креативных страниц 404 с крутой анимацией",
        "date": "2020-06-26T12:42:10.000Z",
        "description": "Если вы откроете страницу, которой нет (больше не существует), вы будете переправлены на страницу 404. Это не плохо, потому что на странице 404 можно творить чудеса и красоту.",
        "cover": "images/cover/25-krieativnykh-stranits-404-s-krutoi-animatsiiei.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ustanovka-docker-i-docker-compose-na-ubuntu-20-04",
        "title": "Установка Docker и Docker-compose на Ubuntu 20.04",
        "date": "2020-06-09T12:35:19.000Z",
        "description": "В этом посте я расскажу как быстро и просто установить Docker и Docker-compose на Ubuntu 20.04",
        "cover": "images/cover/ustanovka-docker-i-docker-compose-na-ubuntu-20-04.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "35",
        "title": "35",
        "date": "2020-06-09T09:41:40.000Z",
        "description": "Когда-то в прошлом году мне исполнилось 35. Я больше не орал как Джо в Друзьях. Нет, мне просто исполнилось 35.",
        "cover": "images/cover/35.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "15-cool-animated-css-hover-effects",
        "title": "15 крутых анимированных CSS Hover эффектов",
        "date": "2020-05-25T08:00:37.000Z",
        "description": "Новая коллекция бесплатных анимированных CSS Hover эффектов с примерами и кодом.",
        "cover": "images/cover/15-cool-animated-css-hover-effects.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "drupal-8-nginx-i-lets-encrypt",
        "title": "Drupal 8, nginx и Let's Encrypt",
        "date": "2019-04-04T06:50:42.000Z",
        "description": "Нашел хорошую заметку о дружбе Drupal 8, nginx и Let's Encrypt. Сделал для вас перевод.",
        "cover": "images/cover/drupal-8-nginx-i-lets-encrypt.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "diablo-iii-reaper-of-souls-skaz-o-tom-kak-ia-v-chudo-dolinu-khodil",
        "title": "Diablo III, сказ о том как я в чудо-долину ходил",
        "date": "2019-03-06T19:03:48.000Z",
        "description": "Как легко и просто найти Чудо Долину в Diablo III.",
        "cover": "images/cover/diablo-iii-reaper-of-souls-skaz-o-tom-kak-ia-v-chudo-dolinu-khodil.jpg",
        "categories": [
            "Игры"
        ]
    },
    {
        "slug": "kak-sdielat-biushchieiesia-sierdtsie-na-chistom-css",
        "title": "Как сделать бьющееся сердце на чистом CSS",
        "date": "2019-02-15T14:28:16.000Z",
        "description": "Каждый год 14 февраля многие люди обмениваются открытками, конфетами, подарками или цветами со своей особой «валентинкой». День романтики, который мы называем Днем Святого Валентина, назван в честь христианского мученика и восходит к 5-му веку, но берет свое начало в римском празднике Луперкалия.",
        "cover": "images/cover/kak-sdielat-biushchieiesia-sierdtsie-na-chistom-css.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "itoghi-2018",
        "title": "Итоги 2018",
        "date": "2019-01-07T20:39:27.000Z",
        "description": "Очередные итоги года. Ну пусть будут.",
        "cover": "images/cover/itoghi-2018.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "moia-zhizn-s-ps4",
        "title": "Моя жизнь с PS4",
        "date": "2018-12-18T16:55:26.000Z",
        "description": "Тут Sony сделали забавную штуку. Суть ее показать куда уходит ваша жизнь и вот мои результаты.",
        "cover": "images/cover/moia-zhizn-s-ps4.jpg",
        "categories": [
            "Игры"
        ]
    },
    {
        "slug": "marvel-dc-we-will-rock-you",
        "title": "Marvel Dc We Will Rock You",
        "date": "2018-12-13T11:20:03.000Z",
        "description": "Да что может быть лучше мэшапа супер героики и классического трека? Правильно НИЧЕГО!",
        "cover": "images/cover/marvel-dc-we-will-rock-you.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "drupal-commerce-i-total-order",
        "title": "Drupal Commerce и Total order",
        "date": "2018-12-12T05:40:00.000Z",
        "description": "Если вы хоть раз делали сайт на Drupal Commerce, то сталкивались с непереводимой строкой Order Total. В сети достаточно решений этой проблемы, но вот самое простое.",
        "cover": "images/cover/drupal-commerce-i-total-order.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "bojtsovskij-klub",
        "title": "Бойцовский клуб",
        "date": "2018-10-29T05:02:00.000Z",
        "description": "Цитата ил фильма или книги Бойцовский клуб",
        "cover": "images/cover/bojtsovskij-klub.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "trainspotting",
        "title": "На игле",
        "date": "2018-06-14T11:55:41.000Z",
        "description": "Цитаты из фильма На игле / Trainspotting",
        "cover": "images/cover/trainspotting.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "ustanovka-docker-i-docker-compose-v-ubuntu-18-04",
        "title": "Установка Docker и Docker-compose на Ubuntu 18.04",
        "date": "2018-06-07T04:07:48.000Z",
        "description": "В этом посте я расскажу как быстро и просто установить Docker и Docker-compose на Ubuntu 18.04",
        "cover": "images/cover/ustanovka-docker-i-docker-compose-v-ubuntu-18-04.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "15-faktov-o-dzhokierie-i-iegho-tielie",
        "title": "15 фактов о Джокере и его теле",
        "date": "2018-04-10T05:17:48.000Z",
        "description": "Джокер, вероятно, величайший злодей в современной комикс культуре. С момента своего дебюта в 1940 году в Бэтмене #1, преступный принц Готэма прошел по огромному пути разрушений во вселенной комиксов DC.",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "samyie-shokiruiushchiie-ubiistva-karatielia",
        "title": "Самые шокирующие убийства Карателя",
        "date": "2018-03-28T05:51:56.000Z",
        "description": "ТВ адаптация комикса о Карателе уже доступна для просмотра. Казалось бы, в современном мире, где каждый день кто-то в кого-то стреляет, трудно удивить персонажем с кучей стволов.",
        "cover": "images/cover/samyie-shokiruiushchiie-ubiistva-karatielia.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "kul-stori-bro-3",
        "title": "Кул стори, бро #3",
        "date": "2018-03-27T08:31:55.000Z",
        "description": "Я ленивая скотина и празднички все попортили, поэтому совсем чуть чуть в этот раз.",
        "cover": "images/cover/kul-stori-bro-3.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "no-mans-sky-nie-tak-ghrustno-nie-tak-piechalno",
        "title": "No man's sky — не так грустно, не так печально",
        "date": "2018-03-15T04:28:28.000Z",
        "description": "Космовыживачь No man's sky не так печален как положено думать.",
        "cover": "images/cover/no-mans-sky-nie-tak-ghrustno-nie-tak-piechalno.jpg",
        "categories": [
            "Игры"
        ]
    },
    {
        "slug": "kul-stori-bro-2",
        "title": "Кул стори, бро #2",
        "date": "2018-03-11T16:23:53.000Z",
        "description": "Я ленивая скотина и празднички все попортили, поэтому совсем чуть чуть в этот раз.",
        "cover": "images/cover/kul-stori-bro-2.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "kul-stori-bro-1",
        "title": "Кул стори, бро #1",
        "date": "2018-03-04T17:37:01.000Z",
        "description": "Тотаку — слоупотаку! Я читаю медленно и иногда совершенно не верно. Но вот я собрал не много интересных историй из разных сфер.",
        "cover": "images/cover/kul-stori-bro-1.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "nginxconfig-io-sait-kotoryi-pomozhiet-nastroit-vieb-siervier-nginx",
        "title": "nginxconfig.io — сайт, который поможет настроить веб-сервер nginx",
        "date": "2018-02-13T02:23:04.000Z",
        "description": "Nginx — это прекрасный быстрый веб-сервер, на котором работает что-то около половины интернета. Увы, достоинство, которым nginx не обладает, — это простота настройки.",
        "cover": "images/cover/nginxconfig-io-sait-kotoryi-pomozhiet-nastroit-vieb-siervier-nginx.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "nie-obnovliaietsia-atom-na-macos",
        "title": "Не обновляется Atom на macOS? Чиним это дерьмо!",
        "date": "2018-01-18T04:35:16.000Z",
        "description": "Решаем проблему Could not create temporary directory: Permission denied при обновление Atom на macOS. ",
        "cover": "images/cover/nie-obnovliaietsia-atom-na-macos.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "cbros-parolia-mysql-chieriez-komandnuiu-stroku",
        "title": "Cброс пароля mysql через командную строку",
        "date": "2018-01-16T04:14:58.000Z",
        "description": "Консоль ван лав. В ней можно делать всякое а можно просто запустить mc  и радоваться жизни ^_^ Но сегодня я поведаю вам, как сбросить пароль любого пользователя MySQL в этой самой консоли.",
        "cover": "images/cover/cbros-parolia-mysql-chieriez-komandnuiu-stroku.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "shablony-stranits-i-nod-v-drupal-7",
        "title": "Шаблоны страниц и нод в Drupal 7",
        "date": "2018-01-14T10:19:30.000Z",
        "description": "Т.к. я до сих пор дружу с Drupal 7, но не все о нем помню и не все полезные ссылки у меня до сих пор сохранены, я бесчестно и без разрешения автора спиздил этот материал. Прости меня автор.",
        "cover": "images/cover/shablony-stranits-i-nod-v-drupal-7.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "miass-studio-nu-takoie",
        "title": "Miass Studio — ну такое",
        "date": "2017-12-26T14:03:33.000Z",
        "description": "Как то раз меня жена затащила на фотосессию в [Miass Studio](http://miass-studio.ru/). В самой студии я пробыл минут 10-15, сделали совместные кадры меня и жены.",
        "cover": "images/cover/miass-studio-nu-takoie.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "supier-ghieroiskiie-sierialy",
        "title": "Супер геройские сериалы",
        "date": "2017-12-21T07:47:21.000Z",
        "description": "Подборка супергеройских сериалов с толикой моего мнения.",
        "cover": "images/cover/supier-ghieroiskiie-sierialy.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "nieskolko-sposobov-izmienit-parol-v-wordpress",
        "title": "Несколько способов изменить пароль в WordPress",
        "date": "2017-11-23T08:05:50.000Z",
        "description": "Восстанавливаем пароль в Wordpress одного из самых популярных движков для блогов.",
        "cover": "images/cover/nieskolko-sposobov-izmienit-parol-v-wordpress.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "probliemy-mc-na-macos-sierra",
        "title": "Проблемы mc на macOS Sierra",
        "date": "2017-11-14T04:03:33.000Z",
        "description": "Проблема старая, а решил только что. С переездом на macOS Sierra у меня перестал запускаться Midnight Commander под рутом.",
        "cover": "images/cover/probliemy-mc-na-macos-sierra.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ostavaities-gholodnymi-ostavaities-biezrassudnymi",
        "title": "Оставайтесь голодными. Оставайтесь безрассудными.",
        "date": "2017-09-30T16:49:10.000Z",
        "description": "В 2005 году один из основателей компании Apple Стив Джобс выступил с небольшой речью перед выпускниками Стенфорда, престижного американского колледжа. С тех пор прошло уже много лет, сам Джобс умер от рака, а то выступление остается одним из самых сильных и мотивирующих текстов в истории человечества.",
        "cover": "images/cover/ostavaities-gholodnymi-ostavaities-biezrassudnymi.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "bolshaia-malienkaia-lozh",
        "title": "Большая маленькая ложь",
        "date": "2017-09-16T17:18:39.000Z",
        "description": "Большая маленькая ложь он же Big Little Lies охуительный 7 серийный сериал!",
        "cover": "images/cover/bolshaia-malienkaia-lozh.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "ustanovka-lemp-s-pomoshchiu-dockera",
        "title": "Установка LEMP с помощью Docker'а",
        "date": "2017-08-02T12:19:52.000Z",
        "description": "Не так давно из всех углов доносились крики о докоре шморек. А я тогда использовал на локалхосте Vagrant и не понимал нафига мне переходить на Docker.",
        "cover": "images/cover/ustanovka-lemp-s-pomoshchiu-dockera.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "kak-obnovit-ghost-0-11-x-do-ghost-1-0",
        "title": "Обновляем Ghost 0.11.x до Ghost 1.0",
        "date": "2017-07-28T09:12:03.000Z",
        "description": "Вчера анонсировали версию Ghost 1.0. Посмотрев на изменения я решил обновиться. Если вы тоже хотите это сделать, то это статья для вас. Ну а если вы хотите первый раз установить Ghost, то часть этой статьи тоже вам подойдет. Погнали!",
        "cover": "images/cover/kak-obnovit-ghost-0-11-x-do-ghost-1-0.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "kak-dobavit-izmienit-favicon-v-blog-na-ghost",
        "title": "Как добавить/изменить Favicon в блог на Ghost",
        "date": "2017-07-03T08:49:04.000Z",
        "description": "Некоторые шаги могу отличается от ваших, потому что местоположение favicon зависит от настроек темы. В этом примере я буду использовать стандартную тему Casper.",
        "cover": "images/cover/kak-dobavit-izmienit-favicon-v-blog-na-ghost.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "voiti-v-it",
        "title": "Войти в IT",
        "date": "2017-06-11T16:08:16.000Z",
        "description": "Что нужно для входа в IT. И нужно ли оно вам в целом.",
        "cover": "images/cover/voiti-v-it.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "16-biesplatnykh-knigh-po-javascript",
        "title": "16 бесплатных книг по JavaScript",
        "date": "2017-05-31T07:43:58.000Z",
        "description": "Коллекция бесплатных электронных книг для тех, кто хочет изучить JavaScript. Книги предоставляются в различных цифровых форматах: PDF, EPUB, HTML и др.",
        "cover": "images/cover/16-biesplatnykh-knigh-po-javascript.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "wordpress-markdown-druzia-navsieghda",
        "title": "WordPress + Markdown друзья навсегда",
        "date": "2017-05-27T08:20:23.000Z",
        "description": "Небольшая инструкция о том как начать писать посты в WordPress и оформлять их в разметке Markdown или MD, как ее называют в сокращенном варианте.",
        "cover": "images/cover/wordpress-markdown-druzia-navsieghda.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "kurs-iazyk-python",
        "title": "Курс «Язык Python»",
        "date": "2017-05-13T11:38:31.000Z",
        "description": "Обзорный курс по Python от Яндекса, выпущенный в 2016 году, лектор — Алексей Умнов. Рекомендуется к просмотру начинающим и тем, кто хочет изучить этот язык на базовом уровне с учетом всех тонкостей.",
        "cover": "images/cover/kurs-iazyk-python.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "sozdaniia-nginx-virtualhost-i-ustanovka-drupal-odnoi-komandoi",
        "title": "Создания Nginx VirtualHost и установка Drupal одной командой",
        "date": "2017-03-28T07:18:00.000Z",
        "description": "Если ты ленивый и безумный, то этот пост для тебя! Одна команда как которая сделает все за тебя, но лучше исключительно на локалхосте.",
        "cover": "images/cover/sozdaniia-nginx-virtualhost-i-ustanovka-drupal-odnoi-komandoi.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "15-cluchaiev-kopirovaniia-dedpulom-drughikh-piersonazhiei-komiksov",
        "title": "15 cлучаев копирования Дэдпулом других персонажей комиксов",
        "date": "2017-03-24T10:15:45.000Z",
        "description": "Говорят, что подражание - высшая форма лести. Если это так, то довольно много персонажей должны чувствовать себя польщенными Дэдпулом.",
        "cover": "images/cover/15-cluchaiev-kopirovaniia-dedpulom-drughikh-piersonazhiei-komiksov.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "supernatural",
        "title": "Сверхъестественное",
        "date": "2017-02-18T13:57:00.000Z",
        "description": "Сейчас я смотрю, ну как смотрю, просматриваю 10 сезон. И вы знаете, с момента как я несколько лет назад на него болт положил и до 10 сезона там не поменялось ничего!",
        "cover": "images/cover/supernatural.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "40-shparghalok-dlia-vieb-dizainierov-i-razrabotchikov",
        "title": "40+ шпаргалок для веб дизайнеров и разработчиков",
        "date": "2017-02-16T09:12:53.000Z",
        "description": "Невозможно запомнить все сочетания клавиш, свойства и команды многих веб-языков, которые мы используем ежедневно. Вот почему шпаргалки штука нужная. Они позволяют сэкономить время веб дизайнерам и разработчикам. Держите их под рукой для быстрой справки и перепроверки себя.",
        "cover": "images/cover/40-shparghalok-dlia-vieb-dizainierov-i-razrabotchikov.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "gienieriruiem-favicon-s-pomoshchiu-gulp",
        "title": "Генерируем favicon с помощью Gulp",
        "date": "2017-02-10T07:00:31.000Z",
        "description": "Инструкция предполагает, что вы знакомы с Gulp и у вас уже есть проект. Если не знакомы, то для начала можете почитать как создать Gulp проект.",
        "cover": "images/cover/gienieriruiem-favicon-s-pomoshchiu-gulp.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "systemd-service-dlia-ghost",
        "title": "Systemd service для Ghost",
        "date": "2017-02-05T07:58:13.000Z",
        "description": "Простой Systemd service для Ghost.",
        "cover": "images/cover/systemd-service-dlia-ghost.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ispmanager-ili-sieks-za-dienghi",
        "title": "ISPmanager или секс за деньги",
        "date": "2017-01-23T07:13:00.000Z",
        "description": "Решил я опробовать сию панель. Оговорюсь сразу опыта с панелями у меня 0, точнее я ставил VestaCP на локалхост поиграться и все. Один человек долго долго рассказывал какая же она клевая, покупай и все.",
        "cover": "images/cover/ispmanager-ili-sieks-za-dienghi.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "15-samykh-silnykh-kostiumov-betmiena",
        "title": "15 самых сильных костюмов Бэтмена",
        "date": "2017-01-22T12:44:17.000Z",
        "description": "Сегодня я хочу представить вам перевод статьи одного зарубежного портала о 15 самых мощных костюмах Бэтмена.",
        "cover": "images/cover/15-samykh-silnykh-kostiumov-betmiena.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "parodii-ot-khillivud-shou",
        "title": "Пародии от Хилливуд Шоу",
        "date": "2017-01-19T03:49:21.000Z",
        "description": "Наткнулся тут на шикарные пародии от сестер Хилли и Ханны Хинди. В них возможны спойлеры. Не говорите потом, что я не предупреждал.",
        "cover": "images/cover/parodii-ot-khillivud-shou.png",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "ispravliaiem-oshibku-perl-warning-setting-locale-failed-v-ubuntu-debian",
        "title": "Исправляем ошибку perl: warning: Setting locale failed в Ubuntu/Debian",
        "date": "2017-01-17T16:34:16.000Z",
        "description": "Обычно на свежеустановленном Debian/Ubuntu появляется ошибка (например при установке пакетов).",
        "cover": "images/cover/ispravliaiem-oshibku-perl-warning-setting-locale-failed-v-ubuntu-debian.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ispolzuiem-svoi-smtp-siervier-v-ghost",
        "title": "Используем свой smtp сервер в Ghost",
        "date": "2017-01-13T17:00:00.000Z",
        "description": "Официальная документация Ghost предлагает выбрать из 3 smtp серверов: Gmail, Amazon SES, Mailgun. В ней не слова не говорится, о собственном smpt сервере.",
        "cover": "images/cover/ispolzuiem-svoi-smtp-siervier-v-ghost.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "itoghi-2016-ghoda",
        "title": "Итоги 2016 года",
        "date": "2017-01-03T15:57:00.000Z",
        "description": "Подвел какие-то итоги года, не понятно для чего и уж тем более не понятно для кого.",
        "cover": "images/cover/itoghi-2016-ghoda.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "podkliuchaiem-kommientarii-disqus-v-blogh-na-ghost",
        "title": "Подключаем комментарии Disqus в блог на Ghost",
        "date": "2016-12-28T15:50:00.000Z",
        "description": "Для начала нужно зарегистрировать на сайте Disqus. Там нет ничего сложного, думаю вы справитесь.",
        "cover": "images/cover/podkliuchaiem-kommientarii-disqus-v-blogh-na-ghost.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "vkliuchaiem-poddierzhku-utf8mb4-v-drupal-7",
        "title": "Включаем поддержку UTF8MB4 в Drupal 7",
        "date": "2016-11-23T15:44:00.000Z",
        "description": "Drupal 7 с версии 7.50, научился поддерживать UTF8MB4, но по умолчанию оно не работает.",
        "cover": "images/cover/vkliuchaiem-poddierzhku-utf8mb4-v-drupal-7.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "top-20-luchshikh-css3-frieimvorkov",
        "title": "Топ 20 лучших CSS3 фреймворков",
        "date": "2016-11-22T15:41:00.000Z",
        "description": "CSS фреймворки — это как полуфабрикаты, первичная структура уже есть, но чтоб продукт был готов надо приложить собственные рученьки к этому.",
        "cover": "images/cover/top-20-luchshikh-css3-frieimvorkov.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "biesplatnyie-fotostoki",
        "title": "Бесплатные фотостоки",
        "date": "2016-11-19T15:37:00.000Z",
        "description": "Сегодня хочу поделиться с вами не большой коллекцией сайтов с качественными и бесплатными изображениями. ",
        "cover": "images/cover/biesplatnyie-fotostoki.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "niebolshoi-skript-dlia-obnovlieniia-drupal-saitov",
        "title": "Небольшой скрипт для обновления Drupal сайтов",
        "date": "2016-11-16T15:32:00.000Z",
        "description": "Есть у меня один клиент к которому несколько раз в месяц нужно заходить на сервер и обновлять Drupal.",
        "cover": "images/cover/niebolshoi-skript-dlia-obnovlieniia-drupal-saitov.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "podborka-chatov-v-telegram-po-iazykam-proghrammirovaniia",
        "title": "Подборка чатов в Telegram по языкам программирования",
        "date": "2016-11-11T15:26:00.000Z",
        "description": "Подборка телеграм чатов и каналов про программированию.",
        "cover": "images/cover/podborka-chatov-v-telegram-po-iazykam-proghrammirovaniia.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "bomzh-s-drobovikom",
        "title": "Бомж с дробовиком",
        "date": "2016-11-02T15:22:00.000Z",
        "description": "Вообще описывать этот фильм безсмысленно, нужно просто сесть и посмотреть. Понравится он далеко не всем. Предупреждаю сразу, там много крови, убийств, жестокости, расчлененки и Рутгера Хауэра.",
        "cover": "images/cover/bomzh-s-drobovikom.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "eto-intierniet-dietka-zdies-moghut-poslat-nakhui",
        "title": "Это интернет, детка. Здесь могут послать нахуй.",
        "date": "2016-10-15T15:18:00.000Z",
        "description": "Вот один мой знакомый, который не понаслышке знаком с IT и должен прекрасно понимать, что если ты что-то выложил в открытый доступ об этом знают все.",
        "cover": "images/cover/eto-intierniet-dietka-zdies-moghut-poslat-nakhui.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "vadima-makishvili-36",
        "title": "Вадима Макишвили — 36",
        "date": "2016-10-07T15:16:00.000Z",
        "description": "Доклад Вадима Макишвили - руководителя группы вёрстки геоинформационных сервисов Яндекса. Вадим рассказывает о том, что ждет большинство из нас в 36 лет.",
        "cover": "images/cover/vadima-makishvili-36.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "oshibka-413-request-entity-too-large",
        "title": "Ошибка 413 Request Entity Too Large",
        "date": "2016-10-05T15:12:00.000Z",
        "description": "По умолчании в nginx стоит ограничение 1m на размер тела от клиента и при загрузке файла больше 1м клиент получает эту ошибку.",
        "cover": "images/cover/oshibka-413-request-entity-too-large.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "micro-ieshchie-odin-tiekstovyi-riedaktor",
        "title": "Micro — еще один текстовый редактор",
        "date": "2016-10-01T15:05:00.000Z",
        "description": "Наткнулся на Micro. Это просто офигенный редактор для терминала. Micro как вы догадались это преемник nano, но в отличии от nano в нем вы без проблем сможете работать часами и не испытывать дискомфорта.",
        "cover": "images/cover/micro-ieshchie-odin-tiekstovyi-riedaktor.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "sudnyie-nochi",
        "title": "Судные ночи",
        "date": "2016-09-26T15:02:00.000Z",
        "description": "Я уже как то писал про фильм Судная ночь. Но с того момента вышли еще два фильма.",
        "cover": "images/cover/sudnyie-nochi.png",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "narko",
        "title": "Нарко",
        "date": "2016-09-24T14:58:00.000Z",
        "description": "А этим летом ребята выпустили безусловный хит который к нам пришел прямиком из 80х Stranger Things. Но сегодня о другом сериале, сегодня хочу рассказать вам про Narcos.",
        "cover": "images/cover/narko.png",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "otkliuchieniie-prokrutki-na-google-kartakh",
        "title": "Отключение прокрутки на Google картах",
        "date": "2016-08-31T14:53:00.000Z",
        "description": "Скорее всего каждый из нас хоть один раз вставлял Google карты на свои страницы. Тогда вы не могли не столкнуться с проблемой: во время прокрутки страницы, если курсор попадал на карту Google, то вместо смещения страницы, начинала масштабироваться карта.",
        "cover": "images/cover/otkliuchieniie-prokrutki-na-google-kartakh.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ustanovka-oh-my-zsh-v-ubuntu",
        "title": "Установка Oh My ZSH в Ubuntu",
        "date": "2016-08-17T14:46:00.000Z",
        "description": "Oh My ZSH! — это фреймворк с открытым исходным кодом, предназначенный для управления конфигурацией оболочки ZSH.",
        "cover": "images/cover/ustanovka-oh-my-zsh-v-ubuntu.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "shashlychnaia-u-kariena",
        "title": "Шашлычная у Карена",
        "date": "2016-05-11T14:41:00.000Z",
        "description": "Не так давно узнал о существовании сего заведения, а сегодня жутко захотел шашлыка и решил там заказать. Какую же я совершил ошибку, забегая вперед, скажу — я наелся.",
        "cover": "images/cover/shashlychnaia-u-kariena.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "ustanavlivaiem-drush-8-ispolzuia-composer",
        "title": "Устанавливаем Drush 8 используя Composer",
        "date": "2016-02-21T14:17:00.000Z",
        "description": "В чатике DrupalRu узнал, что есть уже Drush 8 и люди им пользуется.",
        "cover": "images/cover/ustanavlivaiem-drush-8-ispolzuia-composer.png",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ranghi-razrabotchikov",
        "title": "Ранги разработчиков",
        "date": "2016-02-20T14:10:00.000Z",
        "description": "Конечно ранг разработчика – это достаточно абстрактное понятие, но я выскажу свое мнение по данному вопросу, оно не привязано ни к какой теории, а базируется лишь на моём опыте.",
        "cover": "images/cover/ranghi-razrabotchikov.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "ubiistviennaia-kolliektsiia-css-reset-stiliei",
        "title": "Убийственная коллекция CSS Reset — стилей",
        "date": "2016-02-10T14:01:00.000Z",
        "description": "Использование CSS-стилей в семантической разметке (X)HTML является важным ключом к современным методам веб-дизайна. В идеальном мире каждый браузер будет интерпретировать и применять все CSS правила одинаково.",
        "cover": "images/cover/ubiistviennaia-kolliektsiia-css-reset-stiliei.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "30-tsitat-biernarda-shou-protiv-nytia-i-lieni",
        "title": "30 цитат Бернарда Шоу против нытья и лени",
        "date": "2015-12-12T13:58:00.000Z",
        "description": "Бернард Шоу — единственный человек, удостоенный одновременно и Нобелевской премии в области литературы, и премии «Оскар» за сценарий фильма «Пигмалион».",
        "cover": "images/cover/30-tsitat-biernarda-shou-protiv-nytia-i-lieni.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "25-tsitat-nieprievzoidiennogho-tsinika",
        "title": "25 цитат непревзойденного циника",
        "date": "2015-12-12T13:54:00.000Z",
        "description": "Джордж Карлин — единственный, кому американцы позволили смеяться над собой. И, кажется, они ни разу об этом не пожалели.",
        "cover": "images/cover/25-tsitat-nieprievzoidiennogho-tsinika.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "a-v-dushie-ia-tantsuiu",
        "title": "…А в душе я танцую",
        "date": "2015-03-23T13:27:00.000Z",
        "description": "Это отличный фильм. Не стану советовать, решать только вам готовы ли вы смотреть как 2 инвалида радуется жизни и борются с проблемами или нет.",
        "cover": "images/cover/a-v-dushie-ia-tantsuiu.png",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "nginx-i-https-poluchaiem-klass-a",
        "title": "Nginx и https, получаем класс А+",
        "date": "2015-03-19T13:19:00.000Z",
        "description": "Как в nginx настроить HTTPS, чтобы при проверке в SSL Labs получить рейтинг А+ и обезопасить себя от последних багов с помощью выпиливания SSL",
        "cover": "images/cover/nginx-i-https-poluchaiem-klass-a.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "nivo-slider",
        "title": "Nivo Slider",
        "date": "2015-03-02T11:12:00.000Z",
        "description": "Делая сайт для «любимой» работы, я решил использовать Nivo Slider, ведь слайды — это так модно. На родном сайте ничего не говорится про друпал.",
        "cover": "images/cover/nivo-slider.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "24-lichnosti-v-odnom-tielie",
        "title": "24 личности в одном теле",
        "date": "2015-03-01T11:07:00.000Z",
        "description": "Билли Миллиган родился в 1955 и через некоторое время попал во все учебники психиатрии. Обычно раздвоение личности предполагает, что внутри одного тела находятся две личности, чаще всего конфликтующие между собой.",
        "cover": "images/cover/24-lichnosti-v-odnom-tielie.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "stadii-otokizma",
        "title": "Стадии отокизма",
        "date": "2014-11-19T10:59:00.000Z",
        "description": "В мохнатые годы написал сие чудо, потом оно разошлось по интернету, сменило название и даже попало на няш.",
        "cover": "images/cover/stadii-otokizma.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "moi-top-10-sierialov",
        "title": "Мой топ 10 сериалов",
        "date": "2014-06-16T09:26:00.000Z",
        "description": "Давненько я ничего не писал в блог. Не было времени, не было желания, были другие дела и очень много других отмазок. Сегодня я постараюсь составить свой топ 10 сериалов.",
        "cover": "images/cover/moi-top-10-sierialov.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "mieniaiem-puti",
        "title": "Меняем пути",
        "date": "2014-03-02T09:21:00.000Z",
        "description": "Чем-то меня это все не устраивало, не хотелось мне стандартных путей, как то пошло это.",
        "cover": "images/cover/mieniaiem-puti.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "ubiraiem-lishnii-read-more",
        "title": "Убираем лишний Read More",
        "date": "2014-03-02T09:17:00.000Z",
        "description": "Постоянная присутствующая кнопка Read more меня бесила с самого начала.",
        "cover": "images/cover/ubiraiem-lishnii-read-more.jpg",
        "categories": [
            "Рукоблудие"
        ]
    },
    {
        "slug": "sudnaia-noch",
        "title": "Судная ночь",
        "date": "2013-08-08T08:42:00.000Z",
        "description": "Посмотрел и перематерился. А ведь так все хорошо начиналось. Отличная идея, хороший трейлер, все это сложно было испортить. Но авторы умудрились не просто все испортить, а обосраться по полной.",
        "cover": "images/cover/sudnaia-noch.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "maximilians",
        "title": "Maximilian's",
        "date": "2013-08-04T08:47:00.000Z",
        "description": "Не так давно с пафосом в Челябинске открылся настоящий баварский ресторан-пивоварня Maximilian’s. И вот, в прошедшую пятницу мы с друзьями решили посетить это славное место.",
        "cover": "images/cover/maximilians.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "nishchiebogh-zhie",
        "title": "Нищебог же!",
        "date": "2013-07-10T08:40:00.000Z",
        "description": "Я, конечно, редкий слоупок, но пропустить это аниме у меня не поднялась рука.",
        "cover": "images/cover/nishchiebogh-zhie.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "tipazhi-animie-piersonazhiei",
        "title": "Типажи аниме-персонажей",
        "date": "2013-04-28T07:46:00.000Z",
        "description": "Обычный японский школьник(ОЯШ) — он чаще всего носит очки, причём большие круглые или квадратные. Внешность его самая, что ни на есть стандартная.",
        "cover": "images/cover/tipazhi-animie-piersonazhiei.jpg",
        "categories": [
            "TL;DR"
        ]
    },
    {
        "slug": "gharghantiia-na-zielionoi-planietie",
        "title": "Гаргантия на зелёной планете",
        "date": "2013-04-19T07:19:00.000Z",
        "description": "Отаку из меня хреновый, я крайне редко смотрю сериалы, которые еще не вышли на БД. Но вот случайно попавшийся мне на глаза трейлер Suisei no Gargantia.",
        "cover": "images/cover/gharghantiia-na-zielionoi-planietie.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "prints-izvrashchiennosti-i-niesmieiushchaiasia-koshka",
        "title": "Нахальный принц и кошка-несмеяна",
        "date": "2013-03-21T07:25:00.000Z",
        "description": "Девочки в купальниках, эротические журналы, полуобнаженные девочки, да просто девочки. Большие/средние/маленькие груди, титьки, сиськи, арбузики, мммм, какая прелесть.",
        "cover": "images/cover/prints-izvrashchiennosti-i-niesmieiushchaiasia-koshka.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "bozhiestviennyie-kukly",
        "title": "Божественные куклы",
        "date": "2013-03-20T07:21:00.000Z",
        "description": "Очень давно я не смотрел аниме и, сказать по правде, скучал без этих нарисованных мальчиков и девочек. И вот, решив его посмотреть, я выбрал Kamasama Dolls",
        "cover": "images/cover/bozhiestviennyie-kukly.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "brudiershaft",
        "title": "Брудершафт",
        "date": "2013-03-18T07:15:00.000Z",
        "description": "Не так давно совершил очередное путешествие в этот славный немецкий ресторан. Назвать его отличным или даже хорошим язык, к сожалению, не поворачивается.",
        "cover": "images/cover/brudiershaft.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "piervyi-trip-ghoda",
        "title": "Первый трип года",
        "date": "2013-01-10T07:11:00.000Z",
        "description": "Вот и допито последнее новогоднее пиво. Правда в холодильнике еще осталось вино, но пока нет никакого желания его пить. Сегодняшнее повествование будет о барах Челябинска, которые мы, вместе с гостями из Перми, посетили 6 января.",
        "cover": "images/cover/piervyi-trip-ghoda.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "prazhskii-pivovar",
        "title": "Пражский пивовар",
        "date": "2012-12-19T07:08:00.000Z",
        "description": "Есть у меня один милый друг, который очень любит вкусно поесть. Я бы не сказал, что он много ест, просто он любит поесть вкусно. И вот в прошлую пятницу мы с ним решили встретиться.",
        "cover": "images/cover/prazhskii-pivovar.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "jacksons-bar-grill",
        "title": "Jackson's bar & grill",
        "date": "2012-11-28T07:06:00.000Z",
        "description": "Хорошее заведение, пытающееся передать дух США, в штатах не бывал, сказать получается у них это или нет не могу. Несколько залов, каждый из которых немного отличается по стилю.",
        "cover": "images/cover/jacksons-bar-grill.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "proshchai-dietka-proshchai",
        "title": "Прощай, детка, прощай",
        "date": "2012-11-22T07:00:00.000Z",
        "description": "Отличный фильм. Аффлеки молодцы. Если не смотрели то стоит посмотреть.",
        "cover": "images/cover/proshchai-dietka-proshchai.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "prizrachnyie-siski",
        "title": "Призрачные сиськи",
        "date": "2012-08-30T07:47:00.000Z",
        "description": "Иногда они пропадают.",
        "cover": "images/cover/prizrachnyie-siski.png",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "shank-2",
        "title": "Shank 2",
        "date": "2012-08-26T07:41:00.000Z",
        "description": "Все история как обычно завязана на мести. В первой части мстим за убийство девочки, во второй спасаем какую-то тетки и просто отрываемся.",
        "cover": "images/cover/shank-2.jpg",
        "categories": [
            "Игры"
        ]
    },
    {
        "slug": "ko-op-portal-2",
        "title": "Ко-оп Portal 2",
        "date": "2012-08-19T07:37:00.000Z",
        "description": "Из двух порталов я прошел только первый, да и то лишь тогда когда весь мир уже играл и восхвалял второй. А про ко-оп вообще говорить не приходится, я в него просто никогда не играл.",
        "cover": "images/cover/ko-op-portal-2.jpg",
        "categories": [
            "Игры"
        ]
    },
    {
        "slug": "za-chto-ia-liubliu-vinchiestierov",
        "title": "За что я люблю Винчестеров",
        "date": "2012-08-15T07:33:00.000Z",
        "description": "К с сериалу «Сверхъестественное» я отношусь, не очень хорошо. Это не мой сериал, но чем то он меня все же притягивает и вот я не успел опомниться как качаю 5 сезон.",
        "cover": "images/cover/za-chto-ia-liubliu-vinchiestierov.jpg",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "svierkhiestiestviennaia-kontsovka",
        "title": "Сверхъестественная концовка",
        "date": "2012-07-30T21:12:52.000Z",
        "description": "Вот именно этим кадром надо было закончить весь сериал. Просто взять и закончить.",
        "cover": "images/cover/svierkhiestiestviennaia-kontsovka.png",
        "categories": [
            "Голубой экран"
        ]
    },
    {
        "slug": "kafie-bar-slon",
        "title": "Кафе-бар «Слон»",
        "date": "2012-07-30T07:23:00.000Z",
        "description": "Не так давно мы с любимой посетили кафе-бар «Слон» с целью покурить кальян. Про саму вечеринку я уже написал, ну а сейчас пара слов о заведении. Заведение очень приятное.",
        "cover": "images/cover/kafie-bar-slon.jpg",
        "categories": [
            "Места"
        ]
    },
    {
        "slug": "glavpivtriest",
        "title": "Главпивтрест",
        "date": "2012-01-18T07:16:00.000Z",
        "description": "Как то раз мы зашли в этот ресторан, поразились его красоте, совдеповскому стилю и шикарной стене в мужском туалете. Дальше больше: хорошее обслуживание, заботливые официанты, отличная еда.",
        "cover": "images/cover/glavpivtriest.jpg",
        "categories": [
            "Места"
        ]
    }
];
