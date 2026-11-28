# homepage

## 制作物の編集

制作物の内容は [`element.json`](./element.json) で編集します。制作物を追加・削除したり、順番を入れ替えたりすると、一覧にもその順で反映されます。

- `title`: 制作物名
- `description`: 説明
- `thumbnail`: 画像がない場合に表示する文字
- `image`: 任意。サムネイル画像のパス（例: `"./images/project-a.png"`）
- `tags`: 使用技術などのタグ
- `featured`: `true` にすると上部の Featured Projects にも表示
- `links`: 任意。記事やSNSなどへのリンク（リンクがない制作物は省略）

画像を使うときは、`image` に指定したファイルをこのサイト内に置いてください。JSONの項目名やカンマなどの書式はそのままにして、制作物オブジェクトを編集してください。

`links`がある制作物だけ、カードにリンクボタンが表示されます。制作物オブジェクトに次のように追加してください。リンクは`http`または`https`のURLを指定してください。

```json
{
  "title": "リンク付きの制作物",
  "description": "制作物の説明。",
  "thumbnail": "Project",
  "tags": ["JavaScript"],
  "featured": false,
  "links": [
    { "label": "GitHub", "url": "https://github.com/your-name/project" },
    { "label": "Note", "url": "https://note.com/your-name/n/article-id" },
    { "label": "X", "url": "https://x.com/your-name" }
  ]
}
```
