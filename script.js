fetch('./element.json')
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    console.log('読み込んだデータ:', data);
  })
  .catch(error => {
    console.error('JSONの読み込みに失敗しました:', error);
  });