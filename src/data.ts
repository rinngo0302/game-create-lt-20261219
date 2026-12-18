import { Landmark, Laptop, Mail, CalendarDays, ChartNoAxesColumnIncreasing, History, BookOpen, ClipboardCheck, CalendarClock, Repeat, BookPlus, UserRound, Store, Utensils, Briefcase, GraduationCap, Shield } from 'lucide-react'

export const groups = ['直接アクセス', '教務関連', '図書館関連', 'その他'] as const
export type Group = typeof groups[number]

export const services = [
  { group: '直接アクセス', name: '教務システム', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal', icon: Landmark, description: '履修登録・成績確認' },
  { group: '直接アクセス', name: 'manaba', url: 'https://manaba.lms.tokushima-u.ac.jp/ct/home', icon: Laptop, description: '授業資料・課題の提出' },
  { group: '直接アクセス', name: '大学メール', url: 'https://outlook.office365.com/mail/?realm=tokushima-u.ac.jp', icon: Mail, description: '大学のメールを確認' },
  { group: '教務関連', name: '時間割', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Sp/Schedule/Day.aspx', icon: CalendarDays },
  { group: '教務関連', name: '今期の成績', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Sp/ReferResults/SubDetail/Results_Get_YearTerm.aspx', icon: ChartNoAxesColumnIncreasing },
  { group: '教務関連', name: 'これまでの成績', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/ReferResults/Menu.aspx', icon: History },
  { group: '教務関連', name: 'シラバス', url: 'http://eweb.edu.tokushima-u.ac.jp/Portal/Public/Syllabus/', icon: BookOpen },
  { group: '教務関連', name: '出欠記録', url: 'https://eweb.edu.tokushima-u.ac.jp/Portal/StudentApp/Attendance/AttendList.aspx', icon: ClipboardCheck },
  { group: '図書館関連', name: '開館カレンダー', url: 'https://opac.lib.tokushima-u.ac.jp/library/guide-m#block-limedio2-library-calendar', icon: CalendarClock },
  { group: '図書館関連', name: '貸出期間延長', url: 'https://opac.lib.tokushima-u.ac.jp/opac/user/holding-borrowings', icon: Repeat },
  { group: '図書館関連', name: '図書購入リクエスト', url: 'https://opac.lib.tokushima-u.ac.jp/opac/user/purchase_requests/new', icon: BookPlus },
  { group: '図書館関連', name: 'マイページ', url: 'https://opac.lib.tokushima-u.ac.jp/opac/user/top', icon: UserRound },
  { group: 'その他', name: '生協の営業時間', url: 'https://vsign.jp/tokudai/maruco#parts', icon: Store },
  { group: 'その他', name: '食堂メニュー', url: 'https://tokudaicoop.jp/food2.html', icon: Utensils },
  { group: 'その他', name: 'キャリアセンター', url: 'https://www.tokudai-syusyoku.com/index.php', icon: Briefcase },
  { group: 'その他', name: '学修支援', url: 'https://opac.lib.tokushima-u.ac.jp/library/support/sss', icon: GraduationCap },
  { group: 'その他', name: '防災情報', url: 'https://www.tokushima-u.ac.jp/rcmode/business/46584.html', icon: Shield },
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
  { id: 'photo', name: 'まちかど写真部', category: '文化', schedule: '土曜・月2回', color: 'mint', body: 'キャンパスや徳島の街を歩きながら写真を撮ります。月に一度、集まって写真を見せ合います。スマートフォンで撮影する人も参加できます。' },
  { id: 'badminton', name: 'ひだまりバドミントン', category: 'スポーツ', schedule: '水曜・放課後', color: 'lavender', body: '準備運動と基礎打ちのあと、ダブルスを中心に練習します。初めての人にはラケットの握り方から教えます。' },
  { id: 'reading', name: '余白の読書会', category: '文化', schedule: '金曜・月1回', color: 'sand', body: '毎月、メンバーが持ち寄った本から一冊選び、気になった場面や感想を話します。本を読み切れなくても参加できます。' },
]
