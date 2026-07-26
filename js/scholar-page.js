const scholarsData = window.CNLogicScholars;

const urlParams = new URLSearchParams(window.location.search);
const requestedScholarId = urlParams.get('id');
const hasRequestedId = typeof requestedScholarId === 'string' && requestedScholarId.length > 0;
const hasKnownScholar = hasRequestedId && Object.prototype.hasOwnProperty.call(scholarsData, requestedScholarId);
const scholar = hasKnownScholar ? scholarsData[requestedScholarId] : null;
let currentLang = 'zh';
let currentPhotoIndex = 0;

const ui = {
    zh: {
        directoryTitle: '学者目录',
        directoryText: '请选择一位学者查看档案：',
        notFoundTitle: '未找到学者档案',
        notFoundText: '此学者 ID 不受支持。请从当前有效档案中选择：',
        back: '← 返回主页',
        footer: '© 2026 早期中国逻辑学家与模态逻辑项目。',
        previous: '上一张图片',
        next: '下一张图片',
        imagePosition: (position, total) => `图片 ${position} / ${total}`,
        imageAlt: (name, position, total) => `${name}的肖像，图片 ${position} / ${total}`,
        imageError: (name) => `无法加载 ${name} 的此张肖像。请使用上一张或下一张图片按钮。`
    },
    en: {
        directoryTitle: 'Scholar Directory',
        directoryText: 'Choose a scholar profile:',
        notFoundTitle: 'Scholar Profile Not Found',
        notFoundText: 'This scholar ID is not supported. Choose from the current valid profiles:',
        back: '← Back to Home',
        footer: '© 2026 Project on Early Chinese Logicians & Modal Logic.',
        previous: 'Previous image',
        next: 'Next image',
        imagePosition: (position, total) => `Image ${position} of ${total}`,
        imageAlt: (name, position, total) => `Portrait of ${name}, image ${position} of ${total}`,
        imageError: (name) => `This portrait of ${name} could not be loaded. Use the previous or next image button to try another image.`
    }
};

function renderDirectoryList(language) {
    const list = document.getElementById('scholar-directory-list');
    list.replaceChildren();
    Object.entries(scholarsData).forEach(([id, record]) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `scholar.html?id=${encodeURIComponent(id)}`;
        link.textContent = record[language].name;
        item.appendChild(link);
        list.appendChild(item);
    });
}

function renderPhoto() {
    const image = document.getElementById('scholar_photo');
    const controls = document.getElementById('photo-controls');
    const position = document.getElementById('photo-position');
    const error = document.getElementById('photo-error');
    const data = scholar[currentLang];
    const total = scholar.images.length;

    currentPhotoIndex = (currentPhotoIndex + total) % total;
    image.src = scholar.images[currentPhotoIndex];
    image.alt = ui[currentLang].imageAlt(data.name, currentPhotoIndex + 1, total);
    position.textContent = ui[currentLang].imagePosition(currentPhotoIndex + 1, total);
    error.hidden = true;
    controls.hidden = total <= 1;
    document.getElementById('previous-photo').disabled = total <= 1;
    document.getElementById('next-photo').disabled = total <= 1;
    document.getElementById('previous-photo').setAttribute('aria-label', `${ui[currentLang].previous}: ${data.name}`);
    document.getElementById('next-photo').setAttribute('aria-label', `${ui[currentLang].next}: ${data.name}`);
    document.getElementById('previous-photo').textContent = ui[currentLang].previous;
    document.getElementById('next-photo').textContent = ui[currentLang].next;
}

function renderProfile() {
    const data = scholar[currentLang];
    document.getElementById('route-message').hidden = true;
    document.getElementById('profile-content').hidden = false;
    document.getElementById('hero_name').textContent = data.name;
    document.getElementById('hero_dates').textContent = data.dates;
    document.getElementById('hero_title').textContent = data.title;
    document.getElementById('sec_bio_title').textContent = data.bio_title;
    document.getElementById('sec_bio_content').textContent = data.bio_content;
    document.getElementById('sec_logic_title').textContent = data.logic_title;
    document.getElementById('sec_logic_content').textContent = data.logic_content;
    document.getElementById('sec_pub_title').textContent = data.pub_title;

    const pubList = document.getElementById('pub_list');
    pubList.replaceChildren();
    data.pubs.forEach((publication) => {
        const item = document.createElement('li');
        item.textContent = publication;
        pubList.appendChild(item);
    });
    renderPhoto();
}

function renderRoute() {
    const labels = ui[currentLang];
    document.getElementById('nav_back').textContent = labels.back;
    document.getElementById('footer-text').textContent = labels.footer;

    if (scholar) {
        renderProfile();
        return;
    }

    const isUnknown = hasRequestedId;
    document.getElementById('profile-content').hidden = true;
    document.getElementById('route-message').hidden = false;
    document.getElementById('route-message-title').textContent = isUnknown ? labels.notFoundTitle : labels.directoryTitle;
    document.getElementById('route-message-text').textContent = isUnknown ? labels.notFoundText : labels.directoryText;
    document.getElementById('hero_name').textContent = isUnknown ? labels.notFoundTitle : labels.directoryTitle;
    document.getElementById('hero_dates').textContent = '';
    document.getElementById('hero_title').textContent = '';
    renderDirectoryList(currentLang);
}

function movePhoto(offset) {
    if (!scholar || scholar.images.length <= 1) {
        return;
    }
    currentPhotoIndex = (currentPhotoIndex + offset + scholar.images.length) % scholar.images.length;
    renderPhoto();
}

document.getElementById('previous-photo').addEventListener('click', () => movePhoto(-1));
document.getElementById('next-photo').addEventListener('click', () => movePhoto(1));
document.getElementById('scholar_photo').addEventListener('error', () => {
    if (!scholar || document.getElementById('profile-content').hidden) {
        return;
    }
    const error = document.getElementById('photo-error');
    error.textContent = ui[currentLang].imageError(scholar[currentLang].name);
    error.hidden = false;
});

CNLogic.initializeLanguage({
    titles: (language) => {
        if (scholar) {
            return language === 'zh'
                ? `${scholar.zh.name} | 学者档案`
                : `${scholar.en.name} | Scholar Profile`;
        }
        return language === 'zh'
            ? (hasRequestedId ? '未找到学者档案 | 学者目录' : '学者目录')
            : (hasRequestedId ? 'Scholar Profile Not Found | Scholar Directory' : 'Scholar Directory');
    },
    onLanguageChange(language) {
        currentLang = language;
        renderRoute();
    }
});
