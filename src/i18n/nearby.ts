import { buildAlternates, languagesList } from './ui';
import places from '../data/nearby.json';

export { places };
export type NearbyLang = (typeof languagesList)[number];
export type Place = (typeof places)[number];

export const nearby = {
  ko: {
    title: '송해공원 주변 여행', intro: '옥포에서 출발해 화원과 낙동강, 비슬산과 대구 남서부를 둘러보세요. 각 장소의 볼거리와 주소를 확인하고 일정을 짜 보세요.',
    info: '기본 정보', address: '주소', hours: '운영 시간', always: '상시 개방', closed: '매주 월요일 휴관', free: '무료', fee: '입장료', phone: '문의', operator: '운영 기관', website: '시설 안내', source: '관광 정보 출처', photo: '사진', route: '가는 방법', map: 'Google 지도', directions: '송해공원에서 길찾기', reviews: '방문자 평점과 후기', readReviews: 'Google 지도에서 평점과 후기 보기', more: '주변 명소 더 보기', faq: '자주 묻는 질문',
    transit: '대중교통을 이용할 때는 지도에 표시된 주소를 도착지로 넣고 방문일의 버스와 귀가편을 함께 확인하세요.', where: '내비게이션에 무엇을 입력하나요?', when: '운영 시간과 입장료는 어디서 볼 수 있나요?', whenAnswer: '시설 안내 또는 관광 정보 출처에서 방문일의 운영 시간과 요금을 확인하세요.', bus: '대중교통 경로는 어떻게 찾나요?', reviewsQuestion: '최근 방문자 후기는 어디서 볼 수 있나요?', next: '송해공원과 함께 둘러볼 수 있나요?', nextAnswer: '아래 송해공원 출발 길찾기에서 이동 시간을 보고, 주변 명소 목록에서 다음 방문지를 고르세요.',
  },
  en: {
    title: 'Places to visit near Songhae Park', intro: 'Start in Okpo and explore Hwawon, the Nakdong River, Biseulsan and southwest Daegu. Use each guide’s highlights and address to plan your stops.',
    info: 'Visitor information', address: 'Address', hours: 'Opening hours', always: 'Open at all hours', closed: 'Closed on Mondays', free: 'Free', fee: 'Admission', phone: 'Contact', operator: 'Operator', website: 'Venue information', source: 'Visitor information source', photo: 'Photo', route: 'Getting there', map: 'Google Maps', directions: 'Directions from Songhae Park', reviews: 'Visitor ratings and reviews', readReviews: 'See ratings and reviews on Google Maps', more: 'Explore more nearby places', faq: 'Frequently asked questions',
    transit: 'For public transport, enter the destination address in your map app and check both the outbound and return services for your travel day.', where: 'What address should I enter for navigation?', when: 'Where can I check opening hours and admission?', whenAnswer: 'Use the venue or visitor information link to check hours and prices for your travel date.', bus: 'How do I plan a public transport route?', reviewsQuestion: 'Where can I read recent visitor reviews?', next: 'Can I combine this stop with Songhae Park?', nextAnswer: 'Use the directions from Songhae Park to check travel time, then choose your next stop from the nearby guide.',
  },
  zh: {
    title: '宋海公园周边游览', intro: '从玉浦出发，游览花园邑、洛东江、琵瑟山和大邱西南部。按每处景点的看点与地址安排行程。',
    info: '基础信息', address: '地址', hours: '开放时间', always: '全天开放', closed: '每周一休馆', free: '免费', fee: '门票', phone: '咨询电话', operator: '管理主体', website: '场馆信息', source: '旅游信息来源', photo: '照片', route: '交通方式', map: 'Google 地图', directions: '从宋海公园出发', reviews: '游客评分与评价', readReviews: '在 Google 地图查看评分与评价', more: '更多周边景点', faq: '常见问题',
    transit: '搭公共交通时，把页面地址设为目的地，查看出行当天去程和回程的公交班次。', where: '导航应输入哪个地址？', when: '在哪里查开放时间和票价？', whenAnswer: '通过场馆信息或旅游信息来源查看到访当天的开放安排和票价。', bus: '怎样规划公交路线？', reviewsQuestion: '在哪里看近期游客评价？', next: '可以和宋海公园一起游览吗？', nextAnswer: '打开从宋海公园出发的路线，先看转场时间，再从周边游览页选择下一站。',
  },
  ja: {
    title: 'ソンヘ公園周辺の観光', intro: '玉浦から花園、洛東江、琵瑟山、大邱南西部へ。見どころと住所を確認しながら行程を組みましょう。',
    info: '基本情報', address: '住所', hours: '開館・開園時間', always: '終日開放', closed: '月曜休館', free: '無料', fee: '入場料', phone: '問い合わせ', operator: '運営主体', website: '施設案内', source: '観光情報の出典', photo: '写真', route: 'アクセス', map: 'Google マップ', directions: 'ソンヘ公園からの経路', reviews: '評価と口コミ', readReviews: 'Google マップで評価と口コミを見る', more: '周辺の観光地をもっと見る', faq: 'よくある質問',
    transit: '公共交通機関を使う場合は住所を目的地に設定し、訪問当日の往路と復路の便を確認しましょう。', where: 'ナビにはどの住所を入力しますか？', when: '開館時間と料金はどこで確認できますか？', whenAnswer: '施設案内や観光情報のリンクから、訪問日の開館時間と料金を確認できます。', bus: '公共交通の経路はどう調べますか？', reviewsQuestion: '最近の口コミはどこで読めますか？', next: 'ソンヘ公園と一緒に回れますか？', nextAnswer: 'ソンヘ公園からの経路で移動時間を調べ、周辺観光の一覧から次の訪問先を選びましょう。',
  },
} satisfies Record<NearbyLang, Record<string, string>>;

