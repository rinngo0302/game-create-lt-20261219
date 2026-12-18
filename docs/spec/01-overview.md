# 目的と対象範囲

徳島大学の学生が、大学のサービスやお知らせにアクセスするための Web アプリを作る。

## 想定する利用者と使い方

利用者は、授業や大学生活に必要な情報を調べたい徳島大学の学生とする。スマートフォンや PC からアプリを開き、教務システムや manaba、図書館などのサービスを探す。大学のニュースやサークルの情報を調べる場面も想定する。

## 参考にした既存アプリ

既存の [トクメモ＋](https://feasion.co.jp/tokumemo) は大学の Web サービスを集約するアプリである。既存リポジトリの iOS 版コードを参照し、サービス、ニュース、サークル、設定を題材に選んだ。この仕様はデモ向けの縮小版であり、元アプリの完全な再現ではない。大学のサービスは実際の URL を開き、ニュースとサークル情報にはサンプルデータを使う。

参照した主なコードは、[ホームのサービス定義](https://github.com/tokumemo/tokumemo-app/blob/main/ios/App/CoreModule/Utilities/AppConstants.swift)、[ニュース](https://github.com/tokumemo/tokumemo-app/blob/main/ios/App/FeatureModule/News/NewsView.swift)、[サークル一覧](https://github.com/tokumemo/tokumemo-app/blob/main/ios/App/FeatureModule/ClubLists/ClubListsView.swift)、[アカウント設定](https://github.com/tokumemo/tokumemo-app/blob/main/ios/App/FeatureModule/AccountSetup/AccountSetupView.swift)である。

## 実装の範囲

- 日本語の、PC とスマートフォンで使える Web アプリ。
- 大学のサービス、ニュース、サークル情報、設定を含む。
- ニュースとサークルのデータは架空のサンプルを用いる。サービスへのリンクは実際の URL を使用する。
- アプリ独自のログイン、外部サービスへの自動ログイン、ニュースやサークルの実データ取得、通知配信は対象外とする。

