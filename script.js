const createThumbnail = (className, project) => {
  const thumbnail = document.createElement('div');
  thumbnail.className = `${className} tile-panel`;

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

const isValidProjectLink = link => {
  if (
    !link
    || typeof link !== 'object'
    || Array.isArray(link)
    || typeof link.label !== 'string'
    || !link.label.trim()
    || typeof link.url !== 'string'
  ) {
    return false;
  }

  try {
    const url = new URL(link.url);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const createProjectLinks = links => {
  if (!links || links.length === 0) {
    return null;
  }

  const container = document.createElement('div');
  container.className = 'project-links';

  links.forEach(({ label, url }) => {
    const link = document.createElement('a');
    link.className = 'tile-button';
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    container.append(link);
  });

  return container;
};

const createProjectCard = (project, featured = false) => {
  const article = document.createElement('article');
  article.className = `${featured ? 'slide-item' : 'work-card'} tile-panel`;
  article.append(createThumbnail(featured ? 'slide-thumb' : 'card-thumb', project));

  if (featured) {
    const title = document.createElement('h3');
    title.textContent = project.title;
    const description = document.createElement('p');
    description.textContent = project.description;
    article.append(title, description);
    const links = createProjectLinks(project.links);
    if (links) {
      article.append(links);
    }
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
    tagElement.className = 'tile-panel';
    tagElement.textContent = tag;
    tags.append(tagElement);
  });

  body.append(title, description, tags);
  const links = createProjectLinks(project.links);
  if (links) {
    body.append(links);
  }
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
    || ('links' in project && (
      !Array.isArray(project.links)
      || project.links.some(link => !isValidProjectLink(link))
    ))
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