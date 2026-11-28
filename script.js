const createThumbnail = (className, project) => {
  const thumbnail = document.createElement('div');
  thumbnail.className = className;

  if (project.image) {
    const image = document.createElement('img');
    image.src = project.image;
    image.alt = project.thumbnail;
    thumbnail.append(image);
  } else {
    thumbnail.textContent = project.thumbnail;
  }

  return thumbnail;
};

const createProjectCard = (project, featured = false) => {
  const article = document.createElement('article');
  article.className = featured ? 'slide-item' : 'work-card';
  article.append(createThumbnail(featured ? 'slide-thumb' : 'card-thumb', project));

  if (featured) {
    const title = document.createElement('h3');
    title.textContent = project.title;
    const description = document.createElement('p');
    description.textContent = project.description;
    article.append(title, description);
    return article;
  }

  const body = document.createElement('div');
  body.className = 'card-body';
  const title = document.createElement('h3');
  title.textContent = project.title;
  const description = document.createElement('p');
  description.textContent = project.description;
  const tags = document.createElement('div');
  tags.className = 'card-tags';

  project.tags.forEach(tag => {
    const tagElement = document.createElement('span');
    tagElement.textContent = tag;
    tags.append(tagElement);
  });

  body.append(title, description, tags);
  article.append(body);
  return article;
};

const renderWorks = projects => {
  if (!Array.isArray(projects) || projects.some(project =>
    !project
    || typeof project !== 'object'
    || typeof project.title !== 'string'
    || typeof project.description !== 'string'
    || typeof project.thumbnail !== 'string'
    || !Array.isArray(project.tags)
    || project.tags.some(tag => typeof tag !== 'string')
    || typeof project.featured !== 'boolean'
    || ('image' in project && typeof project.image !== 'string')
  )) {
    throw new Error('element.jsonの制作物データ形式が正しくありません。');
  }

  const featuredProjects = document.getElementById('featuredProjects');
  const allProjects = document.getElementById('allProjects');

  projects.forEach(project => {
    allProjects.append(createProjectCard(project));
    if (project.featured) {
      featuredProjects.append(createProjectCard(project, true));
    }
  });
};

fetch('./element.json')
  .then(response => {
    if (!response.ok) {
      throw new Error(`制作物データを読み込めませんでした: HTTP ${response.status}`);
    }
    return response.json();
  })
  .then(renderWorks)
  .catch(error => {
    console.error('制作物データの読み込みに失敗しました:', error);
    const errorMessage = document.getElementById('worksLoadError');
    errorMessage.textContent = '制作物データを読み込めませんでした。element.jsonを確認してください。';
    errorMessage.hidden = false;
  });

  document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('contactModal');
  const openNavBtn = document.getElementById('openContactModal');
  const openIconBtn = document.getElementById('openContactFromIcon');
  const closeBtn = document.getElementById('closeContactModal');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');

  // ポップアップを開く関数
  const openModal = (e) => {
    e.preventDefault(); // aタグのページ内ジャンプを無効化
    modal.showModal();
  };

  // ヘッダーの「Contacts」と、アイコン横の「+ More」の両方から開けるようにする
  openNavBtn.addEventListener('click', openModal);
  openIconBtn.addEventListener('click', openModal);

  // 「×」ボタンで閉じる
  closeBtn.addEventListener('click', () => {
    modal.close();
  });

  // ポップアップの外側（暗い背景部分）をクリックしたら閉じる
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.close();
    }
  });

  // メールアドレスのワンクリックコピー
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(emailText.textContent).then(() => {
      copyEmailBtn.textContent = 'コピー完了!';
      copyEmailBtn.classList.add('copied');
      
      setTimeout(() => {
        copyEmailBtn.textContent = 'コピー';
        copyEmailBtn.classList.remove('copied');
      }, 2000);
    });
  });
});