export const nearbyNav = { ko: '주변 여행', en: 'Nearby', zh: '周边游览', ja: '周辺観光' };

export const hreflangs = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' };

export const nearbyPath = (slug?: string) => slug ? `nearby/${slug}` : 'nearby';

export function placeMap(place: Place) {
  const query = `${place.text.ko.name} ${place.address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function siteAlternates(path: string) {
  const alternates = buildAlternates(path);
  return [...languagesList.map(lang => [hreflangs[lang], alternates[lang]]), ['x-default', alternates.xDefault]];
}

export function closestPlaces(place: Place) {
  const [lat, lon] = place.coordinates;
  const scale = Math.cos(lat * Math.PI / 180);
  const distance = (candidate: Place) =>
    (candidate.coordinates[0] - lat) ** 2 + ((candidate.coordinates[1] - lon) * scale) ** 2;
  return places.filter(candidate => candidate.slug !== place.slug)
    .sort((a, b) => distance(a) - distance(b)).slice(0, 3);
}

export const operators: Record<string, Record<NearbyLang, string>> = {
  'songhaeginyeomgwan-seonbicheheomgwan': { ko: '달성문화재단', en: 'Dalseong Cultural Foundation', zh: '达城文化财团', ja: '達城文化財団' },
  'hwawondongsan': { ko: '달성군시설관리공단', en: 'Dalseong County Facilities Management Corporation', zh: '达城郡设施管理公团', ja: '達城郡施設管理公団' },
  'dalseonghwaseokbangmulgwan': { ko: '달성군시설관리공단', en: 'Dalseong County Facilities Management Corporation', zh: '达城郡设施管理公团', ja: '達城郡施設管理公団' },
  'samunjinnaruteo': { ko: '달성군시설관리공단', en: 'Dalseong County Facilities Management Corporation', zh: '达城郡设施管理公团', ja: '達城郡施設管理公団' },
  'dalseonggunnakdonggangnepocheubaelli': { ko: '달성군시설관리공단', en: 'Dalseong County Facilities Management Corporation', zh: '达城郡设施管理公团', ja: '達城郡施設管理公団' },
  'daegu-gyesandongseongdang': { ko: '천주교 대구대교구', en: 'Catholic Archdiocese of Daegu', zh: '天主教大邱总教区', ja: 'カトリック大邱大教区' },
};
