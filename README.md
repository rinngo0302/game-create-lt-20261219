# トクメモ＋ Web デモ

徳島大学の学生が教務システムや manaba、図書館などのサービスを探せる Web デモです。

## 導入方法

Windows は PowerShell、macOS はターミナルを開きます。

| OS | 初めて入れる | インストール済みの mise を更新する |
| --- | --- | --- |
| Windows | `winget install jdx.mise` | `winget upgrade jdx.mise` |
| macOS（Homebrew） | `brew install mise` | `brew update` のあとに `brew upgrade mise` |

パッケージマネージャーに最新版が届いていない場合は、[mise のインストールガイド](https://mise.jdx.dev/installing-mise.html)にある公式インストーラーを使えます。公式インストーラーで導入済みなら、`mise self-update` で更新できます。

ターミナルを開き直し、`mise --version` でインストールを確認します。プロジェクトのフォルダーに移動し、`mise.toml` の内容を読んでから、次を順に実行してください。Windows と macOS でコマンドは共通です。

```sh
mise trust
mise install
mise run dev
```

`mise install` で Node.js、npm、pnpm と、アプリの依存パッケージが入ります。次回は `mise run dev` で起動できます。終了するときは Ctrl+C を押します。

## アクセス

起動後、ブラウザーで [トクメモ＋を開く（localhost:5173）](http://localhost:5173/)。

## 型チェックとビルド

```sh
mise run check
mise run build
```

ビルド結果は `dist/` に出力されます。`mise run preview` でブラウザーから確認できます。
