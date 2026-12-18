# URL 一覧

既存 iOS 版の [URL 定義](https://github.com/tokumemo/tokumemo-app/blob/main/ios/App/CoreModule/Utilities/Url.swift) と [サービスの定義](https://github.com/tokumemo/tokumemo-app/blob/main/ios/App/CoreModule/Utilities/AppConstants.swift) をもとに記載する。URL の現在の有効性や、ブラウザーからのアクセス可否は未確認。認証が必要なサービスでは、遷移先のサービスがログインを求める場合がある。

## 大学のサービスへのリンク

この表はサービスの機能仕様を兼ねる。各行の「分類」「サービス」「URL」を一組として扱い、各行に対応するサービスを一つずつ用意する。サービスを選ぶと、その行の URL をブラウザーで開く。遷移先へのログイン操作は利用者が行う。

| 分類 | サービス | URL |
| --- | --- | --- |
| 直接アクセス | 教務システム | https://eweb.edu.tokushima-u.ac.jp/Portal |
| 直接アクセス | manaba | https://manaba.lms.tokushima-u.ac.jp/ct/home |
| 直接アクセス | メール | https://outlook.office365.com/mail/?realm=tokushima-u.ac.jp |
| 講義関連 | 時間割 | https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Sp/Schedule/Day.aspx |
| 講義関連 | 今学期の成績 | https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Sp/ReferResults/SubDetail/Results_Get_YearTerm.aspx |
| 講義関連 | シラバス | http://eweb.edu.tokushima-u.ac.jp/Portal/Public/Syllabus/ |
| 講義関連 | 出欠記録 | https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Attendance/AttendList.aspx |
| 講義関連 | すべての成績 | https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/ReferResults/Menu.aspx |
| 図書館関連 | 図書館 カレンダー | https://opac.lib.tokushima-u.ac.jp/library/guide-m#block-limedio2-library-calendar |
| 図書館関連 | 貸出図書の期間延長 | https://opac.lib.tokushima-u.ac.jp/opac/user/holding-borrowings |
| 図書館関連 | 本の購入リクエスト | https://opac.lib.tokushima-u.ac.jp/opac/user/purchase_requests/new |
| 図書館関連 | マイページ | https://opac.lib.tokushima-u.ac.jp/opac/user/top |
| その他 | 生協営業時間 | https://vsign.jp/tokudai/maruco#parts |
| その他 | 食堂メニュー | https://tokudaicoop.jp/food2.html |
| その他 | キャリア支援室 | https://www.tokudai-syusyoku.com/index.php |
| その他 | SSS学習支援室の時間割 | https://opac.lib.tokushima-u.ac.jp/library/support/sss |
| その他 | 命を守る防災知識 | https://www.tokushima-u.ac.jp/rcmode/business/46584.html |

シラバスの URL は既存コードでは HTTP で定義されている。HTTPS の利用可否は未確認のため、実装前に確認する。

## 既存アプリが参照する情報源

これらは既存アプリの参照先を示す。今回のデモではニュースとサークル情報を架空データで提供するため、自動取得やリンク表示は必須ではない。

| 用途 | URL | 既存アプリでの使い方 |
| --- | --- | --- |
| 大学ニュース | https://www.tokushima-u.ac.jp/recent/rss.xml | RSS からニュースを取得し、各記事の URL を開く。 |
| サークル一覧 | https://tokudai0000.github.io/club-list/ | サークル一覧のサイトを開く。 |
