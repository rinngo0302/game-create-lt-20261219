# トクメモ＋ Web デモ

このリポジトリは、LT「**80点くらいのUIのデザインをつくろう**」で使用するプロジェクトです。AIにUIを作ってもらい、そのデザインを指摘しながら改善していきます。

`main` ブランチには AI が最初に作った UI を、`design-improved` ブランチにはデザインの指摘を反映した UI を収めています。

徳島大学の学生が教務システムや manaba、図書館などのサービスを探せる Web デモです。

## 導入方法

Windows は PowerShell で mise をインストールします。

```powershell
winget install jdx.mise
```

macOS はターミナルで mise をインストールします（Homebrew が必要です）。

```sh
brew install mise
```

インストール後、ターミナルを開き直してプロジェクトのフォルダーに移動します。`mise.toml` の内容を確認し、次のコマンドを実行してください。Windows と macOS で共通です。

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
