export const directServices = [
  { name: '教務システム', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal', icon: 'courseManagementHome' },
  { name: 'manaba', url: 'https://manaba.lms.tokushima-u.ac.jp/ct/home', icon: 'manaba' },
  { name: 'メール', url: 'https://outlook.office365.com/mail/?realm=tokushima-u.ac.jp', icon: 'mailService' },
] as const

export const serviceCategories = [
  {
    id: 'academic',
    name: '講義関連',
    icon: 'coopCalendar',
    services: [
      { name: '時間割', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Sp/Schedule/Day.aspx' },
      { name: '今学期の成績', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Sp/ReferResults/SubDetail/Results_Get_YearTerm.aspx' },
      { name: 'シラバス', url: 'http://eweb.edu.tokushima-u.ac.jp/Portal/Public/Syllabus/' },
      { name: '出欠記録', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Attendance/AttendList.aspx' },
      { name: 'すべての成績', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/ReferResults/Menu.aspx' },
    ],
  },
  {
    id: 'library',
    name: '図書館関連',
    icon: 'libraryBookLendingExtension',
    services: [
      { name: '図書館 カレンダー', url: 'https://opac.lib.tokushima-u.ac.jp/library/guide-m#block-limedio2-library-calendar' },
      { name: '貸出図書の期間延長', url: 'https://opac.lib.tokushima-u.ac.jp/opac/user/holding-borrowings' },
      { name: '本の購入リクエスト', url: 'https://opac.lib.tokushima-u.ac.jp/opac/user/purchase_requests/new' },
      { name: 'マイページ', url: 'https://opac.lib.tokushima-u.ac.jp/opac/user/top' },
    ],
  },
  {
    id: 'other',
    name: 'その他',
    icon: 'careerCenter',
    services: [
      { name: '生協営業時間', url: 'https://vsign.jp/tokudai/maruco#parts' },
      { name: '食堂メニュー', url: 'https://tokudaicoop.jp/food2.html' },
      { name: 'キャリア支援室', url: 'https://www.tokudai-syusyoku.com/index.php' },
      { name: 'SSS学習支援室の時間割', url: 'https://opac.lib.tokushima-u.ac.jp/library/support/sss' },
      { name: '命を守る防災知識', url: 'https://www.tokushima-u.ac.jp/rcmode/business/46584.html' },
    ],
  },
] as const

export const news = [
  {
    id: 'winter-library', date: '2026-12-16', category: '図書館',
    title: '冬季休業中の図書館の開館について',
    body: '冬季休業に伴い、12月26日から1月5日まで開館時間を短縮します。期間中は平日の10時から16時まで利用できます。12月29日から1月3日までは休館します。\n\n休館中に本を返却するときは、正面入口の返却ポストを利用してください。',
  },
  {
    id: 'course-survey', date: '2026-12-14', category: '教務',
    title: '後期授業アンケートの受付を開始しました',
    body: '後期授業アンケートを12月14日から1月15日まで受け付けます。履修している科目ごとに、授業で理解が深まった点や改善してほしい点を回答してください。回答内容は、今後の授業改善に活用します。',
  },
  {
    id: 'campus-exchange', date: '2026-12-10', category: 'イベント',
    title: 'キャンパス交流会の参加者を募集します',
    body: '1月20日の放課後に、学部や学年を越えて話せる交流会を開きます。少人数のグループで、授業や大学生活について気軽に話せる場を予定しています。途中からの参加も歓迎します。',
  },
]

export const clubs = [
  { id: 'photo', name: 'まちかど写真部', category: '文化', schedule: '土曜・月2回', body: 'キャンパスや徳島の街を歩きながら写真を撮ります。月に一度、集まって写真を見せ合います。スマートフォンで撮影する人も参加できます。' },
  { id: 'badminton', name: 'ひだまりバドミントン', category: 'スポーツ', schedule: '水曜・放課後', body: '準備運動と基礎打ちのあと、ダブルスを中心に練習します。初めての人にはラケットの握り方から教えます。' },
  { id: 'reading', name: '余白の読書会', category: '文化', schedule: '金曜・月1回', body: '毎月、メンバーが持ち寄った本から一冊選び、気になった場面や感想を話します。本を読み切れなくても参加できます。' },
]
